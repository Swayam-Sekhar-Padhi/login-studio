import { config } from '../config/env.js';

/**
 * Sends consistent JSON error payloads without leaking stack traces in production.
 */
export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

export function handleError(res, error) {
  const statusCode = error?.statusCode || 500;
  const payload = {
    error: true,
    message: statusCode >= 500 ? 'Internal server error' : error.message,
  };

  if (config.nodeEnv !== 'production' && statusCode >= 500) {
    console.error('[API ERROR]', error);
    payload.detail = error.message;
  }

  sendJson(res, statusCode, payload);
}

export function createHttpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}
