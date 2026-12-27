import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Star,
  Compass,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import {
  destinations,
  getDestinationById,
  getRelatedDestinations,
} from '@/data/destinations';
import { getCategoryBySlug } from '@/data/categories';
import DestinationCard from '@/components/DestinationCard';
import TravelPlannerCounter from '@/components/TravelPlannerCounter';

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    id: destination.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const destination = getDestinationById(id);

  if (!destination) {
    return {
      title: 'Destination Not Found',
    };
  }

  return {
    title: `${destination.name}, ${destination.country}`,
    description: destination.shortDescription,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { id } = await params;
  const destination = getDestinationById(id);

  if (!destination) {
    notFound();
  }

  const category = getCategoryBySlug(destination.category);
  const related = getRelatedDestinations(destination, 3);

  return (
    <article className="pt-20">
      {/* Hero Image Banner */}
      <section className="relative min-h-[58svh] sm:min-h-[65svh] flex items-end bg-charcoal overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/20"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-cream/85 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Destinations
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            {category && (
              <Link
                href={`/destinations?category=${category.slug}`}
                className="inline-flex items-center px-3.5 py-1 rounded-full bg-cream/92 text-charcoal text-xs font-medium hover:bg-white transition-colors"
              >
                {category.name}
              </Link>
            )}
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-charcoal/55 backdrop-blur-sm text-cream text-xs">
              <Star
                className="w-3.5 h-3.5 fill-terracotta text-terracotta"
                aria-hidden="true"
              />
              {destination.rating.toFixed(1)} Editor Rating
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream tracking-tight leading-[1.06]">
            {destination.name}
          </h1>
          <p className="mt-3 inline-flex items-center gap-2 text-sm sm:text-base text-cream/90">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            {destination.region}, {destination.country}
            <span className="text-cream/50 hidden sm:inline">&middot;</span>
            <span className="text-cream/75 text-xs hidden sm:inline font-mono">
              {destination.coordinates}
            </span>
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                Destination Overview
              </p>
              <p className="font-serif text-2xl sm:text-3xl text-charcoal leading-snug mb-5">
                {destination.tagline}
              </p>
              <p className="text-base text-muted leading-relaxed">
                {destination.description}
              </p>
            </div>

            {/* Popular Attractions */}
            <div className="border-t border-sand pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                What Not to Miss
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-6">
                Popular attractions
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.attractions.map((attraction) => (
                  <li
                    key={attraction}
                    className="flex items-start gap-3 bg-white border border-sand/80 rounded-xl p-4"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-forest shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-charcoal font-medium leading-snug">
                      {attraction}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Secondary Gallery */}
            {destination.gallery && destination.gallery.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {destination.gallery.map((imageUrl, idx) => (
                  <div
                    key={imageUrl}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-deep"
                  >
                    <Image
                      src={imageUrl}
                      alt={`${destination.name} scenic view ${idx + 2}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Travel Tips */}
            <div className="bg-cream-deep border border-sand rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                Practical Advice
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-5">
                Travel tips from our editors
              </h2>
              <ol className="space-y-4">
                {destination.travelTips.map((tip, index) => (
                  <li key={tip} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-forest text-cream text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                      {tip}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Sticky Planning Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="bg-white border border-sand rounded-2xl p-6 space-y-5">
                <h2 className="font-serif text-xl text-charcoal pb-4 border-b border-sand/70">
                  Trip Snapshot
                </h2>

                <div className="flex items-start gap-3">
                  <Calendar
                    className="w-5 h-5 text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">
                      Best time to visit
                    </p>
                    <p className="text-sm font-medium text-charcoal mt-0.5">
                      {destination.bestTimeToVisit}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">
                      Recommended stay
                    </p>
                    <p className="text-sm font-medium text-charcoal mt-0.5">
                      {destination.recommendedDays} days
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass
                    className="w-5 h-5 text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">
                      Estimated budget tier
                    </p>
                    <p className="text-sm font-medium text-charcoal mt-0.5">
                      {destination.priceLevel}
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
                >
                  Request a custom itinerary note
                </Link>
              </div>

              <TravelPlannerCounter
                label={`Days in ${destination.name}`}
                initialValue={destination.recommendedDays}
                helperText={`We recommend around ${destination.recommendedDays} days to explore ${destination.name} at an easy pace.`}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Related Destinations */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2">
              Keep Exploring
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight">
              Related destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="editorial-link text-sm font-medium text-forest"
          >
            View all destinations
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((item) => (
            <DestinationCard key={item.id} destination={item} />
          ))}
        </div>
      </section>
    </article>
  );
}
