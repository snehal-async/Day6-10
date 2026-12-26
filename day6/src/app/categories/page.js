import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { categories } from '@/data/categories';
import { destinations } from '@/data/destinations';

export const metadata = {
  title: 'Travel Categories',
  description:
    'Discover destinations curated by landscape and experience—from alpine mountains and coastal coves to historic quarters and creative cities.',
};

export default function CategoriesPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
            Curated Themes
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
            Travel by landscape &amp; rhythm
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Whether you&rsquo;re drawn to quiet alpine valleys, salt-washed
            harbors, or layered historic neighborhoods, start with the mood you
            want to feel.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {categories.map((category, index) => {
            const count = destinations.filter(
              (dest) => dest.category === category.slug
            ).length;
            const reversed = index % 2 === 1;

            return (
              <article
                key={category.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-sand rounded-3xl overflow-hidden p-5 sm:p-8 lg:p-10"
              >
                <div
                  className={`lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-deep ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-cream/92 text-charcoal text-xs font-medium">
                    {count} {count === 1 ? 'destination' : 'destinations'}
                  </span>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    0{index + 1} &middot; {category.name}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight">
                    {category.tagline}
                  </h2>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {category.description}
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                      <Sparkles className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                      Signature Highlights
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {category.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-xs text-charcoal/85 bg-cream-deep border border-sand/80 px-3 py-1.5 rounded-full"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-sand/70 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-xs text-muted">
                      <Calendar className="w-4 h-4 text-forest" aria-hidden="true" />
                      Best season: <strong className="text-charcoal font-medium">{category.bestSeason}</strong>
                    </span>

                    <Link
                      href={`/destinations?category=${category.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
                    >
                      Explore {category.name}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
