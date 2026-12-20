/**
 * Helper to generate a clear, standalone README.md for each downloaded template ZIP.
 */
export function buildReadme({ name, category, description, features, fonts = [], hasAssets = false }) {
  const featureList = features.map((f) => `- ${f}`).join('\n');
  const fontNote = fonts.length
    ? `\n## Typography\n\nLoads ${fonts.join(', ')} from Google Fonts with crisp system fallbacks so it renders cleanly even offline.\n`
    : '';
  const assetNote = hasAssets ? '\n├── assets/          # Inline-ready SVG brand & visual assets' : '';

  return `# ${name} — ${category}

${description}

Part of **LOGIN STUDIO** — a curated collection of standalone, responsive login page designs.

## Included Files

\`\`\`text
.
├── index.html       # Semantic HTML5 markup
├── style.css        # Standalone CSS3 styles (no frameworks required)
├── script.js        # Interactive validation, password toggle & demo states${assetNote}
└── README.md        # Usage & customization guide
\`\`\`

## Features

${featureList}

## Quick Start

1. Unzip the downloaded archive.
2. Open \`index.html\` directly in any modern browser — no build step or server required.
3. Customize colors, spacing, and typography inside \`:root\` variables in \`style.css\`.
${fontNote}
## Demo Disclaimer

This template is strictly a **front-end UI demonstration**. Submitting the form validates inputs locally in the browser and displays a confirmation state. No credentials are transmitted, stored, or processed by any backend service.

## License

Free to adapt and use in your personal or commercial projects.
`;
}
