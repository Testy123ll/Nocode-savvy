'use client';

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  category: string;
  avatar: string;
  avatarAlt: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Emmanuel built Joey Travels incredibly fast. The Bubble architecture is solid, and navigating the discovery and booking features is completely seamless for our users. He took a wild idea and turned it into a real, working platform.",
    name: "Founder, Joey Travels",
    role: "Founder",
    category: "Travel Platform",
    avatar: "/images/avatars/founder_joey.png",
    avatarAlt: "Founder of Joey Travels",
  },
  {
    id: 2,
    quote:
      "The Mwawazi SaaS platform came ALIVE thanks to Emmanuel. The way he structured the application processes and university selection algorithms inside Bubble saved us months of coding.",
    name: "Lead Platform Architect, Mwawazi",
    role: "Lead Platform Architect",
    category: "EdTech SaaS",
    avatar: "/images/avatars/architect_mwawazi.png",
    avatarAlt: "Lead Platform Architect at Mwawazi",
  },
  {
    id: 3,
    quote:
      "Extremely professional. Emmanuel took my medical practice online with a clean, highly accessible portfolio site. Patients constantly complement the UX and ease of viewing my surgical credentials.",
    name: "Dr. Saad Ajmal",
    role: "Surgeon",
    category: "Healthcare",
    avatar: "/images/avatars/surgeon_saad.png",
    avatarAlt: "Dr. Saad Ajmal",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1 text-yellow-400 mb-4" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="material-symbols-outlined text-lg" aria-hidden="true">
          star
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const goTo = useCallback(
    (index: number, dir: 'left' | 'right') => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setActive(index);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  const prev = useCallback(() => {
    const idx = (active - 1 + testimonials.length) % testimonials.length;
    goTo(idx, 'left');
  }, [active, goTo]);

  const next = useCallback(() => {
    const idx = (active + 1) % testimonials.length;
    goTo(idx, 'right');
  }, [active, goTo]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  // Keyboard support
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next]);

  const t = testimonials[active];

  return (
    <section className="py-24 overflow-hidden relative" aria-label="Client Testimonials">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-yellow-400/10 text-yellow-500 px-4 py-1.5 rounded-full text-sm font-bold mb-4 tracking-wide uppercase">
          <span className="material-symbols-outlined text-base">star</span>
          5-Star Rated
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-3">
          Client Testimonials
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Let the testimonials speak for themselves 😉
        </p>
      </div>

      {/* Carousel */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-2xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
        >
          {/* Slide */}
          <div
            key={active}
            className={`transition-all duration-300 ${
              animating
                ? direction === 'right'
                  ? 'opacity-0 translate-x-8'
                  : 'opacity-0 -translate-x-8'
                : 'opacity-100 translate-x-0'
            }`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Testimonial ${active + 1} of ${testimonials.length}`}
          >
            <div className="glass p-8 md:p-12 rounded-2xl border border-slate-200 dark:border-slate-700 relative">
              {/* Big quote icon */}
              <span
                className="material-symbols-outlined absolute top-6 right-6 text-7xl text-primary/10 select-none pointer-events-none"
                aria-hidden="true"
              >
                format_quote
              </span>

              <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg shadow-primary/10">
                    <Image
                      src={t.avatar}
                      alt={t.avatarAlt}
                      width={144}
                      height={144}
                      className="w-full h-full object-cover"
                      priority={active === 0}
                    />
                  </div>
                  {/* Verified badge */}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-white text-sm">verified</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col text-center sm:text-left">
                  <StarRating />
                  <blockquote className="text-base sm:text-lg md:text-xl font-medium text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div>
                    <h4 className="font-black text-lg text-slate-900 dark:text-white">{t.name}</h4>
                    <p className="text-primary text-sm font-bold uppercase tracking-wider mt-1">
                      {t.category}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5 mt-8">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full glass border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 group"
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 group-hover:text-white">
              arrow_left_alt
            </span>
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => goTo(i, i > active ? 'right' : 'left')}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? 'w-8 h-2.5 bg-primary'
                    : 'w-2.5 h-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full glass border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 group"
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 group-hover:text-white">
              arrow_right_alt
            </span>
          </button>
        </div>

        {/* Fun tagline */}
        <p className="text-center text-sm text-slate-500 dark:text-slate-500 mt-6 italic">
          Not to brag... okay, maybe just a little 😅. Ready to be impressed too? 😏
          <br className="hidden sm:block" />
          Let&apos;s make your project the next 5-star story. 😎
        </p>
      </div>
    </section>
  );
}
