import Link from 'next/link';
import { Compass, ArrowLeft } from 'lucide-react';

export default function DestinationNotFound() {
  return (
    <section className="pt-36 pb-20 px-5 sm:px-8 max-w-2xl mx-auto text-center">
      <div className="w-14 h-14 rounded-full bg-cream-deep border border-sand text-forest flex items-center justify-center mx-auto mb-6">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta mb-3">
        Destination Not Found
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal tracking-tight mb-4">
        This place isn&rsquo;t on our map yet.
      </h1>
      <p className="text-base text-muted leading-relaxed mb-8">
        We couldn&rsquo;t find a destination matching that address. It may have
        been moved or mistyped—browse our curated atlas to discover somewhere
        new.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Browse all destinations
        </Link>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 rounded-full border border-sand bg-white text-charcoal text-sm font-medium hover:border-forest/40 transition-colors"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}
