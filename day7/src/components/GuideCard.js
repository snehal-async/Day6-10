import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowUpRight } from 'lucide-react';

export default function GuideCard({ guide, featured = false }) {
  return (
    <article
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-sand/80 hover:border-forest/30 transition-all duration-300 ${
        featured ? 'lg:grid lg:grid-cols-12' : 'h-full'
      }`}
    >
      <div
        className={`relative overflow-hidden bg-cream-deep ${
          featured ? 'aspect-[16/10] lg:aspect-auto lg:col-span-7 lg:min-h-[380px]' : 'aspect-[16/10]'
        }`}
      >
        <Image
          src={guide.image}
          alt={guide.title}
          fill
          sizes={
            featured
              ? '(max-width: 1024px) 100vw, 58vw'
              : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          }
          className="object-cover editorial-image"
        />
      </div>

      <div
        className={`flex flex-col justify-between flex-1 ${
          featured ? 'p-6 sm:p-8 lg:p-10 lg:col-span-5' : 'p-5 sm:p-6'
        }`}
      >
        <div>
          <div className="flex items-center gap-3 text-xs text-muted mb-3">
            <span className="font-semibold uppercase tracking-[0.14em] text-forest">
              {guide.type}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
          </div>

          <h3
            className={`font-serif text-charcoal leading-snug group-hover:text-forest transition-colors ${
              featured ? 'text-2xl sm:text-3xl mb-4' : 'text-xl mb-3'
            }`}
          >
            {guide.title}
          </h3>

          <p className="text-sm text-muted leading-relaxed line-clamp-3">
            {guide.excerpt}
          </p>

          {featured && guide.highlights && (
            <ul className="mt-5 space-y-2 border-t border-sand/70 pt-5">
              {guide.highlights.slice(0, 2).map((item) => (
                <li
                  key={item}
                  className="text-xs sm:text-sm text-charcoal/85 flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-5 mt-5 border-t border-sand/70 flex items-center justify-between">
          <div className="text-xs">
            <p className="font-medium text-charcoal">{guide.author}</p>
            <p className="text-muted">{guide.date}</p>
          </div>
          <Link
            href={`/guides#${guide.id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:text-forest-light transition-colors"
          >
            Read guide
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
