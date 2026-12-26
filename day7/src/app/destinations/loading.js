import CountryCardSkeleton from '@/components/CountryCardSkeleton';

export default function DestinationsLoading() {
  return (
    <div
      className="pt-28 sm:pt-32"
      role="status"
      aria-live="polite"
      aria-label="Loading destinations"
    >
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Skeleton */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 animate-pulse">
          <div className="max-w-3xl w-full space-y-4">
            <div className="h-3.5 w-40 rounded bg-sand/70" />
            <div className="h-12 sm:h-14 w-3/4 rounded-lg bg-sand/80" />
            <div className="h-5 w-full max-w-xl rounded bg-cream-deep" />
          </div>
          <div className="h-9 w-52 rounded-full bg-cream-deep border border-sand shrink-0" />
        </div>

        {/* Live Search Panel Skeleton */}
        <div className="bg-cream-deep/65 border border-sand rounded-3xl p-5 sm:p-8 mb-14 animate-pulse">
          <div className="space-y-2 mb-6">
            <div className="h-3 w-36 rounded bg-sand/70" />
            <div className="h-8 w-72 rounded bg-sand/80" />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="h-12 flex-1 rounded-xl bg-white border border-sand" />
            <div className="h-12 w-full sm:w-32 rounded-xl bg-sand/80" />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-7 w-20 rounded-full bg-white border border-sand" />
            ))}
          </div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="border-t border-sand pt-12">
          <div className="space-y-2 mb-8 animate-pulse">
            <div className="h-3 w-32 rounded bg-sand/70" />
            <div className="h-9 w-80 rounded bg-sand/80" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, idx) => (
              <CountryCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
