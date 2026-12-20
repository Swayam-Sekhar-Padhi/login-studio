const SENSITIVE_PARAMS = /([?&](?:api[_-]?key|apikey|token|secret|key|auth)=)[^&]*/gi;

/**
 * Minimal structured request logger that automatically redacts
 * sensitive query parameters before writing to stdout.
 */
export function logRequest(req, res, startedAt) {
  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    const safeUrl = (req.url || '/').replace(SENSITIVE_PARAMS, '$1***REDACTED***');
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${safeUrl} -> ${res.statusCode} (${durationMs}ms)`
    );
  });
}
