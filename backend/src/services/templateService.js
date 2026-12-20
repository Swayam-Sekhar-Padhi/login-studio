import JSZip from 'jszip';
// Single source of truth: reuse the canonical template & category modules
// from frontend/src/ so template files are never duplicated.
import { CATEGORIES } from '../../../frontend/src/data/categories.js';
import { TEMPLATES, getTemplateById } from '../../../frontend/src/data/templates.js';

export function getHealthStatus() {
  return {
    status: 'ok',
    service: 'login-studio-api',
    templateCount: TEMPLATES.length,
    categoryCount: CATEGORIES.length,
    uptimeSeconds: Math.round(process.uptime()),
  };
}

export function listCategories() {
  return CATEGORIES;
}

export function listTemplates({ category = 'all', search = '', sort = 'number' } = {}) {
  const q = search.trim().toLowerCase();

  let results = TEMPLATES.filter((t) => {
    if (category === 'featured' && !t.featured) return false;
    if (category !== 'all' && category !== 'featured' && t.categoryId !== category) {
      return false;
    }
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.categoryId.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  if (sort === 'recent') {
    results = [...results].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
  } else if (sort === 'name') {
    results = [...results].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    results = [...results].sort((a, b) => a.number - b.number);
  }

  return results;
}

export function findTemplate(id) {
  return getTemplateById(id) || null;
}

export async function buildTemplateZipBuffer(template) {
  const zip = new JSZip();
  const folderName = `${template.id}-login`;
  const folder = zip.folder(folderName);

  folder.file('index.html', template.files.html);
  folder.file('style.css', template.files.css);
  if (template.files.js && template.files.js.trim().length > 0) {
    folder.file('script.js', template.files.js);
  }
  folder.file('README.md', template.files.readme);

  if (template.files.assets && Object.keys(template.files.assets).length > 0) {
    const assetsFolder = folder.folder('assets');
    Object.entries(template.files.assets).forEach(([filename, content]) => {
      assetsFolder.file(filename, content);
    });
  }

  return {
    filename: `${folderName}.zip`,
    buffer: await zip.generateAsync({ type: 'nodebuffer' }),
  };
}
