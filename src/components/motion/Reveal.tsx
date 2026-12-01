import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  exitOnScroll?: boolean;
}

/**
 * Entrada y salida ligadas al scroll: los bloques vuelven a ocultarse al
 * abandonar el viewport, y empiezan un 15% antes para que no aparezcan tarde.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0, y = 18, exitOnScroll = true }) => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: !exitOnScroll, amount: 0.01, margin: '0px 0px -17.5% 0px' }}
      transition={{ duration: 0.48, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
};
