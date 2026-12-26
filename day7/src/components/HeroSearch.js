'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Compass, ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category) params.set('category', category);
    const qs = params.toString();
    router.push(qs ? `/destinations?${qs}` : '/destinations');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl bg-cream/95 backdrop-blur-md border border-white/50 rounded-2xl sm:rounded-full p-2 sm:pl-6 shadow-xl shadow-black/15"
      role="search"
      aria-label="Search destinations"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-3 flex-1 px-3 sm:px-0 py-2 sm:py-0">
          <Search className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kyoto, Dolomites, Iceland..."
            aria-label="Destination or country"
            className="w-full bg-transparent text-sm text-charcoal placeholder:text-muted/80 focus:outline-none"
          />
        </div>

        <span
          className="hidden sm:block w-px h-7 bg-sand"
          aria-hidden="true"
        />

        <div className="flex items-center gap-2.5 px-3 sm:px-0 py-2 sm:py-0 sm:min-w-[170px]">
          <Compass className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Travel style"
            className="w-full bg-transparent text-sm text-charcoal focus:outline-none cursor-pointer"
          >
            <option value="">All experiences</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl sm:rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors shrink-0 cursor-pointer"
        >
          Discover
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
