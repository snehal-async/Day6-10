import { RefreshCw } from 'lucide-react';
import {
  getAllCountries,
  getAvailableRegions,
  COUNTRIES_REVALIDATE_SECONDS,
} from '@/lib/countries';
import CountrySearch from '@/components/CountrySearch';
import CountryExplorer from '@/components/CountryExplorer';

export const metadata = {
  title: 'Explore Destinations',
  description:
    'Browse 250 countries powered by live server-fetched data, real-time client search, region filters, and caching.',
};

// Revalidate the route cache once every 24 hours to match the fetch cache policy
export const revalidate = 86400;

export default async function DestinationsPage({ searchParams }) {
  const params = await searchParams;
  const initialQuery = typeof params?.q === 'string' ? params.q : '';
  const initialRegion = typeof params?.region === 'string' ? params.region : 'All';

  // Server-side data fetching (cached for 24 hours via Next.js fetch revalidate)
  const countries = await getAllCountries();
  const regions = getAvailableRegions(countries);
  const cacheHours = Math.round(COUNTRIES_REVALIDATE_SECONDS / 3600);

  return (
    <div className="pt-28 sm:pt-32">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
              The Roamly World Atlas
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
              Explore destinations
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              Live country profiles fetched on the server and cached for smooth
              browsing. Search by name, capital, or ISO code, or filter by
              region to plan your next route.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-deep border border-sand text-xs text-muted self-start lg:self-auto shrink-0">
            <RefreshCw className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
            <span>
              Server-cached &middot; refreshes every {cacheHours}h
            </span>
          </div>
        </div>

        {/* Client-side interactive search with loading, empty & error states */}
        <CountrySearch regions={regions} initialQuery={initialQuery} />

        {/* Server-fetched full directory with client-side region filter & sort */}
        <div className="border-t border-sand pt-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2">
              Complete Directory
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight">
              All {countries.length} countries &amp; territories
            </h2>
          </div>

          <CountryExplorer
            countries={countries}
            regions={regions}
            initialQuery={initialQuery}
            initialRegion={initialRegion}
          />
        </div>
      </section>
    </div>
  );
}
