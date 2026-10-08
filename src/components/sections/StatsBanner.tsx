import React, { useEffect, useState, useRef } from 'react';

interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  subtitle: string;
}

export const StatsBanner: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const stats: StatItem[] = [
    {
      id: 'varieties',
      value: 500,
      suffix: '+',
      label: 'Plant Varieties',
      subtitle: 'From exotic palms to GI fruit grafts',
    },
    {
      id: 'experience',
      value: 25,
      suffix: '+',
      label: 'Years Experience',
      subtitle: 'Continuous nursery stewardship',
    },
    {
      id: 'customers',
      value: 10000,
      suffix: '+',
      label: 'Happy Customers',
      subtitle: 'Homes, landscapers & developers',
    },
    {
      id: 'states',
      value: 28,
      suffix: '+',
      label: 'States Served',
      subtitle: 'Dedicated Pan-India delivery',
    },
  ];

  const [counts, setCounts] = useState<{ [key: string]: number }>({
    varieties: 0,
    experience: 0,
    customers: 0,
    states: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600; // ms
          const steps = 40;
          const intervalTime = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = Math.min(currentStep / steps, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCounts({
              varieties: Math.floor(500 * easeOut),
              experience: Math.floor(25 * easeOut),
              customers: Math.floor(10000 * easeOut),
              states: Math.floor(28 * easeOut),
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts({
                varieties: 500,
                experience: 25,
                customers: 10000,
                states: 28,
              });
            }
          }, intervalTime);
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={containerRef} className="bg-[#163828] text-white py-16 lg:py-20 border-y border-emerald-900/40 relative overflow-hidden">
      {/* Subtle Background Accent Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/40">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center ${
                idx > 0 ? 'pt-6 sm:pt-0 sm:pl-8 lg:pl-12' : ''
              }`}
            >
              <div className="flex items-baseline font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#C49746] font-mono tabular-nums">
                <span>
                  {stat.id === 'customers'
                    ? (counts[stat.id] || 0).toLocaleString('en-IN')
                    : counts[stat.id] || 0}
                </span>
                <span className="text-2xl sm:text-3xl text-emerald-400 font-sans ml-0.5">{stat.suffix}</span>
              </div>
              <h3 className="mt-2 text-sm sm:text-base font-semibold text-stone-100 tracking-wide">
                {stat.label}
              </h3>
              <p className="mt-1 text-xs text-stone-400 font-light max-w-[200px]">
                {stat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
