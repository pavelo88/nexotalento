import React from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  PlayCircle,
  UserRound,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PageRoute } from '../types';
import { trackEvent } from '../lib/tracking';
import {
  MagneticButton,
  MetallicSweep,
  ParallaxMediaFrame,
  SectionReveal,
  TextReveal,
} from './motion/NexoMotionPrimitives';
import { HeroAmbientBackground } from './motion/HeroAmbientBackground';

interface HeroProps {
  onOpenAIAgent?: (type?: 'headhunter' | 'evaluator' | 'salary' | 'advisor') => void;
  onOpenCVAnalyzer?: () => void;
  onNavigate?: (path: PageRoute) => void;
}

const VALIDATED_SHORTLIST = [
  { id: 1, title: 'Candidato 1:', role: 'Dir. General (Validado)', initials: 'CG' },
  { id: 2, title: 'Candidato 2:', role: 'Dir. Financiera (Validado)', initials: 'DF' },
  { id: 3, title: 'Candidato 3:', role: 'Dir. Operaciones (Validado)', initials: 'DO' },
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const prefersReduced = useReducedMotion();

  const navigateTo = (path: PageRoute, eventName: string) => {
    trackEvent({ eventName, category: 'Funnel', label: path });
    onNavigate?.(path);
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#F7F5F0] to-[#F4F7F9] pb-16 pt-28 text-[#0B1F3A] transition-colors duration-200 dark:bg-gradient-to-b dark:from-[#08172B] dark:via-[#061224] dark:to-[#061224] dark:text-[#F1F6FA] sm:pb-24 sm:pt-32"
    >
      <HeroAmbientBackground variant="editorial" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          {/* Columna Izquierda: Editorial de Lujo */}
          <div className="max-w-xl">
            <SectionReveal delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#009E97]/25 bg-[#E7F4F2]/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A74] shadow-xs dark:border-[#14C6BD]/30 dark:bg-[#0B253A]/85 dark:text-[#7CE8E1]">
                <span className="h-2 w-2 rounded-full bg-[#009E97] dark:bg-[#14C6BD]" />
                <span>Executive Search · Atención Personalizada · España y LATAM</span>
              </div>
            </SectionReveal>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#0B1F3A] dark:text-[#F7F4EE] sm:text-5xl lg:text-[3.75rem]">
              <TextReveal variant="directional-word" delay={0}>
                Conectamos el liderazgo que transforma tu empresa.
              </TextReveal>
            </h1>

            <SectionReveal delay={0.06}>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#3B4C63] dark:text-[#B9CADB] sm:text-[1.05rem]">
                Executive Search de alta precisión. Un consultor senior especializado evalúa a cada candidato en persona y te entrega una terna de directivos validada en 18 días, con garantía de hasta 6 meses.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => navigateTo('/contacto', 'hero_seek_talent_click')}
                    className="group relative inline-flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#007A74] px-6 text-sm font-semibold text-white shadow-lg shadow-[#007A74]/20 transition-all hover:bg-[#006661] active:scale-95 dark:bg-[#14C6BD] dark:text-[#061224] dark:shadow-none dark:hover:bg-[#2AD4CB] sm:w-auto cursor-pointer"
                  >
                    <MetallicSweep />
                    <span className="relative z-10">Encontrar talento ejecutivo</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => navigateTo('/seleccion-de-personal', 'hero_methodology_click')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#0B1F3A]/15 bg-white/90 px-6 text-sm font-semibold text-[#0B1F3A] shadow-xs transition-all hover:border-[#0B1F3A]/30 hover:bg-white active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-[#F1F6FA] dark:hover:bg-white/10 cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4 text-[#007A74] dark:text-[#14C6BD]" />
                  <span>Conocer metodología</span>
                </button>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.14}>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#47586E] dark:text-[#9BB0C7]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#009E97] dark:text-[#14C6BD]" />
                  Terna validada en 18 días
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#009E97] dark:text-[#14C6BD]" />
                  Garantía de 3 a 6 meses
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#009E97] dark:text-[#14C6BD]" />
                  Evaluación presencial y rigurosa
                </span>
              </div>
            </SectionReveal>
          </div>

          {/* Columna Derecha: Fotografía Editorial + Tarjetas Flotantes Glass */}
          <SectionReveal delay={0.05} className="relative lg:pl-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#0B1F3A]/10 bg-[#0B1F3A] shadow-2xl shadow-[#0B1F3A]/15 dark:border-white/10 dark:shadow-black/60">
              <ParallaxMediaFrame className="h-[24rem] w-full sm:h-[29rem]">
                <img
                  src="/areas/executive-search.webp"
                  alt="Mesa directiva y consultor senior de Nexo Talento en evaluación presencial"
                  width={960}
                  height={720}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </ParallaxMediaFrame>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061224]/85 via-[#061224]/15 to-transparent"
                aria-hidden="true"
              />

              {/* Tarjeta superior izquierda: Consultor Senior Asignado */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-4 top-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-2.5 text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/90 dark:text-white"
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Consultor Senior Asignado</span>
                </div>
                <p className="mt-0.5 pl-4 text-[11px] font-medium text-[#47586E] dark:text-[#9BB0C7]">
                  Javier Menéndez · Socio Director
                </p>
              </motion.div>

              {/* Tarjeta superior derecha: Terna en 18 días 100% */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-4 top-4 hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-center text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/90 dark:text-white sm:block"
              >
                <p className="text-[11px] font-bold">Terna en 18 días</p>
                <div className="relative mx-auto mt-1.5 flex h-12 w-12 items-center justify-center">
                  <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeWidth="4" className="opacity-15" />
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#009E97"
                      strokeWidth="4"
                      strokeDasharray="119.4"
                      strokeDashoffset="0"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[11px] font-extrabold">100%</span>
                </div>
              </motion.div>

              {/* Tarjeta inferior derecha: 98% retención */}
              <div className="absolute bottom-24 right-4 hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-2.5 text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/90 dark:text-white sm:block">
                <p className="text-xs font-bold">98% de retención de talento</p>
                <p className="text-[11px] text-[#47586E] dark:text-[#9BB0C7]">Garantía extendida</p>
              </div>

              {/* Franja inferior: Portal público en vivo */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#0B1F3A]/85 px-4 py-3 text-white backdrop-blur-xl">
                <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-emerald-300">
                      Portal público de reclutamiento en vivo:
                    </p>
                    <p className="truncate font-heading text-sm font-bold text-white">
                      nexotalento.com/nombre_recluta
                    </p>
                  </div>
                  <a
                    href="/nombre_recluta"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-white hover:text-[#0B1F3A] active:scale-95"
                  >
                    Ver demo en vivo
                  </a>
                </div>
              </div>
            </div>

            {/* Tarjeta flotante Terna Validada sobresaliendo a la izquierda */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="mt-4 rounded-2xl border border-[#0B1F3A]/10 bg-white/95 p-4 text-[#0B1F3A] shadow-xl shadow-[#0B1F3A]/12 backdrop-blur-xl dark:border-white/15 dark:bg-[#0B1C34]/95 dark:text-white lg:absolute lg:-left-6 lg:top-1/2 lg:mt-0 lg:w-64 lg:-translate-y-1/2"
            >
              <p className="text-xs font-extrabold tracking-tight">Terna Validada</p>
              <div className="mt-2.5 space-y-2">
                {VALIDATED_SHORTLIST.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#0B1F3A]/8 bg-[#F7F9FB] px-2.5 py-2 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A]/10 text-[10px] font-bold text-[#0B1F3A] dark:bg-[#14C6BD]/20 dark:text-[#7CE8E1]">
                        <UserRound className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold leading-tight">{item.title}</p>
                        <p className="truncate text-[10px] text-[#47586E] dark:text-[#9BB0C7]">{item.role}</p>
                      </div>
                    </div>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  </div>
                ))}
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};
