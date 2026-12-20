import http from 'node:http';
import { config } from './config/env.js';
import { applyCors } from './middleware/cors.js';
import { logRequest } from './middleware/requestLogger.js';
import { handleError } from './middleware/errorHandler.js';
import { routeRequest } from './routes/apiRoutes.js';

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();
  logRequest(req, res, startedAt);

  if (applyCors(req, res)) return;

  try {
    await routeRequest(req, res);
  } catch (err) {
    handleError(res, err);
  }
});

if (!process.env.VERCEL) {
  server.listen(config.port, config.host, () => {
    console.log(`LOGIN STUDIO API running at http://${config.host}:${config.port}`);
    console.log(`Allowed CORS origins: ${config.corsOrigins.join(', ')}`);
  });
}

export default server;
