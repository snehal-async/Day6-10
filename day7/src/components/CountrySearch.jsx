'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Search,
  X,
  RotateCcw,
  AlertCircle,
  Compass,
  Loader2,
} from 'lucide-react';
import CountryCard from './CountryCard';
import CountryCardSkeleton from './CountryCardSkeleton';

export default function CountrySearch({ regions = [], initialQuery = '' }) {
  const [inputValue, setInputValue] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery.trim());
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [status, setStatus] = useState('idle'); // idle | loading | success | empty | error
  const [results, setResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const abortRef = useRef(null);

  const performSearch = useCallback(async (query, region) => {
    const trimmed = query.trim();

    if (!trimmed && region === 'All') {
      setStatus('idle');
      setResults([]);
      setErrorMessage('');
      setValidationError('');
      return;
    }

    if (trimmed && trimmed.length < 2) {
      setValidationError('Please enter at least 2 characters to search.');
      setStatus('idle');
      setResults([]);
      return;
    }

    setValidationError('');
    setErrorMessage('');
    setStatus('loading');

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const params = new URLSearchParams();
      if (trimmed) params.set('q', trimmed);
      if (region && region !== 'All') params.set('region', region);

      const response = await fetch(`/api/countries/search?${params.toString()}`, {
        signal: controller.signal,
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(
          payload?.error || `Search request failed (HTTP ${response.status}).`
        );
      }

      const items = Array.isArray(payload?.results) ? payload.results : [];
      setResults(items);
      setStatus(items.length > 0 ? 'success' : 'empty');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to reach the country search service.'
      );
      setResults([]);
      setStatus('error');
    }
  }, []);

  // Abort any in-flight request when the component unmounts
  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();

    if (!trimmed && selectedRegion === 'All') {
      setValidationError('Enter a country name, capital, or ISO code to search.');
      return;
    }
    if (trimmed && trimmed.length < 2) {
      setValidationError('Please enter at least 2 characters to search.');
      return;
    }

    setValidationError('');
    setActiveQuery(trimmed);
    performSearch(trimmed, selectedRegion);
  };

  const handleRegionSelect = (region) => {
    setSelectedRegion(region);
    performSearch(activeQuery || inputValue.trim(), region);
  };

  const handleClear = () => {
    setInputValue('');
    setActiveQuery('');
    setSelectedRegion('All');
    setResults([]);
    setStatus('idle');
    setErrorMessage('');
    setValidationError('');
  };

  const handleRetry = () => {
    performSearch(activeQuery, selectedRegion);
  };

  return (
    <div className="bg-cream-deep/65 border border-sand rounded-3xl p-5 sm:p-8 mb-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-1.5">
            Live Client-Side Search
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-charcoal tracking-tight">
            Find any country in real time
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-muted max-w-sm">
          Search by country name, capital, or 3-letter code (e.g.{' '}
          <span className="font-mono text-charcoal">JPN</span>,{' '}
          <span className="font-mono text-charcoal">ITA</span>,{' '}
          <span className="font-mono text-charcoal">Tokyo</span>).
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Live country search"
        className="space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Search Japan, Portugal, Brazil, Reykjavik..."
              aria-label="Country name, capital, or code"
              aria-invalid={Boolean(validationError)}
              className={`w-full pl-11 pr-10 py-3.5 rounded-xl bg-white border text-sm text-charcoal placeholder:text-muted/75 focus:outline-none focus:ring-2 transition-all ${
                validationError
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-sand focus:border-forest focus:ring-forest/15'
              }`}
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-light disabled:opacity-70 transition-colors cursor-pointer shrink-0"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Searching...
              </>
            ) : (
              'Search'
            )}
          </button>
        </div>

        {validationError && (
          <p
            role="alert"
            className="inline-flex items-center gap-1.5 text-xs text-terracotta-dark"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {validationError}
          </p>
        )}

        {regions.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-2 pt-1"
            role="group"
            aria-label="Quick region filter for live search"
          >
            <span className="text-xs font-medium text-muted mr-1">Region:</span>
            {['All', ...regions].map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => handleRegionSelect(region)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-forest text-cream'
                      : 'bg-white border border-sand text-charcoal/80 hover:border-forest/40'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        )}
      </form>

      {/* Dynamic UI States */}
      {status === 'loading' && (
        <div className="mt-8" aria-busy="true" aria-label="Loading search results">
          <div className="h-4 w-44 rounded bg-sand/70 mb-5 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <CountryCardSkeleton />
            <CountryCardSkeleton />
            <CountryCardSkeleton />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-8 bg-white border border-terracotta/40 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-terracotta/10 text-terracotta-dark flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-serif text-xl text-charcoal">
                Could not complete your search
              </h3>
              <p className="text-sm text-muted mt-1">{errorMessage}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Retry
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 rounded-full border border-sand text-sm font-medium text-charcoal hover:bg-cream-deep transition-colors cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {status === 'empty' && (
        <div className="mt-8 bg-white border border-sand rounded-2xl py-12 px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-cream-deep text-forest flex items-center justify-center mx-auto mb-3">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-2xl text-charcoal mb-2">
            No matching countries found
          </h3>
          <p className="text-sm text-muted max-w-md mx-auto mb-6">
            We couldn&rsquo;t find any countries matching{' '}
            {activeQuery ? (
              <>
                &ldquo;<span className="text-charcoal font-medium">{activeQuery}</span>&rdquo;
              </>
            ) : (
              'your selected filters'
            )}
            {selectedRegion !== 'All' ? ` in ${selectedRegion}` : ''}. Try a
            different spelling or reset your search.
          </p>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors cursor-pointer"
          >
            Reset search
          </button>
        </div>
      )}

      {status === 'success' && (
        <div className="mt-8" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <p className="text-sm text-muted">
              Found{' '}
              <span className="font-semibold text-charcoal">
                {results.length}
              </span>{' '}
              live {results.length === 1 ? 'result' : 'results'}
              {activeQuery && (
                <>
                  {' '}
                  for &ldquo;
                  <span className="text-charcoal font-medium">
                    {activeQuery}
                  </span>
                  &rdquo;
                </>
              )}
              {selectedRegion !== 'All' && (
                <>
                  {' '}
                  in{' '}
                  <span className="text-forest font-medium">
                    {selectedRegion}
                  </span>
                </>
              )}
            </p>
            <button
              type="button"
              onClick={handleClear}
              className="text-xs font-medium text-terracotta hover:text-terracotta-dark inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Clear results
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
