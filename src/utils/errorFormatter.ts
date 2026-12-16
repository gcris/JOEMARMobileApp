export interface AppError {
  message: string;
  code?: string;
}

export function formatAppError(err: unknown, context = ""): AppError {
  console.error(`[formatAppError] ${context}`, err);

  const error = err as any;

  // Handle Supabase/Fetch status-based errors
  const status = error?.status || error?.statusCode;

  // Cloudflare Gateway Errors
  if ([502, 503, 504, 521, 522, 524].includes(status)) {
    return {
      code: "GATEWAY",
      message: "Server is temporarily unavailable. Please try again in a moment."
    };
  }

  // Other Server Errors
  if (status && status >= 500) {
    return {
      code: "SERVER",
      message: "Server is temporarily unavailable. Please try again in a moment."
    };
  }

  // Client / Auth Errors
  if (status === 401 || status === 403) {
    return {
      code: "AUTH",
      message: "Your session may have expired. Please sign in again."
    };
  }

  if (status === 404) {
    return {
      code: "NOT_FOUND",
      message: "The requested record was not found."
    };
  }

  if (status === 429) {
    return {
      code: "RATE_LIMITED",
      message: "Too many requests. Please wait a moment and try again."
    };
  }

  // Network / transport failures (no HTTP status, genuine fetch error)
  const msg = typeof error?.message === "string" ? error.message : "";
  if (
    error instanceof TypeError ||
    msg === "Network request failed" ||
    msg === "Failed to fetch" ||
    msg === "NetworkError when attempting to fetch resource."
  ) {
    return {
      code: "NETWORK",
      message: "No internet connection. Check your connection and try again.",
    };
  }

  // Fallback: pass through a meaningful .message; else generic
  return {
    code: "UNKNOWN",
    message: msg || "Something went wrong. Please try again.",
  };
}
