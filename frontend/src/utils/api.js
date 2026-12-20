import { CATEGORIES } from '../data/categories.js';
import { TEMPLATES, getTemplateById } from '../data/templates.js';

/**
 * Centralized API configuration.
 * Reads VITE_API_URL from environment variables, defaulting to Vite's
 * local /api proxy when unset in development.
 */
export const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

async function requestJson(endpoint, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`API error ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export function getTemplateDownloadUrl(id) {
  return `${API_BASE_URL}/templates/${encodeURIComponent(id)}/download`;
}

/**
 * Fetches login templates from the backend API with query filters.
 * Falls back cleanly to local static modules if the API server is offline.
 */
export async function fetchTemplates({ category = 'all', search = '', sort = 'number' } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (search.trim()) params.set('search', search.trim());
  if (sort && sort !== 'number') params.set('sort', sort);
  const qs = params.toString() ? `?${params.toString()}` : '';

  try {
    const data = await requestJson(`/templates${qs}`);
    if (Array.isArray(data.templates)) {
      return { templates: data.templates, source: 'api', error: null };
    }
  } catch (err) {
    // Graceful fallback keeps the frontend working standalone
    console.info('[LOGIN STUDIO] API unreachable, using local template data.', err.message);
  }

  const q = search.trim().toLowerCase();
  let list = TEMPLATES.filter((t) => {
    if (category === 'featured' && !t.featured) return false;
    if (category !== 'all' && category !== 'featured' && t.categoryId !== category) return false;
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.categoryId.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  if (sort === 'recent') list = [...list].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
  else if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else list = [...list].sort((a, b) => a.number - b.number);

  return { templates: list, source: 'local', error: null };
}

export async function fetchCategories() {
  try {
    const data = await requestJson('/categories');
    if (Array.isArray(data.categories)) {
      return { categories: data.categories, source: 'api' };
    }
  } catch {
    // Fallback to local categories
  }
  return { categories: CATEGORIES, source: 'local' };
}

export async function fetchTemplateById(id) {
  try {
    const data = await requestJson(`/templates/${encodeURIComponent(id)}`);
    if (data.template) {
      return { template: data.template, source: 'api' };
    }
  } catch {
    // Fallback to local template lookup
  }
  return { template: getTemplateById(id) || null, source: 'local' };
}
