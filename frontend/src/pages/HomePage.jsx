import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Download,
  Eye,
  Layers,
  MonitorSmartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getFeaturedTemplates, getRecentTemplates, TEMPLATES } from '../data/templates';
import TemplateCard from '../components/TemplateCard';
import TemplateThumbnail from '../components/TemplateThumbnail';

export default function HomePage() {
  const featured = getFeaturedTemplates().slice(0, 6);
  const recent = getRecentTemplates(3);
  const heroSpotlight = TEMPLATES[2]; // Prism Frost glassmorphism
  const heroSecondary = TEMPLATES[14]; // Voxel Depth 3D
  const heroMinimal = TEMPLATES[0]; // Alabaster minimalist

  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Hero copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              15 Handcrafted Login Designs · Standalone HTML/CSS/JS
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-[54px]">
              Login screens crafted like{' '}
              <span className="bg-gradient-to-r from-brand-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-brand-400 dark:via-violet-400 dark:to-fuchsia-400">
                flagship products
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              LOGIN STUDIO is a curated design platform exclusively for login interfaces. Explore
              15 distinct visual aesthetics, preview live on desktop and mobile, inspect clean
              source code, and download ready-to-use ZIP bundles in one click.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
              >
                Explore Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/preview/glassmorphism"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-800 shadow-sm transition-all hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                <Eye className="h-4 w-4 text-brand-500" />
                Live Preview Demo
              </Link>
            </div>

            {/* Key stats */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  15
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Unique Designs
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  100%
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Responsive UI
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  ZIP
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Instant Export
                </div>
              </div>
            </div>
          </div>

          {/* Hero live visual showcase stack */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Primary card */}
              <Link
                to={`/preview/${heroSpotlight.id}`}
                className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-brand-900/10 transition-transform duration-500 hover:-translate-y-1 dark:border-zinc-700/80 dark:bg-zinc-900 dark:shadow-black/50"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/90 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {heroSpotlight.name} · Glassmorphism
                  </span>
                  <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                    Live →
                  </span>
                </div>
                <TemplateThumbnail template={heroSpotlight} />
              </Link>

              {/* Floating mini cards */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Link
                  to={`/preview/${heroMinimal.id}`}
                  className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg transition-all hover:-translate-y-1 hover:border-brand-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-500/50"
                >
                  <TemplateThumbnail template={heroMinimal} />
                  <div className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    <span>{heroMinimal.name}</span>
                    <span className="text-[10px] font-medium text-zinc-500">Minimalist</span>
                  </div>
                </Link>

                <Link
                  to={`/preview/${heroSecondary.id}`}
                  className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg transition-all hover:-translate-y-1 hover:border-brand-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-500/50"
                >
                  <TemplateThumbnail template={heroSecondary} />
                  <div className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    <span>{heroSecondary.name}</span>
                    <span className="text-[10px] font-medium text-zinc-500">3D Depth</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Layers,
              title: '15 Distinct Styles',
              desc: 'Every template uses its own layout, typography, palette, and motion — zero recolors.',
            },
            {
              icon: MonitorSmartphone,
              title: 'Device Previews',
              desc: 'Switch effortlessly between desktop, tablet, and mobile viewports in real time.',
            },
            {
              icon: Code2,
              title: 'Clean Source Code',
              desc: 'Inspect syntax-highlighted HTML5, CSS3, and vanilla JS with one-click copy.',
            },
            {
              icon: Download,
              title: 'Ready-to-Use ZIP',
              desc: 'Download standalone packages containing HTML, CSS, JS, assets, and README.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200/80 bg-white p-6 transition-all hover:border-brand-200 hover:shadow-card dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-brand-500/40"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-zinc-900 dark:text-white">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED DESIGNS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Zap className="h-3.5 w-3.5" /> Curated Picks
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              Featured Login Designs
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Standout interfaces showcasing varied layouts, depth, and interaction styles.
            </p>
          </div>
          <Link
            to="/explore?category=featured"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            View all featured <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Browse by Style
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                Popular Design Categories
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-brand-500/50 dark:hover:text-brand-400"
            >
              All 15 Categories <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.id}`}
                className="group flex items-start gap-3.5 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 transition-all hover:border-brand-200 hover:bg-white hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-500/40 dark:hover:bg-zinc-800/70"
              >
                <span
                  className="mt-1 h-3.5 w-3.5 flex-shrink-0 rounded-full ring-4 ring-black/5 dark:ring-white/10"
                  style={{ backgroundColor: cat.accent }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-bold text-zinc-900 group-hover:text-brand-600 dark:text-zinc-100 dark:group-hover:text-brand-400">
                      {cat.name}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-500" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Fresh Releases
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              Recently Added Designs
            </h2>
          </div>
          <Link
            to="/explore?sort=recent"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Browse newest <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recent.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-14 text-center text-white sm:px-12 sm:py-16 dark:border dark:border-zinc-800">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-600/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-600/25 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to ship a better first impression?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Pick any login design from the full collection, test its responsive layout live, and
              download clean standalone source files ready for your project.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-100"
              >
                Explore All 15 Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/code/modern"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-all hover:border-zinc-500 hover:bg-zinc-800"
              >
                <Code2 className="h-4 w-4" />
                Inspect Source Code
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
