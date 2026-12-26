import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, ArrowUpRight } from 'lucide-react';
import HeroSearch from '@/components/HeroSearch';
import DestinationCard from '@/components/DestinationCard';
import GuideCard from '@/components/GuideCard';
import TravelPlannerCounter from '@/components/TravelPlannerCounter';
import {
  getFeaturedDestinations,
  getTrendingDestinations,
} from '@/data/destinations';
import { categories } from '@/data/categories';
import { guides } from '@/data/guides';

export default function HomePage() {
  const featuredDestinations = getFeaturedDestinations();
  const trendingDestinations = getTrendingDestinations();
  const featuredGuides = guides.slice(0, 3);
  const [heroFeatured, ...restFeatured] = featuredDestinations;

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative min-h-[88svh] flex items-end pb-14 sm:pb-20 pt-32 overflow-hidden bg-charcoal">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=85"
          alt="Golden sunrise light over jagged alpine mountain peaks"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/30"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cream/85 mb-5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Issue 06 &middot; Slow Travel Journal
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-medium text-cream leading-[1.06] tracking-tight">
              Discover places worth remembering.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-cream/85 max-w-xl leading-relaxed">
              Thoughtfully curated destinations, field-tested travel guides, and
              unhurried itineraries for travelers who value depth over haste.
            </p>
          </div>

          <HeroSearch />

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-cream/80">
            <span className="uppercase tracking-[0.16em] text-cream/60">
              Popular right now:
            </span>
            <Link
              href="/destinations/kyoto-japan"
              className="hover:text-white underline underline-offset-4 decoration-cream/40"
            >
              Kyoto
            </Link>
            <Link
              href="/destinations/dolomites-italy"
              className="hover:text-white underline underline-offset-4 decoration-cream/40"
            >
              The Dolomites
            </Link>
            <Link
              href="/destinations/reykjavik-south-coast-iceland"
              className="hover:text-white underline underline-offset-4 decoration-cream/40"
            >
              South Coast Iceland
            </Link>
            <Link
              href="/destinations/lisbon-portugal"
              className="hover:text-white underline underline-offset-4 decoration-cream/40"
            >
              Lisbon
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
              Editor&rsquo;s Selection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
              Featured destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="editorial-link text-sm font-medium text-forest self-start sm:self-auto"
          >
            View all 12 destinations
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-6">
          {heroFeatured && (
            <DestinationCard destination={heroFeatured} variant="featured" />
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restFeatured.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Travel Categories */}
      <section className="bg-cream-deep border-y border-sand/80 mt-20 sm:mt-28 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                Explore by Mood
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
                Popular travel categories
              </h2>
            </div>
            <Link
              href="/categories"
              className="editorial-link text-sm font-medium text-forest self-start sm:self-auto"
            >
              Browse all categories
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/destinations?category=${category.slug}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover editorial-image"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-cream">
                      {category.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-cream/80 mt-1 line-clamp-1">
                      {category.tagline}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-cream/90 text-charcoal flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
              On Every Traveler&rsquo;s Map
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
              Trending this season
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Places capturing quiet attention right now—favored for mild shoulder
            seasons, local food, and walkable landscapes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingDestinations.map((dest, index) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.id}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-cream-deep mb-4">
                <Image
                  src={dest.image}
                  alt={`${dest.name}, ${dest.country}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover editorial-image"
                />
                <span className="absolute top-4 left-4 w-8 h-8 rounded-full bg-cream/92 text-charcoal text-xs font-semibold flex items-center justify-center">
                  0{index + 1}
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-muted mb-1">
                {dest.country}
              </p>
              <h3 className="font-serif text-xl text-charcoal group-hover:text-forest transition-colors">
                {dest.name}
              </h3>
              <p className="text-xs text-muted mt-1 line-clamp-2">
                {dest.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Travel Inspiration + Interactive React State Counter */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-white border border-sand rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-deep">
            <Image
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=85"
              alt="Open scenic highway winding through sunlit desert canyon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                Travel Inspiration
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight tracking-tight">
                Less rushing between pins. More time inside a place.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                The most memorable trips rarely come from packing six landmarks
                into one afternoon. Roamly encourages slower stays—giving you
                room for morning coffee walks, unexpected detours, and quiet
                conversations with locals.
              </p>
            </div>

            <TravelPlannerCounter
              label="Ideal Trip Length"
              initialValue={5}
              helperText="Use this quick counter to plan the pace of your next journey before exploring destinations."
            />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
              >
                Read our philosophy
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/guides"
                className="editorial-link text-sm font-medium text-charcoal"
              >
                Explore travel guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Travel Guides */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
              Field Notes &amp; Essays
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
              Featured travel guides
            </h2>
          </div>
          <Link
            href="/guides"
            className="editorial-link text-sm font-medium text-forest self-start sm:self-auto"
          >
            All travel guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGuides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </section>
    </>
  );
}
