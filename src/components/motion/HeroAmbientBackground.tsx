import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroAmbientBackgroundProps {
  variant?: 'editorial' | 'navy';
}

/**
 * Fondo animado arquitectónico de baja frecuencia para todos los heroes.
 * Combina ondas suaves de luz, retícula editorial fina y líneas de conexión orgánicas.
 * Respeta prefers-reduced-motion y evita efectos agresivos.
 */
export const HeroAmbientBackground: React.FC<HeroAmbientBackgroundProps> = ({
  variant = 'editorial',
}) => {
  const prefersReduced = useReducedMotion();

  if (variant === 'navy') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Retícula arquitectónica sutil */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_60%,transparent_100%)]" />

        {/* Ondas de luz teal y zafiro con respiración lenta */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 32, -16, 0],
                  y: [0, -20, 14, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 -top-28 h-[28rem] w-[28rem] rounded-full bg-[#009E97]/20 blur-[110px]"
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -28, 18, 0],
                  y: [0, 18, -14, 0],
                  scale: [1, 0.95, 1.06, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full bg-sky-400/15 blur-[110px]"
        />

        {/* Arco luminoso editorial */}
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M-80 460 C 260 320, 560 520, 920 340 C 1180 210, 1340 260, 1520 180"
            stroke="url(#nexoNavyWave)"
            strokeWidth="1.5"
            initial={prefersReduced ? false : { pathLength: 0.4, opacity: 0.35 }}
            animate={prefersReduced ? undefined : { pathLength: [0.4, 1, 0.4], opacity: [0.3, 0.75, 0.3] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="nexoNavyWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14C6BD" stopOpacity="0" />
              <stop offset="50%" stopColor="#14C6BD" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Retícula arquitectónica ultra-fina */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,31,58,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,31,58,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />

      {/* Auras orgánicas suaves */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 36, -18, 0],
                y: [0, -24, 16, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-[#009E97]/12 dark:bg-[#14C6BD]/14 blur-[120px]"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -26, 20, 0],
                y: [0, 22, -14, 0],
                scale: [1, 0.96, 1.05, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-amber-200/25 dark:bg-sky-500/10 blur-[120px]"
      />

      {/* Curvas topográficas minimalistas */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40 dark:opacity-25"
        viewBox="0 0 1440 680"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M-60 540 C 280 420, 560 590, 940 410 C 1180 295, 1340 340, 1500 240"
          stroke="url(#nexoEditorialWave)"
          strokeWidth="1.25"
          initial={prefersReduced ? false : { pathLength: 0.45, opacity: 0.4 }}
          animate={prefersReduced ? undefined : { pathLength: [0.45, 1, 0.45], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M-60 610 C 320 490, 640 640, 1020 470 C 1240 370, 1380 400, 1500 320"
          stroke="url(#nexoEditorialWave2)"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0.3, opacity: 0.25 }}
          animate={prefersReduced ? undefined : { pathLength: [0.3, 0.95, 0.3], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />
        <defs>
          <linearGradient id="nexoEditorialWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#009E97" stopOpacity="0" />
            <stop offset="45%" stopColor="#009E97" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nexoEditorialWave2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0" />
            <stop offset="55%" stopColor="#14C6BD" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#009E97" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
