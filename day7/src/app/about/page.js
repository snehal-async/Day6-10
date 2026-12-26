import Image from 'next/image';
import Link from 'next/link';
import { Compass, Feather, Globe2, ArrowRight, HeartHandshake } from 'lucide-react';

export const metadata = {
  title: 'About Roamly',
  description:
    'Learn about Roamly’s mission to champion thoughtful, slow travel through curated destination discovery and editorial storytelling.',
};

const values = [
  {
    icon: Compass,
    title: 'Curated, never crowded',
    description:
      'Rather than listing thousands of generic attractions, we focus on places with genuine character, natural beauty, and lasting stories.',
  },
  {
    icon: Feather,
    title: 'Editorial clarity',
    description:
      'Every destination note highlights the best season, honest pace, and small details that turn an ordinary trip into a lasting memory.',
  },
  {
    icon: Globe2,
    title: 'Respect for local rhythm',
    description:
      'We favor shoulder-season visits, walkable neighborhoods, regional ferries, and independent stays that support host communities.',
  },
  {
    icon: HeartHandshake,
    title: 'Calm by design',
    description:
      'No pop-up urgency timers or noisy banners—just a quiet space to read, compare landscapes, and imagine your next journey.',
  },
];

const stats = [
  { value: '12+', label: 'Curated destinations' },
  { value: '6', label: 'Travel categories' },
  { value: '4.8', label: 'Average editorial score' },
  { value: '100%', label: 'Independent curation' },
];

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-32">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              About Roamly
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
              Built for travelers who prefer depth over checklists.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Roamly is an independent travel discovery platform inspired by
              classic print atlases and modern field journals. We bring together
              remarkable landscapes, seasonal timing, and honest travel tips so
              you can spend less time scrolling and more time experiencing a
              place.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/destinations"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
              >
                Explore the atlas
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full border border-sand bg-white text-charcoal text-sm font-medium hover:border-forest/40 transition-colors"
              >
                Say hello
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-cream-deep border border-sand">
            <Image
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=85"
              alt="Traveler in wooden boat gliding across serene alpine lake"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-cream-deep border border-sand rounded-2xl p-8 sm:p-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-serif text-3xl sm:text-4xl text-forest">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-20 sm:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-sand rounded-2xl p-8 sm:p-10 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Our Mission
            </p>
            <h2 className="font-serif text-3xl text-charcoal tracking-tight">
              Make thoughtful discovery effortless.
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              We strip away cluttered booking widgets and generic top-ten lists
              to give travelers clear, grounded guidance—when to go, how long to
              stay, and which quiet corners make a destination unforgettable.
            </p>
          </div>

          <div className="bg-forest text-cream rounded-2xl p-8 sm:p-10 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
              Our Vision
            </p>
            <h2 className="font-serif text-3xl text-cream tracking-tight">
              A slower, more attentive way to see the world.
            </h2>
            <p className="text-sm sm:text-base text-cream/85 leading-relaxed">
              We envision a community of curious travelers who leave light
              footprints, honor local traditions, and return home with vivid
              stories rather than rushed snapshots.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Roamly */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-20 sm:mt-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
            Why Choose Roamly
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight">
            Designed like a magazine, built like a modern atlas.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-sand rounded-2xl p-6 space-y-4"
              >
                <div className="w-11 h-11 rounded-full bg-cream-deep text-forest flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
