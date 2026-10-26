import React, { useRef } from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { motion, useScroll, useTransform } from 'motion/react';

export const CinematicBreak: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={sectionRef} className="relative py-28 lg:py-36 bg-[#06140F] text-white overflow-hidden">
      {/* Background Image with Cinematic Scrim */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 scale-110 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=2000&q=85"
          alt="Sri Gopala Krishna Nursery lush palm groves in Kadiyam"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06140F]/95 via-[#163828]/85 to-[#06140F]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(#C49746_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-[#C49746]/40 text-xs text-[#C49746] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>HORTICULTURAL SANCTUARY</span>
        </div>

        <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FAF8F5] leading-tight text-balance">
          More Than a Nursery. <br />
          <span className="italic text-[#C49746]">A Growing Legacy.</span>
        </h2>

        <p className="mt-6 text-sm sm:text-base md:text-lg text-stone-200 font-light leading-relaxed max-w-2xl text-balance">
          Every seed, graft, and mature tree at Sri Gopala Krishna Nursery carries the life-giving vitality of Kadiyam’s Godavari delta — prepared by master growers to flourish in your landscape for generations to come.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C49746]" />
            <span>Kadiyam, East Godavari, AP</span>
          </div>
          <span className="text-emerald-500">·</span>
          <span>Open 7 Days a Week (7 AM – 7 PM)</span>
          <span className="text-emerald-500">·</span>
          <span>Personal & Project Visits Welcome</span>
        </div>
      </div>
    </section>
  );
};
