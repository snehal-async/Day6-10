'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw, ArrowLeft } from 'lucide-react';

export default function DestinationsError({ error, reset }) {
  useEffect(() => {
    // Log silently for developers during debugging without exposing internals in the UI
    console.error('Destinations route error:', error?.message);
  }, [error]);

  return (
    <section className="pt-36 pb-20 px-5 sm:px-8 max-w-2xl mx-auto text-center">
      <div className="w-14 h-14 rounded-full bg-terracotta/10 border border-terracotta/30 text-terracotta-dark flex items-center justify-center mx-auto mb-6">
        <AlertCircle className="w-7 h-7" aria-hidden="true" />
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta mb-3">
        Unable to Load Destinations
      </p>

      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal tracking-tight mb-4">
        Something went wrong while fetching country data.
      </h1>

      <p className="text-base text-muted leading-relaxed mb-8">
        We couldn&rsquo;t reach the destination directory right now. Please try
        again in a moment, or return to the homepage while we reconnect.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Try Again
        </button>

        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-sand bg-white text-charcoal text-sm font-medium hover:border-forest/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Destinations
        </Link>
      </div>
    </section>
  );
}
