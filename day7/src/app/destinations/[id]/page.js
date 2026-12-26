import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Users,
  Globe,
  Languages,
  Banknote,
  ExternalLink,
  Compass,
  Maximize2,
} from 'lucide-react';
import {
  getAllCountries,
  getCountryByCode,
  formatCapital,
  formatPopulation,
  formatArea,
  formatLanguages,
  formatCurrencies,
} from '@/lib/countries';
import CountryCard from '@/components/CountryCard';
import TravelPlannerCounter from '@/components/TravelPlannerCounter';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const country = await getCountryByCode(id);

  if (!country) {
    return {
      title: 'Country Not Found',
    };
  }

  return {
    title: `${country.name.common} (${country.cca3})`,
    description: `Explore ${country.name.common} — capital ${formatCapital(
      country.capital
    )}, region ${country.region}, population ${formatPopulation(
      country.population
    )}.`,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { id } = await params;

  if (!id || typeof id !== 'string') {
    notFound();
  }

  // Server-side data fetching by ISO cca3 code
  const country = await getCountryByCode(id);

  if (!country) {
    notFound();
  }

  const allCountries = await getAllCountries();
  const relatedCountries = allCountries
    .filter(
      (item) =>
        item.cca3 !== country.cca3 &&
        (item.subregion && country.subregion
          ? item.subregion === country.subregion
          : item.region === country.region)
    )
    .slice(0, 3);

  const capitalText = formatCapital(country.capital);
  const populationText = formatPopulation(country.population);
  const areaText = formatArea(country.area);
  const languages = formatLanguages(country.languages);
  const currencies = formatCurrencies(country.currencies);
  const flagSrc = country.flags?.svg || country.flags?.png || '';
  const hasGoogleMaps = Boolean(country.maps?.googleMaps);

  return (
    <article className="pt-24 sm:pt-28">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted hover:text-forest mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Destinations
        </Link>

        {/* Country Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-sand rounded-3xl p-6 sm:p-8 lg:p-10 mb-12">
          <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden bg-cream-deep border border-sand/70">
            {flagSrc ? (
              <Image
                src={flagSrc}
                alt={country.flags?.alt || `Flag of ${country.name.common}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted gap-3">
                <Globe className="w-12 h-12 text-forest/40" aria-hidden="true" />
                <span className="text-xs uppercase tracking-widest">
                  Flag unavailable
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/destinations?region=${encodeURIComponent(country.region)}`}
                className="inline-flex items-center px-3.5 py-1 rounded-full bg-cream-deep border border-sand text-forest text-xs font-medium hover:border-forest/40 transition-colors"
              >
                {country.region}
              </Link>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-charcoal text-cream text-xs font-mono tracking-wider">
                {country.cca3}
              </span>
            </div>

            <div>
              <h1 className="font-serif text-4xl sm:text-5xl text-charcoal tracking-tight leading-[1.08]">
                {country.name.common}
              </h1>
              {country.name.official &&
                country.name.official !== country.name.common && (
                  <p className="text-sm text-muted mt-2">
                    {country.name.official}
                  </p>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-charcoal/85 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-forest" aria-hidden="true" />
                {capitalText}
              </span>
              {country.subregion && (
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-forest" aria-hidden="true" />
                  {country.subregion}
                </span>
              )}
            </div>

            {hasGoogleMaps && (
              <div className="pt-2">
                <a
                  href={country.maps.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Details Grid + Planner Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white border border-sand rounded-2xl p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Capital City
                </div>
                <p className="font-serif text-2xl text-charcoal">
                  {capitalText}
                </p>
              </div>

              <div className="bg-white border border-sand rounded-2xl p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  Region &amp; Subregion
                </div>
                <p className="font-serif text-2xl text-charcoal">
                  {country.region}
                </p>
                <p className="text-xs text-muted">
                  {country.subregion || 'Subregion not specified'}
                </p>
              </div>

              <div className="bg-white border border-sand rounded-2xl p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  Population
                </div>
                <p className="font-serif text-2xl text-charcoal tabular-nums">
                  {populationText}
                </p>
              </div>

              <div className="bg-white border border-sand rounded-2xl p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  Land Area
                </div>
                <p className="font-serif text-2xl text-charcoal tabular-nums">
                  {areaText}
                </p>
              </div>
            </div>

            {/* Languages & Currencies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-cream-deep border border-sand rounded-2xl p-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest mb-4">
                  <Languages className="w-4 h-4" aria-hidden="true" />
                  Languages
                </div>
                {languages.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <li
                        key={lang}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-sand text-sm text-charcoal"
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">
                    No official language data listed for this country.
                  </p>
                )}
              </div>

              <div className="bg-cream-deep border border-sand rounded-2xl p-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest mb-4">
                  <Banknote className="w-4 h-4" aria-hidden="true" />
                  Currency
                </div>
                {currencies.length > 0 ? (
                  <ul className="space-y-2">
                    {currencies.map((currency) => (
                      <li
                        key={currency}
                        className="text-sm text-charcoal font-medium bg-white border border-sand rounded-xl px-4 py-2.5"
                      >
                        {currency}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">
                    No official currency data listed for this country.
                  </p>
                )}
              </div>
            </div>

            {/* Neighboring Borders */}
            {country.borders && country.borders.length > 0 && (
              <div className="bg-white border border-sand rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest mb-4">
                  Bordering Countries
                </p>
                <div className="flex flex-wrap gap-2">
                  {country.borders.map((borderCode) => (
                    <Link
                      key={borderCode}
                      href={`/destinations/${borderCode}`}
                      className="px-3.5 py-1.5 rounded-full bg-cream-deep border border-sand text-xs font-mono text-charcoal hover:bg-forest hover:text-cream hover:border-forest transition-colors"
                    >
                      {borderCode}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <TravelPlannerCounter
              label={`Days in ${country.name.common}`}
              initialValue={7}
              helperText="Use this interactive planner counter to sketch your travel pace before booking transit."
            />

            <div className="bg-white border border-sand rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-xl text-charcoal">
                Quick Reference
              </h2>
              <dl className="divide-y divide-sand/70 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-muted">ISO Alpha-3</dt>
                  <dd className="font-mono text-charcoal">{country.cca3}</dd>
                </div>
                {country.cca2 && (
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-muted">ISO Alpha-2</dt>
                    <dd className="font-mono text-charcoal">{country.cca2}</dd>
                  </div>
                )}
                {Array.isArray(country.latlng) && country.latlng.length === 2 && (
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-muted">Coordinates</dt>
                    <dd className="font-mono text-charcoal text-xs">
                      {country.latlng[0].toFixed(2)}, {country.latlng[1].toFixed(2)}
                    </dd>
                  </div>
                )}
              </dl>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full border border-sand bg-cream-deep text-sm font-medium text-charcoal hover:border-forest/40 transition-colors"
              >
                Ask our editors about {country.name.common}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Countries */}
      {relatedCountries.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2">
                Nearby &amp; Regional
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight">
                More in {country.subregion || country.region}
              </h2>
            </div>
            <Link
              href={`/destinations?region=${encodeURIComponent(country.region)}`}
              className="editorial-link text-sm font-medium text-forest"
            >
              View all in {country.region}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCountries.map((item) => (
              <CountryCard key={item.cca3} country={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
