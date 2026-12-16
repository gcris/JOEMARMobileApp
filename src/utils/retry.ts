export async function withRetry<T>(
  fn: () => Promise<T>,
  opts: { retries?: number; baseMs?: number; label?: string } = {}
): Promise<T> {
  const { retries = 2, baseMs = 1000, label = "operation" } = opts;
  let lastErr: any;

  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      lastErr = err;
      if (i < retries && isTransientError(err)) {
        const delay = baseMs * (i + 1);
        console.log(`[withRetry] ${label} failed (attempt ${i + 1}), retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export function isTransientError(err: any): boolean {
  const status = err?.status || err?.statusCode;

  // Transient/Gateway errors
  if ([502, 503, 504, 521, 522, 524].includes(status)) return true;

  // General Network failure
  if (err instanceof TypeError || err?.message === "Network request failed" || !status) return true;

  return false;
}

/**
 * Result-based retry for Supabase calls that return { error } instead of throwing.
 * Retries only when `result.error` is transient (network / 5xx / 521-524).
 *
 * Accepts thenable (PostgrestBuilder) or plain Promise.
 */
export async function withSupabaseRetry<T extends { error?: any }>(
  fn: () => PromiseLike<T>,
  opts: { retries?: number; baseMs?: number; label?: string } = {}
): Promise<T> {
  const { retries = 2, baseMs = 1000, label = "operation" } = opts;

  for (let i = 0; i <= retries; i++) {
    const result = await fn();
    if (!result.error) return result;

    if (i < retries && isTransientError(result.error)) {
      const delay = baseMs * (i + 1);
      console.log(`[withSupabaseRetry] ${label} failed (attempt ${i + 1}), retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      continue;
    }
    return result;
  }

  throw new Error("Unreachable");
}
