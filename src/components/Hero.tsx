import React from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  PlayCircle,
  UserRound,
} from 'lucide-react';
import { PageRoute } from '../types';
import { trackEvent } from '../lib/tracking';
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
  const navigateTo = (path: PageRoute, eventName: string) => {
    trackEvent({ eventName, category: 'Funnel', label: path });
    onNavigate?.(path);
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#061224] via-[#091B33] to-[#061224] pb-12 pt-24 text-white sm:pb-14 sm:pt-28"
    >
      <HeroAmbientBackground variant="navy" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Columna Izquierda: Byte-0 inmediato (sin opacity:0 ni animación bloqueante de LCP) */}
          <div className="min-w-0 max-w-xl">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#14C6BD]/30 bg-[#0B253A]/85 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#7CE8E1] sm:text-[11px] sm:tracking-[0.12em]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#14C6BD]" />
              <span>Executive Search · Atención Personalizada · España y LATAM</span>
            </div>

            <h1 className="mt-4 break-words font-serif text-[2.15rem] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.25rem]">
              Conectamos el liderazgo que transforma{' '}
              <span className="text-[#7CE8E1]">tu empresa.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-[#B9CADB] sm:text-base">
              Un consultor senior evalúa a cada candidato en persona y te entrega una terna directiva validada en 18 días, con garantía de hasta 6 meses.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => navigateTo('/contacto', 'hero_seek_talent_click')}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5EEAD4] via-[#38BDF8] to-[#818CF8] px-6 text-sm font-bold text-[#061224] shadow-lg shadow-cyan-400/25 transition-all hover:brightness-110 active:scale-95 sm:w-auto cursor-pointer"
              >
                <span>Encontrar talento ejecutivo</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo('/seleccion-de-personal', 'hero_methodology_click')}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-5 text-sm font-semibold text-white transition-all hover:bg-white/15 active:scale-95 cursor-pointer"
              >
                <PlayCircle className="h-4 w-4 text-[#7CE8E1]" />
                <span>Conocer metodología</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#9BB0C7]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#14C6BD]" />
                Terna validada en 18 días
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#14C6BD]" />
                Garantía de 3 a 6 meses
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#14C6BD]" />
                Evaluación presencial
              </span>
            </div>
          </div>

          {/* Columna Derecha: LCP instantáneo sin JS floating loops */}
          <div className="relative min-w-0 lg:pl-6">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0B1F3A] shadow-2xl shadow-black/50 lg:max-w-none">
              <div className="h-[19rem] w-full sm:h-[22rem]">
                <img
                  src="/areas/executive-search.webp"
                  alt="Mesa directiva y consultor senior de Nexo Talento en evaluación presencial"
                  width={960}
                  height={720}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061224]/85 via-[#061224]/15 to-transparent"
                aria-hidden="true"
              />

              {/* Tarjeta superior izquierda */}
              <div className="absolute left-4 top-4 rounded-2xl border border-white/70 bg-white/92 px-4 py-2.5 text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/92 dark:text-white">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Consultor Senior Asignado</span>
                </div>
                <p className="mt-0.5 pl-4 text-[11px] font-medium text-[#47586E] dark:text-[#9BB0C7]">
                  Javier Menéndez · Socio Director
                </p>
              </div>

              {/* Tarjeta superior derecha */}
              <div className="absolute right-4 top-4 hidden rounded-2xl border border-white/70 bg-white/92 px-4 py-3 text-center text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/92 dark:text-white sm:block">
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
              </div>

              {/* Tarjeta inferior derecha */}
              <div className="absolute bottom-4 right-4 hidden rounded-2xl border border-white/70 bg-white/92 px-4 py-2.5 text-[#0B1F3A] shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#0B1C34]/92 dark:text-white sm:block">
                <p className="text-xs font-bold">98% de retención de talento</p>
                <p className="text-[11px] text-[#47586E] dark:text-[#9BB0C7]">Garantía extendida</p>
              </div>
            </div>

            {/* Tarjeta Terna Validada */}
            <div className="mt-4 rounded-2xl border border-[#0B1F3A]/10 bg-white/95 p-4 text-[#0B1F3A] shadow-xl shadow-[#0B1F3A]/12 backdrop-blur-xl dark:border-white/15 dark:bg-[#0B1C34]/95 dark:text-white lg:absolute lg:-left-6 lg:top-1/2 lg:mt-0 lg:w-64 lg:-translate-y-1/2">
              <p className="text-xs font-extrabold tracking-tight">Terna Validada</p>
              <div className="mt-2.5 space-y-2">
                {VALIDATED_SHORTLIST.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#0B1F3A]/8 bg-[#F7F9FB] px-2.5 py-2 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
