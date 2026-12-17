import React from 'react';
import { PageRoute } from '../types';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import {
  MagneticButton,
  MetallicSweep,
  ParallaxMediaFrame,
  SectionReveal,
  SpotlightCard,
} from './motion/NexoMotionPrimitives';

interface JobhuntingTeaserSectionProps {
  onNavigate: (path: PageRoute) => void;
}

export const JobhuntingTeaserSection: React.FC<JobhuntingTeaserSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SpotlightCard className="rounded-[2rem] border border-zinc-200/80 bg-white p-7 shadow-[0_12px_40px_-24px_rgba(10,10,12,0.12)] dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] sm:p-12 lg:p-14">
            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-7">
                <p className="nexo-section-kicker">Para profesionales · Impulso laboral</p>

                <h2 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-[#0B1F3A] dark:text-white sm:text-4xl lg:text-5xl">
                  ¿Las entrevistas aún no se convierten en ofertas?
                </h2>

                <p className="max-w-xl text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
                  Acompañamiento directo con psicólogos de RR. HH. y headhunters senior para redefinir tu posicionamiento, perfil digital y estrategia de búsqueda en España y Latinoamérica.
                </p>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    { value: '2,5 meses', label: 'Tiempo medio' },
                    { value: '95%', label: 'Tasa de éxito' },
                    { value: '1:1', label: 'Plan a medida' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-zinc-200/80 bg-[#F8FAFA] p-3.5 dark:border-white/[0.06] dark:bg-[#061224]"
                    >
                      <p className="font-heading text-lg font-semibold text-[#0B1F3A] dark:text-white sm:text-xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={() => onNavigate('/jobhunting')}
                      className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-[#008C7E] px-6 text-sm font-semibold text-white transition-all hover:bg-[#007569] active:scale-95 dark:bg-white dark:text-[#0B1F3A] dark:hover:bg-zinc-200 cursor-pointer"
                    >
                      <MetallicSweep />
                      <span className="relative z-10">Conocer Impulso laboral</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => onNavigate('/crear-perfil')}
                    className="nexo-secondary-button inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold cursor-pointer"
                  >
                    <span>Crear mi perfil y PDF</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#F8FAFA] dark:border-[#94C5DC]/15 dark:bg-[#061224]">
                  <ParallaxMediaFrame className="h-72 w-full sm:h-80">
                    <img
                      src="/jobhunting-hero-desktop.jpg"
                      alt="Acompañamiento profesional Nexo Talento"
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </ParallaxMediaFrame>
                  <div className="border-t border-zinc-200/80 bg-white p-4 dark:border-[#94C5DC]/15 dark:bg-[#061224]">
                    <div className="flex items-start gap-2.5">
                      <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-[#008C7E] dark:text-emerald-400" />
                      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        <strong className="font-semibold text-[#0B1F3A] dark:text-white">
                          Garantía de reactivación:
                        </strong>{' '}
                        si el encaje no funciona tras incorporarte, te acompañamos a recolocarte.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
};
