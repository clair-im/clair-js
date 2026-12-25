import { ClairAPIError, ClairConnectionError, ClairError } from "./errors.js";
import { Endpoints } from "./generated/endpoints.js";
import { VERSION } from "./version.js";

export type ClairOptions = {
  /** Your API key. Default: the `CLAIR_API_KEY` environment variable. */
  apiKey?: string;
  /** Default `https://api.clair.im`. */
  baseUrl?: string;
  /** How long one try may take. Default 160,000, past the slowest endpoint's own limit. */
  timeoutMs?: number;
  /** How often to try again when Clair is busy or a page failed to load. Default 2. */
  maxRetries?: number;
  /** Called after each successful call with what it cost. */
  onResponse?: (meta: ResponseMeta) => void;
  /** Default: the global `fetch`. */
  fetch?: typeof fetch;
};

export type RequestOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

export type ResponseMeta = {
  path: string;
  requestId: string | null;
  /** What the call was charged for: 1 request, or the map tiles of an area search. */
  itemsBilled: number | null;
  costUsd: number | null;
  balanceRemainingUsd: number | null;
};

export type Account = {
  account_id: string;
  balance: { available_usd: number };
  usage: { since: string; spent_usd: number; billed_requests: number };
  concurrency_limit: number;
  rate_limit: { limit: number; remaining: number; window_seconds: number; resets_at: string };
};

type Page<T> = { results: T[]; next_cursor: string | null };

const RETRY_CODES = new Set([
  "rate_limit_exceeded",
  "concurrency_limit_exceeded",
  "internal",
  "scrape_failed",
  "timeout",
  "overloaded",
  "authentication_unavailable",
  "credits_unavailable",
  "dependency_unavailable",
]);

export class Clair extends Endpoints {
  readonly #options: Required<Omit<ClairOptions, "onResponse">> & Pick<ClairOptions, "onResponse">;

  constructor(options: ClairOptions = {}) {
    super();
    const apiKey = options.apiKey ?? process.env.CLAIR_API_KEY;
    if (!apiKey) {
      throw new ClairError("No API key. Pass apiKey or set CLAIR_API_KEY. Create one at https://clair.im/dashboard");
    }
    this.#options = {
      apiKey,
      baseUrl: (options.baseUrl ?? "https://api.clair.im").replace(/\/+$/, ""),
      timeoutMs: options.timeoutMs ?? 160_000,
      maxRetries: options.maxRetries ?? 2,
      fetch: options.fetch ?? fetch,
      onResponse: options.onResponse,
    };
  }

  /** Your balance, the last 30 days' spend, and your limits. Never billed. */
  account(options?: RequestOptions): Promise<Account> {
    return this.get("/v1/account", {}, options);
  }

  /** Calls any endpoint by its path. The named methods use this. */
  async get<T>(path: string, params: object = {}, options: RequestOptions = {}): Promise<T> {
    const url = new URL(this.#options.baseUrl + path);
    for (const [name, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(name, typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    for (let attempt = 0; ; attempt++) {
      const { response, body } = await this.#send(url, options);
      if (response.ok) {
        this.#options.onResponse?.(readMeta(path, response.headers));
        return body as T;
      }
      const error = apiError(response, body);
      if (attempt >= this.#options.maxRetries || !RETRY_CODES.has(error.code)) throw error;
      await sleep(retryDelayMs(response.headers, attempt), options.signal);
    }
  }

  /**
   * Yields a list's results across its pages. Each page is one billed call, so
   * `maxPages` is required.
   *
   *     for await (const review of clair.paginate(clair.trustpilot.reviews, { domain: "stripe.com" }, { maxPages: 3 })) …
   */
  async *paginate<P extends object, T>(
    method: (params: P, options?: RequestOptions) => Promise<Page<T>>,
    params: NoInfer<P>,
    options: RequestOptions & { maxPages: number },
  ): AsyncGenerator<T, void, undefined> {
    const { maxPages, ...request } = options;
    let next = { ...params } as Record<string, unknown>;
    for (let page = 0; page < maxPages; page++) {
      const { results, next_cursor } = await method(next as P, request);
      yield* results;
      if (!next_cursor) return;
      // A page number only opens the first page. On Facebook, `page` is a name and stays.
      if (typeof next.page === "number") delete next.page;
      next = { ...next, cursor: next_cursor };
    }
  }

  async #send(url: URL, options: RequestOptions): Promise<{ response: Response; body: unknown }> {
    const timeoutMs = options.timeoutMs ?? this.#options.timeoutMs;
    const timeout = AbortSignal.timeout(timeoutMs);
    try {
      const response = await this.#options.fetch(url, {
        headers: { Authorization: `Bearer ${this.#options.apiKey}`, "User-Agent": `clair-js/${VERSION}` },
        signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
      });
      const text = await response.text();
      return { response, body: parse(text, response.ok) };
    } catch (cause) {
      if (options.signal?.aborted || cause instanceof ClairError) throw cause;
      const reason = timeout.aborted ? `no answer within ${timeoutMs} ms` : "the connection failed";
      throw new ClairConnectionError(`${url.pathname}: ${reason}`, { cause });
    }
  }
}

function parse(text: string, ok: boolean): unknown {
  try {
    return JSON.parse(text);
  } catch (cause) {
    if (ok) throw new ClairConnectionError("the answer was not JSON", { cause });
    return null;
  }
}

function apiError(response: Response, body: unknown): ClairAPIError {
  const { error, detail, request_id } = (body ?? {}) as { error?: string; detail?: string | string[]; request_id?: string };
  // An answer without a code came from the network in front of the API.
  const code = error ?? (response.status >= 500 ? "overloaded" : "unknown");
  const requestId = response.headers.get("x-request-id") ?? request_id ?? null;
  const text = Array.isArray(detail) ? detail.join("; ") : detail;
  return new ClairAPIError(response.status, code, text ?? response.statusText, requestId);
}

function readMeta(path: string, headers: Headers): ResponseMeta {
  const number = (name: string) => {
    const value = headers.get(name);
    return value === null ? null : Number(value);
  };
  return {
    path,
    requestId: headers.get("x-request-id"),
    itemsBilled: number("x-items-billed"),
    costUsd: number("x-request-cost-usd"),
    balanceRemainingUsd: number("x-balance-remaining-usd"),
  };
}

/** `Retry-After` when Clair sends it, else 1 s, 2 s, 4 s…, with up to half as much again at random. */
function retryDelayMs(headers: Headers, attempt: number): number {
  const seconds = Number(headers.get("retry-after"));
  return (seconds > 0 ? seconds : 2 ** attempt) * 1000 * (1 + Math.random() / 2);
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    const abort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", abort, { once: true });
  });
}
