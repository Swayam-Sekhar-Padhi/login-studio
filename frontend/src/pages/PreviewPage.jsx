import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  Loader2,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { getTemplateById, TEMPLATES } from '../data/templates';
import { getCategoryById } from '../data/categories';
import { buildPreviewDoc } from '../utils/buildPreviewDoc';
import { downloadTemplateZip } from '../utils/downloadZip';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: '768px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: '390px', icon: Smartphone },
];

export default function PreviewPage({ onNotify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const template = getTemplateById(id);

  const [viewport, setViewport] = useState('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const srcDoc = useMemo(() => (template ? buildPreviewDoc(template) : ''), [template]);

  if (!template) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
          Template not found
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          We could not find a login design with id &ldquo;{id}&rdquo;.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const category = getCategoryById(template.categoryId);
  const currentIndex = TEMPLATES.findIndex((t) => t.id === template.id);
  const prevTemplate = TEMPLATES[(currentIndex - 1 + TEMPLATES.length) % TEMPLATES.length];
  const nextTemplate = TEMPLATES[(currentIndex + 1) % TEMPLATES.length];
  const activeViewport = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0];

  const handleDownload = async () => {
    try {
      setDownloading(true);
      await downloadTemplateZip(template);
      onNotify?.(`Downloaded ${template.id}-login.zip`);
    } catch {
      onNotify?.('Could not generate ZIP file. Please try again.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-zinc-100 dark:bg-[#0c0c0f]">
      {/* Toolbar */}
      <div className="sticky top-16 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Back + Title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm font-bold text-zinc-900 dark:text-white sm:text-base">
                  {template.name}
                </h1>
                <span
                  className={`hidden rounded-md px-2 py-0.5 text-[10.5px] font-semibold sm:inline-flex ${category.badgeClass}`}
                >
                  {category.shortName}
                </span>
              </div>
              <p className="hidden truncate text-[11.5px] text-zinc-500 dark:text-zinc-400 md:block">
                Interactive live demo — no credentials are sent or stored
              </p>
            </div>
          </div>

          {/* Center: Viewport Switcher */}
          <div
            className="flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
            role="group"
            aria-label="Preview viewport size"
          >
            {VIEWPORTS.map(({ id: vId, label, icon: Icon }) => (
              <button
                key={vId}
                type="button"
                onClick={() => setViewport(vId)}
                aria-pressed={viewport === vId}
                title={`${label} preview`}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  viewport === vId
                    ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              title="Reload preview"
              aria-label="Reload preview"
              className="ml-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right: Code + Download */}
          <div className="flex items-center gap-2">
            <Link
              to={`/code/${template.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 transition-all hover:border-brand-300 hover:text-brand-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-brand-500/50 dark:hover:text-brand-400"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Code</span>
            </Link>
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-brand-600/25 transition-all hover:bg-brand-700 disabled:opacity-70"
            >
              {downloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Download ZIP</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Stage */}
      <div className="flex flex-1 flex-col items-center justify-center px-3 py-5 sm:px-6 sm:py-6">
        <div
          className={`flex w-full flex-col overflow-hidden bg-white shadow-2xl transition-all duration-300 ease-out dark:bg-zinc-950 ${
            viewport === 'desktop'
              ? 'h-[calc(100vh-11.5rem)] min-h-[600px] rounded-2xl border border-zinc-200 dark:border-zinc-800'
              : viewport === 'tablet'
                ? 'h-[calc(100vh-12rem)] min-h-[620px] rounded-[24px] border-[8px] border-zinc-800 dark:border-zinc-700'
                : 'h-[760px] max-h-[calc(100vh-11rem)] rounded-[36px] border-[10px] border-zinc-900 dark:border-zinc-700'
          }`}
          style={{
            maxWidth: activeViewport.width,
          }}
        >
          {/* Optional device chrome bar */}
          {viewport === 'mobile' && (
            <div className="flex h-6 flex-shrink-0 items-center justify-center bg-zinc-900">
              <span className="h-1.5 w-16 rounded-full bg-zinc-700" />
            </div>
          )}
          <iframe
            key={`${template.id}-${reloadKey}`}
            title={`${template.name} live interactive preview`}
            srcDoc={srcDoc}
            sandbox="allow-scripts allow-forms"
            className="h-full w-full flex-1 border-0 bg-white"
          />
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-5 flex w-full max-w-[1600px] items-center justify-between gap-4">
          <Link
            to={`/preview/${prevTemplate.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-all hover:border-brand-300 hover:text-brand-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500/40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>
              <span className="hidden text-zinc-400 sm:inline">Previous: </span>
              {prevTemplate.name}
            </span>
          </Link>

          <span className="hidden font-mono text-xs text-zinc-500 dark:text-zinc-400 sm:inline">
            {String(currentIndex + 1).padStart(2, '0')} / {TEMPLATES.length}
          </span>

          <Link
            to={`/preview/${nextTemplate.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-all hover:border-brand-300 hover:text-brand-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500/40"
          >
            <span>
              <span className="hidden text-zinc-400 sm:inline">Next: </span>
              {nextTemplate.name}
            </span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
