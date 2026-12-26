import { destinations } from '@/data/destinations';
import { categories } from '@/data/categories';
import DestinationExplorer from '@/components/DestinationExplorer';

export const metadata = {
  title: 'Explore Destinations',
  description:
    'Browse Roamly’s curated collection of mountains, coastal escapes, historic quarters, and vibrant cities around the world.',
};

export default async function DestinationsPage({ searchParams }) {
  const params = await searchParams;
  const initialQuery = typeof params?.q === 'string' ? params.q : '';
  const initialCategory =
    typeof params?.category === 'string' ? params.category : 'all';

  return (
    <div className="pt-28 sm:pt-32">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
            The Roamly Atlas
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
            Explore destinations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Filter by landscape, search by country or region, and open any place
            for seasonal notes, highlights, and field-tested travel tips.
          </p>
        </div>

        <DestinationExplorer
          destinations={destinations}
          categories={categories}
          initialQuery={initialQuery}
          initialCategory={initialCategory}
        />
      </section>
    </div>
  );
}
