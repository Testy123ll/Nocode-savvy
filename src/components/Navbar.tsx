'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile menu on route change
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 w-full z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" onClick={handleLinkClick} className="flex items-center gap-2 flex-shrink-0">
          <span className="material-symbols-outlined text-primary text-3xl">bolt</span>
          <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">No Code Savvy</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            id="theme-toggle"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {mounted && resolvedTheme === 'dark' ? (
              <span className="material-symbols-outlined text-slate-300">light_mode</span>
            ) : (
              <span className="material-symbols-outlined text-slate-600">dark_mode</span>
            )}
          </button>

          {/* Book a Call Button - hidden on mobile */}
          <Link
            href="/contact"
            className="hidden md:inline-block bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all glow-primary"
          >
            Book a Call
          </Link>

          {/* Hamburger Button - mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950`}
      >
        <nav className="flex flex-col px-4 py-4 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary py-3 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <Link
              href="/contact"
              onClick={handleLinkClick}
              className="bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-lg text-sm font-bold transition-all glow-primary flex items-center justify-center gap-2"
            >
              Book a Call <span className="material-symbols-outlined text-sm">calendar_today</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
