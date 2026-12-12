import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MaskedHeading({
  children,
  className = '',
  delay = 0,
  as = 'h1',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = motion[as];

  if (shouldReduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay, ease: EASE_EDITORIAL }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'up'
      ? { y: 22, x: 0 }
      : direction === 'left'
        ? { x: -24, y: 0 }
        : direction === 'right'
          ? { x: 24, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={`h-px w-full bg-[#D6D0C6] dark:bg-[#2E2A31] ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: 'left' }}
      className={`h-px w-full bg-[#D6D0C6] dark:bg-[#2E2A31] ${className}`}
    />
  );
}

export function ScrollProgressRule() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C83E4D] z-50 pointer-events-none"
      aria-hidden="true"
    />
  );
}
