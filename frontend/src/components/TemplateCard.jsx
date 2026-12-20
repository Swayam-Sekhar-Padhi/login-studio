import { Link } from 'react-router-dom';
import { Eye, Code2, ArrowUpRight, Sparkles } from 'lucide-react';
import { getCategoryById } from '../data/categories';
import TemplateThumbnail from './TemplateThumbnail';

export default function TemplateCard({ template }) {
  const category = getCategoryById(template.categoryId);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-card-dark dark:hover:border-brand-500/50 dark:hover:shadow-card-dark-hover">
      {/* Live design preview thumbnail */}
      <Link
        to={`/preview/${template.id}`}
        className="relative block overflow-hidden border-b border-zinc-100 dark:border-zinc-800"
        aria-label={`Preview ${template.name}`}
      >
        <TemplateThumbnail
          template={template}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Hover overlay pill */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-zinc-950/0 transition-colors duration-300 group-hover:bg-zinc-950/25">
          <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-zinc-900 opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Open Live Preview
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Palette indicator dots */}
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 shadow-sm backdrop-blur-md dark:bg-zinc-950/80">
          {template.palette.slice(0, 3).map((hex) => (
            <span
              key={hex}
              className="h-2.5 w-2.5 rounded-full border border-black/10 dark:border-white/15"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        {template.featured && (
          <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-zinc-900/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-md">
            <Sparkles className="h-2.5 w-2.5 text-amber-300" />
            Featured
          </div>
        )}
      </Link>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${category.badgeClass}`}
            >
              {category.shortName}
            </span>
            <h3 className="mt-2.5 text-base font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-brand-600 dark:text-zinc-100 dark:group-hover:text-brand-400">
              <Link to={`/preview/${template.id}`}>{template.name}</Link>
            </h3>
          </div>
          <span className="mt-1 rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            #{String(template.number).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {template.description}
        </p>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <Link
            to={`/preview/${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-brand-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-brand-500 dark:hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </Link>
          <Link
            to={`/code/${template.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-all hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
          >
            <Code2 className="h-3.5 w-3.5" />
            View Code
          </Link>
        </div>
      </div>
    </article>
  );
}
