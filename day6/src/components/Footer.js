import Link from 'next/link';
import { Globe, Mail, Compass, Camera, Play } from 'lucide-react';
import BrandMark from './BrandMark';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/categories', label: 'Categories' },
  { href: '/guides', label: 'Travel Guides' },
  { href: '/about', label: 'About Roamly' },
  { href: '/contact', label: 'Contact' },
];

const popularDestinations = [
  { href: '/destinations/kyoto-japan', label: 'Kyoto, Japan' },
  { href: '/destinations/dolomites-italy', label: 'The Dolomites, Italy' },
  { href: '/destinations/amalfi-coast-italy', label: 'Amalfi Coast, Italy' },
  { href: '/destinations/reykjavik-south-coast-iceland', label: 'South Coast, Iceland' },
  { href: '/destinations/lisbon-portugal', label: 'Lisbon, Portugal' },
  { href: '/destinations/banff-canada', label: 'Banff National Park' },
];

const socialLinks = [
  { href: 'https://instagram.com', label: 'Instagram', icon: Camera },
  { href: 'https://youtube.com', label: 'YouTube', icon: Play },
  { href: 'https://roamly.travel', label: 'Journal', icon: Globe },
  { href: 'mailto:hello@roamly.travel', label: 'Email', icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-cream mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-cream/15">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-cream">
              <BrandMark className="w-7 h-7" stroke="currentColor" />
              <span className="font-serif text-2xl font-medium tracking-tight">
                Roamly
              </span>
            </Link>
            <p className="text-cream/75 text-sm leading-relaxed max-w-sm">
              An independent travel discovery journal curating thoughtful
              destinations, slow itineraries, and practical field notes for
              curious travelers around the world.
            </p>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cream/60 pt-1">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Curated places worth remembering</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/85 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60 mb-5">
              Popular Destinations
            </h3>
            <ul className="space-y-3">
              {popularDestinations.map((dest) => (
                <li key={dest.href}>
                  <Link
                    href={dest.href}
                    className="text-sm text-cream/85 hover:text-white transition-colors"
                  >
                    {dest.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">
              Follow the Journal
            </h3>
            <p className="text-sm text-cream/75 leading-relaxed">
              Seasonal destination notes, photography dispatches, and field
              guides from our editors.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={item.label}
                    className="w-10 h-10 rounded-full border border-cream/25 flex items-center justify-center text-cream/85 hover:bg-cream hover:text-forest transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/65">
          <p>&copy; {year} Roamly Travel Journal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-cream transition-colors">
              Editorial Policy
            </Link>
            <Link href="/contact" className="hover:text-cream transition-colors">
              Get in Touch
            </Link>
            <span>Crafted with Next.js App Router</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
