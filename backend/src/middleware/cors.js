import { config } from '../config/env.js';

/**
 * Applies explicit CORS headers for allowed frontend origins
 * and short-circuits preflight OPTIONS requests.
 */
export function applyCors(req, res) {
  const origin = req.headers.origin;
  const allowAll = config.corsOrigins.includes('*');
  const vercelOrigin = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null;
  const isAllowed =
    origin && (allowAll || config.corsOrigins.includes(origin) || origin === vercelOrigin);

  if (isAllowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else if (!origin && config.nodeEnv !== 'production') {
    res.setHeader('Access-Control-Allow-Origin', config.corsOrigins[0] || '*');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return true;
  }

  return false;
}
