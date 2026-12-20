import { useMemo, useState } from 'react';
import { Check, Copy, WrapText } from 'lucide-react';
import { highlightCode } from '../utils/syntaxHighlight';
import { copyToClipboard } from '../utils/clipboard';

export default function CodeBlock({
  code,
  language = 'html',
  filename,
  onCopy,
  editorTheme = 'dark',
}) {
  const [copied, setCopied] = useState(false);
  const [wrapLines, setWrapLines] = useState(false);

  const lines = useMemo(() => (code ? code.split('\n') : []), [code]);
  const highlightedHtml = useMemo(() => highlightCode(code, language), [code, language]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      onCopy?.(`Copied ${filename || language.toUpperCase()} to clipboard`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isLight = editorTheme === 'light';

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? 'border-zinc-200 bg-[#f8fafc]'
          : 'border-zinc-800 bg-[#0d1117]'
      }`}
    >
      {/* Top toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 ${
          isLight
            ? 'border-zinc-200 bg-white text-zinc-700'
            : 'border-zinc-800 bg-[#161b22] text-zinc-300'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-xs font-medium">{filename}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
              isLight ? 'bg-zinc-100 text-zinc-500' : 'bg-zinc-800 text-zinc-400'
            }`}
          >
            {lines.length} lines
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWrapLines((w) => !w)}
            title="Toggle line wrap"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              wrapLines
                ? 'bg-brand-600/15 text-brand-500'
                : isLight
                  ? 'hover:bg-zinc-100 text-zinc-600'
                  : 'hover:bg-zinc-800 text-zinc-400'
            }`}
          >
            <WrapText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Wrap</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              copied
                ? 'bg-emerald-500/15 text-emerald-500'
                : isLight
                  ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Code viewport */}
      <div
        className={`max-h-[65vh] overflow-auto ${
          isLight ? 'code-viewer-light' : 'code-viewer'
        }`}
      >
        <div className="flex min-w-full font-mono text-[13px] leading-6">
          {/* Line numbers */}
          <div
            aria-hidden="true"
            className={`select-none border-r px-3.5 py-4 text-right text-xs leading-6 ${
              isLight
                ? 'border-zinc-200 bg-zinc-50 text-zinc-400'
                : 'border-zinc-800/80 bg-[#0d1117] text-zinc-600'
            }`}
          >
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>

          {/* Highlighted source */}
          <pre
            className={`flex-1 px-5 py-4 ${
              wrapLines ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
            }`}
          >
            <code dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
          </pre>
        </div>
      </div>
    </div>
  );
}
