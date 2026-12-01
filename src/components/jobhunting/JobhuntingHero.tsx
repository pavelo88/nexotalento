import React from 'react';
import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';

/**
 * Teaser de Impulso Laboral: presenta la propuesta sin competir visualmente
 * con el hero principal de la portada.
 */
export const JobhuntingHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-cyan-400/10 pb-10 pt-28 text-white sm:pb-14 sm:pt-32">
      <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900/95 via-[#102c43] to-[#0b1728] shadow-2xl shadow-cyan-950/20">
          <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:p-10">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                Impulso laboral · para profesionales
              </div>

              <h1 className="max-w-xl font-heading text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Tu próximo movimiento profesional,
                <span className="block bg-gradient-to-r from-cyan-200 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  con método.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Una mirada sénior para ordenar tu posicionamiento, fortalecer tu candidatura y acercarte a oportunidades que todavía no aparecen en los portales.
              </p>

              <div className="mt-5 grid gap-2 text-xs text-slate-200 sm:grid-cols-2">
                {[
                  'Diagnóstico profesional claro',
                  'Estrategia para entrevistas',
                  'CV y relato de valor',
                  'Acceso a mercado oculto'
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="#formulario-postulacion"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-cyan-400 px-5 text-xs font-black text-slate-950 shadow-lg shadow-cyan-900/30 transition hover:brightness-105 active:scale-[0.98]"
                >
                  Ver cómo podemos ayudarte
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#formulario-postulacion"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-xs font-bold text-white transition hover:bg-white/10 active:scale-[0.98]"
                >
                  Solicitar diagnóstico
                </a>
              </div>
            </div>

            <div className="relative min-h-[210px] overflow-hidden rounded-2xl border border-white/15 bg-slate-950/40 sm:min-h-[250px] lg:min-h-[280px]">
              <img
                src="/areas/outplacement.webp"
                alt="Conversación profesional de orientación de carrera"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-slate-950/70 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-black text-cyan-200">
                  <Compass className="h-4 w-4 text-cyan-300" />
                  Una dirección profesional más clara
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  El programa comienza entendiendo tu punto de partida y termina con un plan accionable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
