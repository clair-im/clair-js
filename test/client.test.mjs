import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { Clair, ClairAPIError, ClairConnectionError, ClairError } from "../dist/index.js";
import { VERSION } from "../dist/version.js";

/** A client whose calls get `answers` in order, and the requests it made. */
function setup(answers, options = {}) {
  const requests = [];
  const fetch = async (url, init) => {
    requests.push({ url: new URL(url), init });
    const { status = 200, body = {}, headers = {} } = answers.shift();
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers });
  };
  return { clair: new Clair({ apiKey: "key", fetch, ...options }), requests };
}
const collect = async (items) => {
  const all = [];
  for await (const item of items) all.push(item);
  return all;
};
const busy = (code, status = 429) => ({ status, body: { error: code, detail: "d" }, headers: { "retry-after": "0.001" } });

test("sends the key, the path and the parameters", async () => {
  const { clair, requests } = setup([{ body: { place: {} } }, {}, {}]);
  assert.deepEqual(await clair.googleMaps.place({ place_id: "a b&c", country: undefined }), { place: {} });
  assert.equal(requests[0].url.href, "https://api.clair.im/v1/google-maps/place?place_id=a+b%26c");
  assert.equal(requests[0].init.headers.Authorization, "Bearer key");
  await clair.linkedin.companyPosts({ company: "stripe" });
  assert.equal(requests[1].url.pathname, "/v1/linkedin/company-posts");
  await clair.scrape({ url: "https://a.com", render: true, actions: [{ type: "wait", ms: 5 }] });
  assert.equal(requests[2].url.searchParams.get("render"), "true");
  assert.equal(requests[2].url.searchParams.get("actions"), '[{"type":"wait","ms":5}]');
});

test("needs a key", () => {
  const saved = process.env.CLAIR_API_KEY;
  delete process.env.CLAIR_API_KEY;
  assert.throws(() => new Clair(), ClairError);
  if (saved) process.env.CLAIR_API_KEY = saved;
});

test("reports what a call cost", async () => {
  const seen = [];
  const headers = { "x-request-id": "r", "x-items-billed": "4", "x-request-cost-usd": "0.024", "x-balance-remaining-usd": "3.5" };
  const { clair } = setup([{ headers }, {}], { onResponse: (meta) => seen.push(meta) });
  await clair.googleMaps.area({ q: "cafe", latitude: 1, longitude: 2 });
  await clair.account();
  assert.deepEqual(seen[0], { path: "/v1/google-maps/area", requestId: "r", itemsBilled: 4, costUsd: 0.024, balanceRemainingUsd: 3.5 });
  assert.equal(seen[1].costUsd, null);
});

test("tries again when Clair is busy, and stops after maxRetries", async () => {
  const again = setup([busy("concurrency_limit_exceeded"), busy("scrape_failed", 502), { body: { ok: 1 } }]);
  assert.deepEqual(await again.clair.googleSearch({ q: "x" }), { ok: 1 });
  assert.equal(again.requests.length, 3);
  const never = setup([busy("overloaded", 503), busy("overloaded", 503)], { maxRetries: 1 });
  await assert.rejects(never.clair.googleSearch({ q: "x" }), { code: "overloaded" });
  assert.equal(never.requests.length, 2);
});

test("does not repeat a call that would fail again", async () => {
  for (const [code, status] of [["quota_exceeded", 429], ["not_found", 404], ["bad_request", 400], ["target_blocked", 502]]) {
    const { clair, requests } = setup([{ status, body: { error: code, detail: "why" }, headers: { "x-request-id": "r" } }]);
    await assert.rejects(clair.googleSearch({ q: "x" }), (error) => {
      assert.ok(error instanceof ClairAPIError);
      assert.deepEqual([error.status, error.code, error.detail, error.requestId], [status, code, "why", "r"]);
      return true;
    });
    assert.equal(requests.length, 1);
  }
});

test("joins a list of details", async () => {
  const { clair } = setup([{ status: 400, body: { error: "bad_request", detail: ["q: is required", "page: must be a number"] } }]);
  await assert.rejects(clair.googleSearch({ q: "x" }), { detail: "q: is required; page: must be a number" });
});

test("survives an error page that is not JSON", async () => {
  const { clair } = setup([{ status: 502, body: "<html>" }], { maxRetries: 0 });
  await assert.rejects(clair.googleSearch({ q: "x" }), { status: 502, code: "overloaded" });
});

test("reports a lost connection once, and passes on an abort", async () => {
  let calls = 0;
  const lost = new Clair({ apiKey: "k", fetch: async () => { calls++; throw new TypeError("fetch failed"); } });
  await assert.rejects(lost.googleSearch({ q: "x" }), ClairConnectionError);
  assert.equal(calls, 1);
  // Holds the process open until it is aborted, as an open socket would.
  const hang = (_url, { signal }) =>
    new Promise((_, reject) => {
      const socket = setInterval(() => {}, 1000);
      signal.addEventListener("abort", () => {
        clearInterval(socket);
        reject(signal.reason);
      });
    });
  const slow = new Clair({ apiKey: "k", fetch: hang, timeoutMs: 5 });
  await assert.rejects(slow.googleSearch({ q: "x" }), /no answer within 5 ms/);
  const controller = new AbortController();
  const waiting = slow.googleSearch({ q: "x" }, { signal: controller.signal, timeoutMs: 5000 });
  controller.abort(new Error("stop"));
  await assert.rejects(waiting, /stop/);
});

test("pages until the end or maxPages, and drops only a page number", async () => {
  const pages = () => [
    { body: { results: [1, 2], next_cursor: "c1" } },
    { body: { results: [3], next_cursor: "c2" } },
    { body: { results: [4], next_cursor: null } },
  ];
  const all = setup(pages());
  assert.deepEqual(await collect(all.clair.paginate(all.clair.googleSearch, { q: "x", page: 2 }, { maxPages: 9 })), [1, 2, 3, 4]);
  assert.deepEqual(all.requests.map((r) => r.url.search), ["?q=x&page=2", "?q=x&cursor=c1", "?q=x&cursor=c2"]);
  const some = setup(pages());
  assert.deepEqual(await collect(some.clair.paginate(some.clair.facebook.posts, { page: "NASA" }, { maxPages: 2 })), [1, 2, 3]);
  assert.equal(some.requests[1].url.search, "?page=NASA&cursor=c1");
});

test("the version matches package.json", () => {
  assert.equal(VERSION, JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
});
