'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Compass } from 'lucide-react';
import DestinationCard from './DestinationCard';

export default function DestinationExplorer({
  destinations,
  categories,
  initialQuery = '',
  initialCategory = 'all',
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(
    categories.some((c) => c.slug === initialCategory) ? initialCategory : 'all'
  );
  const [sortBy, setSortBy] = useState('featured');

  const filteredDestinations = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = destinations.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'all' || dest.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        dest.name.toLowerCase().includes(normalized) ||
        dest.country.toLowerCase().includes(normalized) ||
        dest.region.toLowerCase().includes(normalized) ||
        dest.shortDescription.toLowerCase().includes(normalized) ||
        dest.category.toLowerCase().includes(normalized)
      );
    });

    if (sortBy === 'rating') {
      return [...matches].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'duration') {
      return [...matches].sort((a, b) => a.recommendedDays - b.recommendedDays);
    }
    if (sortBy === 'name') {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }

    return matches;
  }, [destinations, query, selectedCategory, sortBy]);

  const hasFilters = query.trim() !== '' || selectedCategory !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  return (
    <div>
      {/* Search and Filter Bar */}
      <div className="bg-white border border-sand rounded-2xl p-4 sm:p-6 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by destination, country, or region..."
              aria-label="Search destinations"
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-cream border border-sand text-sm text-charcoal placeholder:text-muted/80 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-muted shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-forest" aria-hidden="true" />
              <span>Sort by</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort destinations"
              className="px-4 py-3 rounded-xl bg-cream border border-sand text-sm text-charcoal focus:outline-none focus:border-forest cursor-pointer"
            >
              <option value="featured">Curated order</option>
              <option value="rating">Highest rated</option>
              <option value="duration">Shortest trips first</option>
              <option value="name">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-sand/70"
          role="group"
          aria-label="Filter destinations by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-forest text-cream'
                : 'bg-cream-deep text-charcoal/80 hover:bg-sand/70'
            }`}
          >
            All ({destinations.length})
          </button>

          {categories.map((category) => {
            const count = destinations.filter(
              (item) => item.category === category.slug
            ).length;
            const active = selectedCategory === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-forest text-cream'
                    : 'bg-cream-deep text-charcoal/80 hover:bg-sand/70'
                }`}
              >
                {category.name} ({count})
              </button>
            );
          })}

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:text-terracotta-dark transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6 text-sm text-muted">
        <p aria-live="polite">
          Showing{' '}
          <span className="font-semibold text-charcoal">
            {filteredDestinations.length}
          </span>{' '}
          {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
          {selectedCategory !== 'all' && (
            <span>
              {' '}
              in{' '}
              <span className="text-forest font-medium">
                {categories.find((c) => c.slug === selectedCategory)?.name}
              </span>
            </span>
          )}
          {query.trim() && (
            <span>
              {' '}
              matching &ldquo;<span className="text-charcoal">{query.trim()}</span>
              &rdquo;
            </span>
          )}
        </p>
      </div>

      {/* Destination Grid or Empty State */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-sand rounded-2xl py-16 px-6 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-cream-deep text-forest flex items-center justify-center mx-auto mb-4">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-2xl text-charcoal mb-2">
            No destinations match that search
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-6">
            Try clearing your search term or selecting a different travel
            category to continue exploring Roamly&rsquo;s curated collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}
