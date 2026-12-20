import {
  downloadTemplateHandler,
  getCategories,
  getHealth,
  getTemplateByIdHandler,
  getTemplates,
} from '../controllers/templateController.js';
import { createHttpError } from '../middleware/errorHandler.js';

/**
 * Dispatches incoming HTTP requests to the appropriate controller.
 */
export async function routeRequest(req, res) {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method !== 'GET') {
    throw createHttpError(405, `Method ${req.method} not allowed.`);
  }

  if (pathname === '/api/health') {
    return getHealth(req, res, url);
  }

  if (pathname === '/api/categories') {
    return getCategories(req, res, url);
  }

  if (pathname === '/api/templates') {
    return getTemplates(req, res, url);
  }

  const downloadMatch = pathname.match(/^\/api\/templates\/([a-z0-9-]+)\/download$/i);
  if (downloadMatch) {
    return downloadTemplateHandler(req, res, url, decodeURIComponent(downloadMatch[1]));
  }

  const detailMatch = pathname.match(/^\/api\/templates\/([a-z0-9-]+)$/i);
  if (detailMatch) {
    return getTemplateByIdHandler(req, res, url, decodeURIComponent(detailMatch[1]));
  }

  throw createHttpError(404, `Endpoint ${pathname} not found.`);
}
