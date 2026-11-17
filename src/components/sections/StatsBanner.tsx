import React, { useEffect, useRef, useState } from 'react';

interface StatConfig {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatConfig[] = [
  { target: 500, suffix: '+', label: 'Plant Varieties' },
  { target: 25, suffix: '+', label: 'Years Experience' },
  { target: 10000, suffix: '+', label: 'Happy Customers' },
  { target: 28, suffix: '+', label: 'States Served' },
];

export const StatsBanner: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map((s) => s.target));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || hasAnimated) return;

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();

          const duration = 1100;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounts(STATS.map((s) => Math.max(1, Math.round(s.target * eased))));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setCounts(STATS.map((s) => s.target));
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      aria-label="Nursery Key Figures"
      className="bg-[#122B22] text-[#FAF8F4] py-14 sm:py-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 sm:px-6 text-center ${
                idx > 0 ? 'lg:border-l lg:border-white/15' : ''
              }`}
            >
              <div className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#FAF8F4] tabular-nums tracking-tight">
                {counts[idx].toLocaleString('en-IN')}
                <span className="text-[#DFC07A]">{stat.suffix}</span>
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-stone-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
