import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { getCategoryBySlug } from '@/data/categories';

export default function DestinationCard({ destination, variant = 'default' }) {
  const category = getCategoryBySlug(destination.category);
  const isLarge = variant === 'featured';

  return (
    <Link
      href={`/destinations/${destination.cca3 || destination.id}`}
      className={`group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-sand/80 hover:border-forest/30 transition-all duration-300 ${
        isLarge ? 'md:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-cream-deep ${
          isLarge
            ? 'aspect-[4/3] md:aspect-auto md:w-[56%] md:min-h-[340px]'
            : 'aspect-[4/3] w-full'
        }`}
      >
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          sizes={
            isLarge
              ? '(max-width: 768px) 100vw, 56vw'
              : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          }
          className="object-cover editorial-image"
        />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-cream/92 backdrop-blur-sm text-charcoal text-xs font-medium tracking-wide">
            {category ? category.name : destination.category}
          </span>
        </div>
      </div>

      <div
        className={`flex flex-col flex-1 justify-between ${
          isLarge ? 'p-6 sm:p-8 lg:p-10 md:w-[44%]' : 'p-5 sm:p-6'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-muted mb-2.5">
            <span className="inline-flex items-center gap-1 uppercase tracking-[0.12em]">
              <MapPin className="w-3.5 h-3.5 text-forest shrink-0" aria-hidden="true" />
              {destination.country}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-charcoal">
              <Star className="w-3.5 h-3.5 fill-terracotta text-terracotta" aria-hidden="true" />
              {destination.rating.toFixed(1)}
            </span>
          </div>

          <h3
            className={`font-serif text-charcoal leading-snug group-hover:text-forest transition-colors ${
              isLarge ? 'text-2xl sm:text-3xl mb-3' : 'text-xl sm:text-2xl mb-2'
            }`}
          >
            {destination.name}
          </h3>

          <p
            className={`text-muted leading-relaxed ${
              isLarge ? 'text-sm sm:text-base line-clamp-4' : 'text-sm line-clamp-2'
            }`}
          >
            {isLarge ? destination.description : destination.shortDescription}
          </p>
        </div>

        <div className="pt-5 mt-5 border-t border-sand/70 flex items-center justify-between text-sm">
          <span className="text-xs text-muted">
            {destination.recommendedDays} days &middot; {destination.priceLevel}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-forest group-hover:translate-x-0.5 transition-transform">
            View details
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
