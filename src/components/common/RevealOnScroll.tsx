import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  scale?: number;
  amount?: number;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.75,
  yOffset = 28,
  xOffset = 0,
  scale = 1,
  amount = 0.12,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [animateOnScroll, setAnimateOnScroll] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Only apply scroll-reveal animation to sections that start below the initial viewport
    // so SSR HTML stays 100% visible (opacity: 1) and hydration matches cleanly.
    if (rect.top > window.innerHeight * 0.95) {
      setAnimateOnScroll(true);
    }
  }, [prefersReducedMotion]);

  if (!animateOnScroll || prefersReducedMotion) {
    return (
      <div ref={wrapperRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={wrapperRef}
      className={className}
      initial={{
        opacity: 0,
        y: yOffset,
        x: xOffset,
        scale,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount,
        margin: '0px 0px -48px 0px',
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};
