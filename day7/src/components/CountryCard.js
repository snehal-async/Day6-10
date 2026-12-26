'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Users, Globe } from 'lucide-react';
import { formatCapital, formatPopulation } from '@/lib/countries';

export default function CountryCard({ country }) {
  const [imgError, setImgError] = useState(false);

  const name = country?.name?.common || 'Unknown Country';
  const capitalText = formatCapital(country?.capital);
  const populationText = formatPopulation(country?.population);
  const region = country?.region || 'Other';
  const code = country?.cca3 || '';
  const flagSrc = country?.flags?.svg || country?.flags?.png || '';

  return (
    <Link
      href={`/destinations/${code}`}
      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-sand/80 hover:border-forest/35 transition-all duration-300"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-deep border-b border-sand/50">
        {flagSrc && !imgError ? (
          <Image
            src={flagSrc}
            alt={country?.flags?.alt || `Flag of ${name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
            className="object-cover editorial-image"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted gap-2 bg-cream-deep">
            <Globe className="w-8 h-8 text-forest/50" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide uppercase">
              {code || 'N/A'}
            </span>
          </div>
        )}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-cream/95 backdrop-blur-sm text-charcoal text-xs font-medium tracking-wide shadow-sm">
            {region}
          </span>
        </div>
        <div className="absolute top-3.5 right-3.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-charcoal/70 backdrop-blur-sm text-cream text-[11px] font-mono tracking-wider">
            {code}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl text-charcoal leading-snug group-hover:text-forest transition-colors mb-3 line-clamp-1">
            {name}
          </h3>

          <dl className="space-y-2 text-sm text-muted">
            <div className="flex items-center gap-2">
              <MapPin
                className="w-4 h-4 text-forest shrink-0"
                aria-hidden="true"
              />
              <dt className="sr-only">Capital</dt>
              <dd className="truncate">{capitalText}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Users
                className="w-4 h-4 text-forest shrink-0"
                aria-hidden="true"
              />
              <dt className="sr-only">Population</dt>
              <dd className="tabular-nums">{populationText}</dd>
            </div>
          </dl>
        </div>

        <div className="pt-4 mt-5 border-t border-sand/70 flex items-center justify-between text-sm">
          <span className="text-xs text-muted truncate pr-2">
            {country?.subregion || region}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-forest group-hover:translate-x-0.5 transition-transform shrink-0">
            View details
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
