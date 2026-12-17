import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';

export const NEXO_EASE = [0.22, 1, 0.36, 1] as const;

/** Thin 2px spring-damped reading progress bar pinned under the Navbar */
export function MotionScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-[#008C7E] via-emerald-400 to-teal-400"
    />
  );
}

/** Word-by-word or masked-line kinetic headline reveal */
export function TextReveal({
  children,
  variant = 'masked-line',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'masked-line' | 'directional-word';
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  if (variant === 'directional-word' && typeof children === 'string') {
    const words = children.split(' ');
    return (
      <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: '108%', opacity: 0 }}
              animate={inView ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              transition={{
                duration: 0.3,
                delay: delay + idx * 0.025,
                ease: NEXO_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '20%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '20%', opacity: 0 }}
        transition={{ duration: 0.3, delay, ease: NEXO_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Smooth viewport section entrance */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.3, delay: Math.min(delay, 0.14), ease: NEXO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.03,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.44,
      ease: NEXO_EASE,
    },
  },
};

/** Choreographed grid container */
export function StaggerGrid({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-6%' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const StaggerCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
};

/** Tactile magnetic offset on desktop fine-pointer buttons */
export function MagneticButton({
  children,
  className = '',
  strength = 7,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const tx = Math.max(-10, Math.min(10, relX * strength));
    const ty = Math.max(-7, Math.min(7, relY * (strength * 0.7)));
    ref.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
  };

  const onMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-flex transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/** Specular 35-degree light sweep overlay on hover */
export function MetallicSweep({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden rounded-[inherit] ${className}`}
    >
      <span className="absolute -inset-y-8 -left-1/2 w-1/3 rotate-[35deg] -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
    </span>
  );
}

/** Cursor-tracking optical spotlight surface */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMouseMove} className={`nexo-spotlight ${className}`}>
      {children}
    </div>
  );
}

/** Scroll-linked subtle vertical parallax frame for photography */
export function ParallaxMediaFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  if (prefersReduced) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="-mt-4 h-[calc(100%+32px)] w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Smooth vertical rolling text micro-interaction for nav/CTA labels */
export function CharacterRoll({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <span className={className}>{text}</span>;

  return (
    <span className={`group/roll relative inline-flex overflow-hidden align-bottom ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full text-[#008C7E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:translate-y-0 dark:text-emerald-400"
      >
        {text}
      </span>
    </span>
  );
}
