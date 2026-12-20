import { Link } from 'react-router-dom';
import { Lock, Code2, Eye, Download } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export default function Footer() {
  const quickCats = CATEGORIES.slice(0, 6);

  return (
    <footer className="mt-24 border-t border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Lock className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span className="text-base font-extrabold tracking-tight text-zinc-900 dark:text-white">
                LOGIN <span className="text-brand-600 dark:text-brand-400">STUDIO</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              A dedicated design showcase for craft-driven login interfaces. Preview every layout
              live, inspect clean standalone HTML/CSS/JS code, and download ready-to-use ZIP bundles.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1 dark:border-zinc-800">
                <Eye className="h-3.5 w-3.5 text-brand-500" /> Live Preview
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1 dark:border-zinc-800">
                <Code2 className="h-3.5 w-3.5 text-brand-500" /> Clean Source
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1 dark:border-zinc-800">
                <Download className="h-3.5 w-3.5 text-brand-500" /> Instant ZIP
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-zinc-600 transition-colors hover:text-brand-600 dark:text-zinc-400 dark:hover:text-brand-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/explore"
                  className="text-zinc-600 transition-colors hover:text-brand-600 dark:text-zinc-400 dark:hover:text-brand-400"
                >
                  Explore All Templates
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-zinc-600 transition-colors hover:text-brand-600 dark:text-zinc-400 dark:hover:text-brand-400"
                >
                  About Us &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?sort=recent"
                  className="text-zinc-600 transition-colors hover:text-brand-600 dark:text-zinc-400 dark:hover:text-brand-400"
                >
                  Recently Added
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Popular Categories
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickCats.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/explore?category=${cat.id}`}
                  className="truncate text-zinc-600 transition-colors hover:text-brand-600 dark:text-zinc-400 dark:hover:text-brand-400"
                >
                  {cat.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} LOGIN STUDIO. Built exclusively for login UI exploration.</p>
          <p>All login forms are visual demonstrations — no credentials are collected or transmitted.</p>
        </div>
      </div>
    </footer>
  );
}
