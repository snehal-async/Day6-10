'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandMark from './BrandMark';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/categories', label: 'Categories' },
  { href: '/guides', label: 'Travel Guides' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  const useSolidStyle = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useSolidStyle
          ? 'bg-cream/95 backdrop-blur-md border-b border-sand text-charcoal'
          : 'bg-gradient-to-b from-black/45 to-transparent text-cream'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm"
          aria-label="Roamly home"
        >
          <BrandMark
            className="w-7 h-7 transition-transform duration-500 group-hover:rotate-45"
            stroke="currentColor"
          />
          <span className="font-serif text-2xl font-medium tracking-tight">
            Roamly
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                  isActive
                    ? useSolidStyle
                      ? 'text-forest'
                      : 'text-white'
                    : useSolidStyle
                    ? 'text-charcoal/75 hover:text-forest'
                    : 'text-cream/85 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                      useSolidStyle ? 'bg-forest' : 'bg-cream'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/destinations"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 ${
              useSolidStyle
                ? 'bg-forest text-cream hover:bg-forest-light'
                : 'bg-cream text-charcoal hover:bg-white'
            }`}
          >
            Explore
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
            useSolidStyle
              ? 'text-charcoal hover:bg-cream-deep'
              : 'text-cream hover:bg-white/15'
          }`}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-cream border-b border-sand px-5 pb-6 pt-2"
        >
          <div className="flex flex-col divide-y divide-sand/70">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    isActive ? 'text-forest' : 'text-charcoal/85'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="py-3.5 text-base font-medium text-charcoal/85"
            >
              Contact
            </Link>
          </div>
          <Link
            href="/destinations"
            onClick={closeMobileMenu}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors"
          >
            Explore Destinations
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
