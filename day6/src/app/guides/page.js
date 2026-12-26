import GuideCard from '@/components/GuideCard';
import GuidesExplorer from '@/components/GuidesExplorer';
import { guides, guideTypes } from '@/data/guides';

export const metadata = {
  title: 'Travel Guides',
  description:
    'Read slow travel essays, practical packing tips, destination guides, and stories from Roamly’s global contributors.',
};

export default function GuidesPage() {
  const featuredGuide = guides.find((guide) => guide.featured) || guides[0];
  const remainingGuides = guides.filter((guide) => guide.id !== featuredGuide.id);

  return (
    <div className="pt-28 sm:pt-32">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
            The Roamly Journal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
            Field notes, essays &amp; travel guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Practical preparation paired with thoughtful storytelling—written to
            help you arrive curious, travel lightly, and notice more along the
            way.
          </p>
        </div>

        {/* Featured Story */}
        <div className="mb-16">
          <GuideCard guide={featuredGuide} featured />
        </div>

        {/* Filterable Articles & Guides */}
        <div className="border-t border-sand pt-14">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2">
              Browse the Archive
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight">
              Stories &amp; practical guides
            </h2>
          </div>

          <GuidesExplorer guides={remainingGuides} guideTypes={guideTypes} />
        </div>
      </section>
    </div>
  );
}
