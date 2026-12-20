import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Sparkles, Loader2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { TEMPLATES } from '../data/templates';
import { fetchTemplates } from '../utils/api';
import TemplateCard from '../components/TemplateCard';

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialSort = searchParams.get('sort') || 'number';

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState(initialSort);
  const [filtered, setFiltered] = useState(TEMPLATES);
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState('local');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    const paramSort = searchParams.get('sort') || 'number';
    setActiveCategory(paramCat);
    setSortBy(paramSort);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchTemplates({ category: activeCategory, search: query, sort: sortBy }).then((result) => {
      if (!active) return;
      setFiltered(result.templates);
      setDataSource(result.source);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [query, activeCategory, sortBy]);

  const selectCategory = (catId) => {
    setActiveCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next, { replace: true });
  };

  const handleSort = (value) => {
    setSortBy(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'number') next.delete('sort');
    else next.set('sort', value);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('all');
    setSortBy('number');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilter = query.trim() !== '' || activeCategory !== 'all';

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          <Sparkles className="h-3.5 w-3.5" /> Complete Collection
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Explore Login Templates
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Browse all {TEMPLATES.length} standalone login designs. Filter by aesthetic category,
          search by keyword, preview interactively, and export full HTML/CSS/JS bundles.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates by name, style, or tag (e.g. neon, serif, glass)..."
              aria-label="Search login templates"
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-10 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-brand-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400" />
              <select
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                aria-label="Sort templates"
                className="h-11 rounded-xl border border-zinc-200 bg-zinc-50 pl-9 pr-8 text-sm font-medium text-zinc-700 outline-none transition-all focus:border-brand-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value="number">Curated Order</option>
                <option value="recent">Recently Added</option>
                <option value="name">Alphabetical (A–Z)</option>
              </select>
            </div>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => selectCategory('all')}
            className={`flex-shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            All ({TEMPLATES.length})
          </button>
          <button
            type="button"
            onClick={() => selectCategory('featured')}
            className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeCategory === 'featured'
                ? 'bg-brand-600 text-white'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:border-brand-300 hover:text-brand-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-brand-400'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Featured
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className={`flex-shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-600 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-2">
          Showing <strong className="text-zinc-900 dark:text-zinc-100">{filtered.length}</strong> of{' '}
          {TEMPLATES.length} login designs
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-500" />}
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[10.5px] font-medium dark:border-zinc-800 dark:bg-zinc-900 sm:inline-flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dataSource === 'api' ? 'bg-emerald-500' : 'bg-zinc-400'
            }`}
          />
          {dataSource === 'api' ? 'Live API' : 'Local Mode'}
        </span>
      </div>

      {/* Grid or Empty state */}
      {filtered.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/60">
          <p className="text-base font-bold text-zinc-900 dark:text-white">
            No matching login designs found
          </p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Show All Templates
          </button>
        </div>
      )}
    </div>
  );
}
