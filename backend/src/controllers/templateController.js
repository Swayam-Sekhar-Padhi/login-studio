import {
  buildTemplateZipBuffer,
  findTemplate,
  getHealthStatus,
  listCategories,
  listTemplates,
} from '../services/templateService.js';
import { createHttpError, sendJson } from '../middleware/errorHandler.js';

export function getHealth(_req, res) {
  sendJson(res, 200, getHealthStatus());
}

export function getCategories(_req, res) {
  sendJson(res, 200, { categories: listCategories() });
}

export function getTemplates(_req, res, url) {
  const category = url.searchParams.get('category') || 'all';
  const search = url.searchParams.get('search') || '';
  const sort = url.searchParams.get('sort') || 'number';

  const templates = listTemplates({ category, search, sort });
  sendJson(res, 200, {
    total: templates.length,
    templates,
  });
}

export function getTemplateByIdHandler(_req, res, _url, id) {
  const template = findTemplate(id);
  if (!template) {
    throw createHttpError(404, `Login template "${id}" not found.`);
  }
  sendJson(res, 200, { template });
}

export async function downloadTemplateHandler(_req, res, _url, id) {
  const template = findTemplate(id);
  if (!template) {
    throw createHttpError(404, `Login template "${id}" not found.`);
  }

  const { filename, buffer } = await buildTemplateZipBuffer(template);
  res.writeHead(200, {
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Content-Length': buffer.length,
    'Cache-Control': 'public, max-age=3600',
  });
  res.end(buffer);
}
