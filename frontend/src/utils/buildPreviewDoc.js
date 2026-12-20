/**
 * Builds a self-contained HTML document string for iframe live previews.
 * Inlines the template's exact style.css, script.js, and any SVG assets
 * so the rendered preview matches the downloaded ZIP package 1:1.
 */
export function buildPreviewDoc(template) {
  let doc = template.files.html;

  // Replace any assets/*.svg references with inline data URIs
  if (template.files.assets) {
    Object.entries(template.files.assets).forEach(([filename, content]) => {
      if (filename.endsWith('.svg')) {
        const encoded = encodeURIComponent(content)
          .replace(/'/g, '%27')
          .replace(/"/g, '%22');
        const dataUri = `data:image/svg+xml;charset=utf-8,${encoded}`;
        doc = doc.split(`assets/${filename}`).join(dataUri);
      }
    });
  }

  // Inline CSS
  const styleBlock = `<style>\n${template.files.css}\n</style>`;
  if (/<link[^>]*href=["']style\.css["'][^>]*>/i.test(doc)) {
    doc = doc.replace(/<link[^>]*href=["']style\.css["'][^>]*>/i, () => styleBlock);
  } else {
    doc = doc.replace('</head>', () => `${styleBlock}\n</head>`);
  }

  // Inline JS
  const scriptContent = template.files.js || '';
  const scriptBlock = `<script>\n${scriptContent}\n</script>`;
  if (/<script[^>]*src=["']script\.js["'][^>]*><\/script>/i.test(doc)) {
    doc = doc.replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/i, () => scriptBlock);
  } else if (scriptContent.trim()) {
    doc = doc.replace('</body>', () => `${scriptBlock}\n</body>`);
  }

  return doc;
}
