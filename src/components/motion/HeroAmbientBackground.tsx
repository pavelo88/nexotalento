import React from 'react';

interface HeroAmbientBackgroundProps {
  variant?: 'editorial' | 'navy';
}

/**
 * Fondo arquitectónico ultra-ligero (Cero blur CSS animado / cero loops JS).
 * Usa radial-gradient nativos acelerados por compositor para mantener TBT ~0ms y 60fps en móvil.
 */
export const HeroAmbientBackground: React.FC<HeroAmbientBackgroundProps> = ({
  variant = 'editorial',
}) => {
  if (variant === 'navy') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_60%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(42%_48%_at_86%_8%,rgba(0,158,151,0.22)_0%,transparent_70%),radial-gradient(38%_44%_at_26%_96%,rgba(56,189,248,0.16)_0%,transparent_70%)]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 460 C 260 320, 560 520, 920 340 C 1180 210, 1340 260, 1520 180"
            stroke="url(#nexoNavyWave)"
            strokeWidth="1.5"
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
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,31,58,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,31,58,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(46%_52%_at_88%_12%,rgba(0,158,151,0.14)_0%,transparent_72%),radial-gradient(40%_48%_at_10%_92%,rgba(253,230,138,0.22)_0%,transparent_72%)] dark:bg-[radial-gradient(46%_52%_at_88%_12%,rgba(20,198,189,0.16)_0%,transparent_72%),radial-gradient(40%_48%_at_10%_92%,rgba(14,165,233,0.12)_0%,transparent_72%)]" />
    </div>
  );
};
