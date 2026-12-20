/**
 * Lightweight zero-dependency syntax highlighter producing safe HTML tokens
 * for HTML, CSS, JavaScript, and Markdown source views.
 */

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrap(cls, text) {
  return `<span class="${cls}">${escapeHtml(text)}</span>`;
}

export function highlightHtml(code) {
  const tokens = [];
  let i = 0;
  const len = code.length;

  while (i < len) {
    // HTML Comment
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4);
      const slice = end === -1 ? code.slice(i) : code.slice(i, end + 3);
      tokens.push(wrap('tok-comment', slice));
      i += slice.length;
      continue;
    }

    // Tag
    if (code[i] === '<') {
      const close = code.indexOf('>', i + 1);
      if (close === -1) {
        tokens.push(escapeHtml(code.slice(i)));
        break;
      }
      const tagBody = code.slice(i, close + 1);
      tokens.push(highlightHtmlTag(tagBody));
      i = close + 1;
      continue;
    }

    // Plain text until next '<'
    const nextLt = code.indexOf('<', i);
    const slice = nextLt === -1 ? code.slice(i) : code.slice(i, nextLt);
    tokens.push(escapeHtml(slice));
    i += slice.length;
  }

  return tokens.join('');
}

function highlightHtmlTag(tag) {
  // Handle doctype
  if (/^<!DOCTYPE/i.test(tag)) {
    return wrap('tok-atrule', tag);
  }
  const match = tag.match(/^<(\/?)([\w-]+)([\s\S]*?)(\/?)>$/);
  if (!match) return escapeHtml(tag);
  const [, slash, name, rest, selfClose] = match;

  const highlightedAttrs = rest.replace(
    /(\s+)([\w:-]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)|(\s+)([\w:-]+)/g,
    (_, sp1, attr, eq, val, sp2, boolAttr) => {
      if (attr) {
        return `${escapeHtml(sp1)}${wrap('tok-attr', attr)}${wrap('tok-punct', eq)}${wrap('tok-string', val)}`;
      }
      return `${escapeHtml(sp2)}${wrap('tok-attr', boolAttr)}`;
    }
  );

  return (
    wrap('tok-punct', `<${slash}`) +
    wrap('tok-tag', name) +
    highlightedAttrs +
    wrap('tok-punct', `${selfClose}>`)
  );
}

export function highlightCss(code) {
  const regex =
    /(\/\*[\s\S]*?\*\/)|(@[\w-]+)|("[^"]*"|'[^']*')|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg|fr|ch)?\b)|([a-z-]+(?=\s*:))|([{};:,])/g;

  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }
    const [full, comment, atrule, str, hex, num, prop, punct] = match;
    if (comment) result += wrap('tok-comment', full);
    else if (atrule) result += wrap('tok-atrule', full);
    else if (str) result += wrap('tok-string', full);
    else if (hex) result += wrap('tok-number', full);
    else if (num) result += wrap('tok-number', full);
    else if (prop) result += wrap('tok-prop', full);
    else if (punct) result += wrap('tok-punct', full);
    else result += escapeHtml(full);
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }
  return result;
}

const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'new', 'class', 'extends', 'import', 'export', 'default', 'from',
  'async', 'await', 'typeof', 'instanceof', 'in', 'of', 'this', 'void',
]);

const JS_BOOLEANS = new Set(['true', 'false', 'null', 'undefined']);

export function highlightJs(code) {
  const regex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|[^`])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*\b)(?=\s*\()|(\b[A-Za-z_$][\w$]*\b)/g;

  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }
    const [full, comment, str, num, fnCall, ident] = match;
    if (comment) result += wrap('tok-comment', full);
    else if (str) result += wrap('tok-string', full);
    else if (num) result += wrap('tok-number', full);
    else if (fnCall) {
      if (JS_KEYWORDS.has(fnCall)) result += wrap('tok-keyword', fnCall);
      else result += wrap('tok-fn', fnCall);
    } else if (ident) {
      if (JS_KEYWORDS.has(ident)) result += wrap('tok-keyword', ident);
      else if (JS_BOOLEANS.has(ident)) result += wrap('tok-bool', ident);
      else result += escapeHtml(full);
    } else {
      result += escapeHtml(full);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }
  return result;
}

export function highlightMarkdown(code) {
  return code
    .split('\n')
    .map((line) => {
      if (/^#{1,6}\s/.test(line)) return wrap('tok-heading', line);
      if (/^\s*[-*]\s/.test(line)) {
        const idx = line.indexOf('-') !== -1 ? line.indexOf('-') : line.indexOf('*');
        return escapeHtml(line.slice(0, idx)) + wrap('tok-keyword', line[idx]) + escapeHtml(line.slice(idx + 1));
      }
      if (/^\s*```/.test(line)) return wrap('tok-comment', line);
      return escapeHtml(line).replace(/`([^`]+)`/g, (_, inner) => wrap('tok-string', `\`${inner}\``));
    })
    .join('\n');
}

export function highlightCode(code, language) {
  if (!code) return '';
  switch (language) {
    case 'html':
      return highlightHtml(code);
    case 'css':
      return highlightCss(code);
    case 'js':
    case 'javascript':
      return highlightJs(code);
    case 'md':
    case 'markdown':
      return highlightMarkdown(code);
    default:
      return escapeHtml(code);
  }
}
