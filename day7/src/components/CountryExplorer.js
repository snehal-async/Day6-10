'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Compass } from 'lucide-react';
import CountryCard from './CountryCard';

const PAGE_SIZE = 24;

export default function CountryExplorer({
  countries = [],
  regions = [],
  initialQuery = '',
  initialRegion = 'All',
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedRegion, setSelectedRegion] = useState(
    initialRegion !== 'All' && regions.includes(initialRegion)
      ? initialRegion
      : 'All'
  );
  const [sortBy, setSortBy] = useState('name');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredCountries = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = countries.filter((country) => {
      if (selectedRegion !== 'All' && country.region !== selectedRegion) {
        return false;
      }

      if (!normalized) return true;

      return (
        country.name.common.toLowerCase().includes(normalized) ||
        country.name.official.toLowerCase().includes(normalized) ||
        country.cca3.toLowerCase().includes(normalized) ||
        (country.capital || []).join(' ').toLowerCase().includes(normalized) ||
        (country.subregion || '').toLowerCase().includes(normalized) ||
        country.region.toLowerCase().includes(normalized)
      );
    });

    if (sortBy === 'population-desc') {
      return [...matches].sort(
        (a, b) => (b.population ?? -1) - (a.population ?? -1)
      );
    }
    if (sortBy === 'area-desc') {
      return [...matches].sort((a, b) => (b.area ?? -1) - (a.area ?? -1));
    }
    if (sortBy === 'name-desc') {
      return [...matches].sort((a, b) =>
        b.name.common.localeCompare(a.name.common)
      );
    }
    return [...matches].sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
  }, [countries, query, selectedRegion, sortBy]);

  const displayedCountries = filteredCountries.slice(0, visibleCount);
  const hasMore = filteredCountries.length > visibleCount;
  const hasFilters = query.trim() !== '' || selectedRegion !== 'All';

  const resetFilters = () => {
    setQuery('');
    setSelectedRegion('All');
    setSortBy('name');
    setVisibleCount(PAGE_SIZE);
  };

  if (countries.length === 0) {
    return (
      <div className="bg-white border border-sand rounded-2xl py-16 px-6 text-center max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-cream-deep text-forest flex items-center justify-center mx-auto mb-4">
          <Compass className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl text-charcoal mb-2">
          No countries available right now
        </h3>
        <p className="text-sm text-muted leading-relaxed">
          The country directory returned an empty dataset. Please refresh the
          page in a few moments.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Controls */}
      <div className="bg-white border border-sand rounded-2xl p-4 sm:p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Filter loaded countries by name, capital, or code..."
              aria-label="Filter countries"
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-cream border border-sand text-sm text-charcoal placeholder:text-muted/80 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Clear filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-muted shrink-0">
              <SlidersHorizontal
                className="w-4 h-4 text-forest"
                aria-hidden="true"
              />
              <span>Sort by</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort countries"
              className="px-4 py-3 rounded-xl bg-cream border border-sand text-sm text-charcoal focus:outline-none focus:border-forest cursor-pointer"
            >
              <option value="name">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="population-desc">Largest population</option>
              <option value="area-desc">Largest area</option>
            </select>
          </div>
        </div>

        {/* Region Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-sand/70"
          role="group"
          aria-label="Filter countries by region"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedRegion('All');
              setVisibleCount(PAGE_SIZE);
            }}
            aria-pressed={selectedRegion === 'All'}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              selectedRegion === 'All'
                ? 'bg-forest text-cream'
                : 'bg-cream-deep text-charcoal/80 hover:bg-sand/70'
            }`}
          >
            All ({countries.length})
          </button>

          {regions.map((region) => {
            const count = countries.filter((c) => c.region === region).length;
            const active = selectedRegion === region;

            return (
              <button
                key={region}
                type="button"
                onClick={() => {
                  setSelectedRegion(region);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-forest text-cream'
                    : 'bg-cream-deep text-charcoal/80 hover:bg-sand/70'
                }`}
              >
                {region} ({count})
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

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6 text-sm text-muted">
        <p aria-live="polite">
          Showing{' '}
          <span className="font-semibold text-charcoal">
            {displayedCountries.length}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-charcoal">
            {filteredCountries.length}
          </span>{' '}
          {filteredCountries.length === 1 ? 'country' : 'countries'}
          {selectedRegion !== 'All' && (
            <>
              {' '}
              in <span className="text-forest font-medium">{selectedRegion}</span>
            </>
          )}
          {query.trim() && (
            <>
              {' '}
              matching &ldquo;<span className="text-charcoal">{query.trim()}</span>
              &rdquo;
            </>
          )}
        </p>
      </div>

      {/* Country Grid or Empty State */}
      {displayedCountries.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white border border-sand text-sm font-medium text-charcoal hover:border-forest hover:text-forest transition-colors cursor-pointer"
              >
                Show more countries ({filteredCountries.length - visibleCount}{' '}
                remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white border border-sand rounded-2xl py-16 px-6 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-cream-deep text-forest flex items-center justify-center mx-auto mb-4">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-2xl text-charcoal mb-2">
            {selectedRegion !== 'All' && !query.trim()
              ? `No countries found in ${selectedRegion}`
              : 'No countries match that filter'}
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-6">
            Try clearing your search term or selecting a different region to
            keep exploring the world atlas.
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
