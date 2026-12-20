import JSZip from 'jszip';
import { getTemplateDownloadUrl } from './api.js';

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Downloads the standalone login template ZIP package.
 * Prefers the backend streaming endpoint (/api/templates/:id/download) and
 * gracefully falls back to client-side JSZip if the backend is offline.
 */
export async function downloadTemplateZip(template) {
  const folderName = `${template.id}-login`;
  const filename = `${folderName}.zip`;

  // 1. Try backend API download endpoint first
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const response = await fetch(getTemplateDownloadUrl(template.id), {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (response.ok && (response.headers.get('content-type') || '').includes('zip')) {
      const blob = await response.blob();
      triggerBlobDownload(blob, filename);
      return;
    }
  } catch {
    // Fall through to client-side ZIP generation
  }

  // 2. Standalone client-side fallback
  const zip = new JSZip();
  const folder = zip.folder(folderName);

  folder.file('index.html', template.files.html);
  folder.file('style.css', template.files.css);
  if (template.files.js && template.files.js.trim().length > 0) {
    folder.file('script.js', template.files.js);
  }
  folder.file('README.md', template.files.readme);

  if (template.files.assets && Object.keys(template.files.assets).length > 0) {
    const assetsFolder = folder.folder('assets');
    Object.entries(template.files.assets).forEach(([name, content]) => {
      assetsFolder.file(name, content);
    });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, filename);
}
