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
 * Entrada suave y rápida al hacer scroll (estilo Carrocerías).
 * Siempre once: true para evitar que las secciones queden ocultas o tarden en aparecer.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0, y = 14 }) => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02, margin: '0px 0px 0px 0px' }}
      transition={{ duration: 0.3, delay: Math.min(delay, 0.15), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
