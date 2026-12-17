import React from 'react';
import { COMPANY_CONFIG } from '../config/company';
import {
  SectionReveal,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
} from './motion/NexoMotionPrimitives';

const metrics = [
  {
    value: `${COMPANY_CONFIG.commitments.slaDays} días`,
    label: 'Entrega de terna validada',
    detail: 'Compromiso claro desde el briefing inicial.',
  },
  {
    value: '3–6 meses',
    label: 'Garantía contractual',
    detail: 'Reposición incluida según nivel de posición.',
  },
  {
    value: '+40%',
    label: 'Productividad en RR. HH.',
    detail: 'Con parsing de CV y pipeline colaborativo IA.',
  },
  {
    value: '13+ países',
    label: 'Cobertura España · LATAM',
    detail: 'Búsquedas locales, ejecutivas y remotas.',
  },
] as const;

export const MetricStatsSection: React.FC = () => (
  <section className="py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionReveal className="max-w-2xl">
        <p className="nexo-section-kicker">Precisión medible</p>
        <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#0B1F3A] dark:text-white sm:text-4xl">
          Claridad para decidir mejor.
        </h2>
      </SectionReveal>

      <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <StaggerCard key={metric.label}>
            <SpotlightCard className="h-full rounded-3xl border border-zinc-200/80 bg-[#F8FAFA] p-7 transition-colors hover:border-emerald-600/30 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] dark:hover:border-emerald-400/30 sm:p-8">
              <p className="relative z-10 font-heading text-3xl font-semibold tracking-tight text-[#0B1F3A] dark:text-white sm:text-4xl">
                {metric.value}
              </p>
              <p className="relative z-10 mt-3 text-sm font-semibold text-zinc-900 dark:text-[#F1F6FA]">
                {metric.label}
              </p>
              <p className="relative z-10 mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {metric.detail}
              </p>
            </SpotlightCard>
          </StaggerCard>
        ))}
      </StaggerGrid>
    </div>
  </section>
);
