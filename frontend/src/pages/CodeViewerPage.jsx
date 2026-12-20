import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Eye,
  FileCode2,
  FileText,
  FolderOpen,
  Loader2,
  Moon,
  Palette,
  Sun,
} from 'lucide-react';
import { getTemplateById } from '../data/templates';
import { getCategoryById } from '../data/categories';
import CodeBlock from '../components/CodeBlock';
import { downloadTemplateZip } from '../utils/downloadZip';

export default function CodeViewerPage({ onNotify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const template = getTemplateById(id);

  const [activeFile, setActiveFile] = useState('html');
  const [editorTheme, setEditorTheme] = useState('dark');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    setActiveFile('html');
  }, [id]);

  const filesList = useMemo(() => {
    if (!template) return [];
    const list = [
      { key: 'html', filename: 'index.html', language: 'html', content: template.files.html, label: 'HTML' },
      { key: 'css', filename: 'style.css', language: 'css', content: template.files.css, label: 'CSS' },
    ];
    if (template.files.js && template.files.js.trim()) {
      list.push({
        key: 'js',
        filename: 'script.js',
        language: 'js',
        content: template.files.js,
        label: 'JavaScript',
      });
    }
    if (template.files.assets) {
      Object.entries(template.files.assets).forEach(([assetName, assetContent]) => {
        list.push({
          key: `asset:${assetName}`,
          filename: `assets/${assetName}`,
          language: 'html',
          content: assetContent,
          label: assetName,
        });
      });
    }
    list.push({
      key: 'readme',
      filename: 'README.md',
      language: 'md',
      content: template.files.readme,
      label: 'README',
    });
    return list;
  }, [template]);

  if (!template) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
          Template not found
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          No source code exists for &ldquo;{id}&rdquo;.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const category = getCategoryById(template.categoryId);
  const current = filesList.find((f) => f.key === activeFile) || filesList[0];

  const handleDownload = async () => {
    try {
      setDownloading(true);
      await downloadTemplateZip(template);
      onNotify?.(`Downloaded ${template.id}-login.zip`);
    } catch {
      onNotify?.('Could not generate ZIP archive.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="mt-0.5 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${category.badgeClass}`}
              >
                {category.name}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {template.id}-login.zip
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {template.name} — Source Code
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {template.description}
            </p>
          </div>
        </div>

        <div className="flex flex-shrink-0 flex-wrap items-center gap-2.5 lg:flex-nowrap">
          <button
            type="button"
            onClick={() => setEditorTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            title="Toggle editor theme"
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {editorTheme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {editorTheme === 'dark' ? 'Light Editor' : 'Dark Editor'}
          </button>

          <Link
            to={`/preview/${template.id}`}
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 transition-all hover:border-brand-300 hover:text-brand-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-brand-500/50"
          >
            <Eye className="h-3.5 w-3.5" />
            Live Preview
          </Link>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white shadow-sm shadow-brand-600/25 transition-all hover:bg-brand-700 disabled:opacity-70"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download ZIP
          </button>
        </div>
      </div>

      {/* Main layout: File sidebar + CodeBlock */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar: Package files & metadata */}
        <aside className="space-y-5 lg:col-span-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="flex items-center gap-2 px-2 pb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <FolderOpen className="h-3.5 w-3.5 text-brand-500" />
              Package Files
            </div>
            <div className="space-y-1">
              {filesList.map((file) => {
                const isActive = file.key === current.key;
                const Icon = file.key === 'readme' ? FileText : FileCode2;
                return (
                  <button
                    key={file.key}
                    type="button"
                    onClick={() => setActiveFile(file.key)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-mono text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon className="h-3.5 w-3.5 flex-shrink-0" />
                      <span className="truncate">{file.filename}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Palette card */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="flex items-center gap-2 px-1 pb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Palette className="h-3.5 w-3.5 text-brand-500" />
              Color Palette
            </div>
            <div className="space-y-2">
              {template.palette.map((hex) => (
                <div
                  key={hex}
                  className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-5 w-5 rounded-md border border-black/10 dark:border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {hex.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Code Display */}
        <div className="lg:col-span-9">
          {/* Quick Tabs (mobile-friendly) */}
          <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto pb-1">
            {filesList.map((file) => (
              <button
                key={file.key}
                type="button"
                onClick={() => setActiveFile(file.key)}
                className={`flex-shrink-0 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                  file.key === current.key
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {file.label}
              </button>
            ))}
          </div>

          <CodeBlock
            code={current.content}
            language={current.language}
            filename={current.filename}
            editorTheme={editorTheme}
            onCopy={(msg) => onNotify?.(msg, 'success')}
          />

          <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Standalone guarantee: extract the downloaded ZIP and open{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              index.html
            </code>{' '}
            directly in any browser — no bundler, Node.js, or external frameworks required.
          </p>
        </div>
      </div>
    </div>
  );
}
