'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clock, CheckCircle2 } from 'lucide-react';

export default function GuidesExplorer({ guides, guideTypes }) {
  const [activeType, setActiveType] = useState('All');

  const filtered =
    activeType === 'All'
      ? guides
      : guides.filter((guide) => guide.type === activeType);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="group"
        aria-label="Filter travel guides by format"
      >
        {guideTypes.map((type) => {
          const active = activeType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setActiveType(type)}
              aria-pressed={active}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-forest text-cream'
                  : 'bg-white border border-sand text-charcoal/80 hover:border-forest/40'
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((guide) => (
          <article
            key={guide.id}
            id={guide.id}
            className="scroll-mt-28 flex flex-col bg-white border border-sand rounded-2xl overflow-hidden hover:border-forest/30 transition-colors"
          >
            <div className="relative aspect-[16/10] bg-cream-deep overflow-hidden">
              <Image
                src={guide.image}
                alt={guide.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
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

                <h2 className="font-serif text-2xl sm:text-3xl text-charcoal leading-snug mb-3">
                  {guide.title}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                  {guide.excerpt}
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-sand/70">
                  {guide.highlights.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-sm text-charcoal/85"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-forest shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-6 border-t border-sand/70 flex items-center justify-between text-xs">
                <div>
                  <p className="font-medium text-charcoal">{guide.author}</p>
                  <p className="text-muted">{guide.authorRole}</p>
                </div>
                <span className="text-muted">{guide.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
