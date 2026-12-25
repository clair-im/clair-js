/** Everything this SDK throws, apart from an abort you asked for. */
export class ClairError extends Error {
  override name = "ClairError";
}

/** No answer: the network failed or the time ran out. The call may still have been billed. */
export class ClairConnectionError extends ClairError {
  override name = "ClairConnectionError";
}

/** The API answered with an error. Errors are not billed. */
export class ClairAPIError extends ClairError {
  override name = "ClairAPIError";
  constructor(
    /** The HTTP status. */
    readonly status: number,
    /** The stable error code to branch on, such as `not_found` or `quota_exceeded`. */
    readonly code: string,
    /** What went wrong, for people. Its text can change. */
    readonly detail: string,
    /** Include it when you contact support. */
    readonly requestId: string | null,
  ) {
    super(`${status} ${code}: ${detail}`);
  }
}
