import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PageRoute } from '../types';
import {
  MagneticButton,
  MetallicSweep,
  NEXO_EASE,
  SectionReveal,
  SpotlightCard,
  StaggerCard,
  StaggerGrid,
  TextReveal,
} from '../components/motion/NexoMotionPrimitives';

interface ProcesoPageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenAIAgent: (agentType?: 'headhunter' | 'evaluator' | 'salary' | 'advisor') => void;
}

const PROCESS_STEPS = [
  {
    phase: 'Fase 01',
    days: 'Días 1 al 3',
    title: 'Inmersión Estratégica & Definición del Perfil 360°',
    subtitle: 'Comprender los retos del negocio antes de buscar candidatos',
    icon: Compass,
    tag: 'Estrategia & Cultura',
    description:
      'Mantenemos una sesión ejecutiva de inmersión con el Comité de Dirección o Founder para analizar los objetivos de negocio, estilo de liderazgo requerido, estructura salarial y encaje cultural del puesto.',
    activities: [
      'Elaboración del Briefing de Posición y Job Spec ejecutivo.',
      'Definición de las competencias críticas (Hard & Soft Skills).',
      'Mapa de empresas competidoras y sectores target en España y LATAM.',
      'Fijación del calendario de hitos y compromiso de entrega.',
    ],
    deliverable: 'Dossier de Posición Aprobado y Mapa de Búsqueda.',
  },
  {
    phase: 'Fase 02',
    days: 'Días 4 al 8',
    title: 'Mapeo Exhaustivo, Caza Directa & Algoritmos de IA',
    subtitle: 'Acceso a profesionales sobresalientes en activo que no buscan en portales',
    icon: Search,
    tag: 'Headhunting Activo',
    description:
      'Nuestros consultores sénior activan la búsqueda directa y confidencial sobre directivos en activo, cruzando los perfiles con nuestros algoritmos de adecuación predictiva de Inteligencia Artificial.',
    activities: [
      'Mapeo de más de 40 candidatos potenciales en empresas target.',
      'Primer contacto directo de máxima confidencialidad.',
      'Cribado de motivaciones de cambio, disponibilidad y banda salarial.',
      'Filtro preliminar de adecuación técnica y de liderazgo.',
    ],
    deliverable: 'Longlist con 10–15 directivos cualificados y contactados.',
  },
  {
    phase: 'Fase 03',
    days: 'Días 9 al 14',
    title: 'Evaluación Psicométrica, Entrevistas STAR & Referencias',
    subtitle: 'Verificación empírica de logros, encaje de valores y referencias ciegas',
    icon: UserCheck,
    tag: 'Assessment Científico',
    description:
      'Entrevistas por competencias dirigidas por Socios Consultores, complementadas con batería de tests psicométricos de liderazgo y contraste minucioso de referencias con ex-superiores.',
    activities: [
      'Entrevistas estructuradas por incidentes críticos (STAR).',
      'Test psicométrico de adecuación al rol y estilo directivo.',
      'Comprobación confidencial de referencias con al menos 2 ex-líderes.',
      'Auditoría de reputación y trayectoria contrastada.',
    ],
    deliverable: 'Informes Ejecutivos Individuales con matriz de competencias.',
  },
  {
    phase: 'Fase 04',
    days: 'Días 15 al 18',
    title: 'Presentación de la Terna Final & Entrevistas con Dirección',
    subtitle: 'Entrega de los 3 mejores candidatos listos para incorporarse',
    icon: FileCheck,
    tag: 'Terna Finalista',
    description:
      'Presentación del informe comparativo de los 3 candidatos finalistas con fortalezas, áreas de desarrollo, motivaciones y encaje retributivo, acompañando al comité en cada entrevista.',
    activities: [
      'Reunión ejecutiva de presentación de la terna final.',
      'Apoyo metodológico en la estructura de preguntas para el cliente.',
      'Recogida y análisis del feedback de ambas partes.',
      'Asesoramiento en la toma de decisión final.',
    ],
    deliverable: 'Terna Directiva con Informes Psicométricos y Comparativa.',
  },
  {
    phase: 'Fase 05',
    days: 'Día 19+',
    title: 'Negociación de Oferta, Onboarding & Garantía 3 a 6 Meses',
    subtitle: 'Cierre exitoso y acompañamiento de aterrizaje del directivo',
    icon: ShieldCheck,
    tag: 'Garantía & Éxito',
    description:
      'Facilitamos el cierre salarial y contractual para asegurar la aceptación de la oferta, con seguimiento a los 30, 90 y 180 días respaldado por garantía contractual de reposición.',
    activities: [
      'Mediación en la negociación del paquete retributivo (fijo + variable).',
      'Plan de Onboarding y acompañamiento de aterrizaje.',
      'Revisiones periódicas de satisfacción con cliente y directivo.',
      'Activación de garantía inmediata sin coste ante cualquier contingencia.',
    ],
    deliverable: 'Contrato firmado, incorporación efectiva y póliza de garantía.',
  },
] as const;

export const ProcesoPage: React.FC<ProcesoPageProps> = ({ onNavigate, onOpenAIAgent }) => {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];
  const ActiveIcon = current.icon;

  return (
    <div className="min-h-screen bg-[#F4F7F9] text-[#0B1F3A] dark:bg-[#061224] dark:text-[#F1F6FA]">
      {/* BAND 1: EDITORIAL PHOTOGRAPHIC HERO + INTERACTIVE PHASE SELECTOR */}
      <section className="relative isolate overflow-hidden bg-[#071629] pb-14 pt-32 text-white sm:pb-16 sm:pt-36">
        <img
          src="/areas/outplacement.webp"
          alt="Consultores senior de Nexo Talento en proceso de selección directiva"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#061224]/90 via-[#061224]/55 to-[#061224]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#061224]/85 to-transparent"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionReveal delay={0}>
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#7CE8E1]">
                <span className="h-px w-8 bg-[#14C6BD]" />
                <span>Metodología Executive Search · Terna en 18 Días</span>
              </div>
            </SectionReveal>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              <TextReveal variant="directional-word" delay={0}>
                El Proceso de Selección Directiva Paso a Paso
              </TextReveal>
            </h1>

            <SectionReveal delay={0.08}>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
                Una metodología probada en más de 240 procesos directivos que combina evaluación presencial por competencias, confidencialidad absoluta y acompañamiento personal.
              </p>
            </SectionReveal>
          </div>

          {/* Interactive 5-Step Bar */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.phase}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-200 active:scale-95 cursor-pointer ${
                    isSelected
                      ? 'border-[#14C6BD] bg-white text-[#0B1F3A] shadow-xl'
                      : 'border-white/20 bg-[#061224]/55 text-white hover:border-[#14C6BD]/60 hover:bg-[#061224]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={isSelected ? 'text-[#007A74]' : 'text-[#7CE8E1]'}>
                      {step.phase}
                    </span>
                    <span className={isSelected ? 'text-[#425466]' : 'text-white/70'}>
                      {step.days}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm font-bold leading-snug">
                    {step.tag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 2: INVERSE PEARL WHITE STAGE FOR ACTIVE PHASE DETAIL */}
      <section className="bg-[#F4F7F9] py-16 text-[#0B1F3A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.phase}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: NEXO_EASE }}
              className="rounded-[2rem] border border-[#0B1F3A]/10 bg-white p-6 shadow-xl shadow-[#0B1F3A]/8 sm:p-10"
            >
              {/* Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#0B1F3A]/10 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#14C6BD]">
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="uppercase tracking-wider text-[#009E97]">
                        {current.phase} ({current.days})
                      </span>
                      <span className="rounded-full bg-[#EAF1F4] px-2.5 py-0.5 text-[11px] text-[#0B1F3A]">
                        {current.tag}
                      </span>
                    </div>
                    <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                      {current.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#425466]">{current.subtitle}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAIAgent('advisor')}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#0B1F3A]/15 bg-[#F4F7F9] px-4 py-2 text-xs font-bold text-[#0B1F3A] transition-colors hover:border-[#009E97] hover:text-[#009E97] active:scale-95 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#009E97]" />
                  <span>Consultar con un Socio</span>
                </button>
              </div>

              {/* Body Grid: Light Activities + Inverse Deep Navy Deliverable Panel */}
              <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#009E97]">
                      ¿Qué hacemos en esta fase?
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#425466] sm:text-base">
                      {current.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                      Actividades clave ejecutadas
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {current.activities.map((act) => (
                        <div
                          key={act}
                          className="flex items-start gap-2.5 rounded-2xl border border-[#0B1F3A]/8 bg-[#F4F7F9] p-4 text-xs leading-relaxed text-[#0B1F3A] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009E97]" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inverse Deep Navy Deliverable Panel */}
                <SpotlightCard className="rounded-3xl bg-[#0B1F3A] p-7 text-white shadow-xl">
                  <div className="relative z-10 space-y-5">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14C6BD]">
                      <FileCheck className="h-4 w-4" />
                      Entregable concreto
                    </div>
                    <p className="font-heading text-xl font-bold leading-snug text-white">
                      {current.deliverable}
                    </p>

                    <div className="space-y-2.5 border-t border-white/12 pt-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[#9BB0C7]">Interlocutor:</span>
                        <span className="font-bold text-white">Socio Consultor Sénior</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#9BB0C7]">Garantía:</span>
                        <span className="font-bold text-[#14C6BD]">Contractual (3 a 6 Meses)</span>
                      </div>
                    </div>

                    <MagneticButton className="w-full">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contacto')}
                        className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#14C6BD] px-5 text-sm font-bold text-[#061224] transition-all hover:bg-[#2DD4CB] active:scale-95 cursor-pointer"
                      >
                        <MetallicSweep />
                        <span className="relative z-10">Iniciar Búsqueda en 18 Días</span>
                        <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </MagneticButton>
                  </div>
                </SpotlightCard>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* BAND 3: DEEP MIDNIGHT NAVY TIMELINE OVERVIEW */}
      <section className="bg-[#0B1F3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#14C6BD]">
              Visión integral
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
              Cronograma Completo del Proceso
            </h2>
          </SectionReveal>

          <StaggerGrid className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, idx) => (
              <StaggerCard key={step.phase}>
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="block h-full w-full text-left cursor-pointer"
                >
                  <SpotlightCard
                    className={`h-full rounded-2xl border p-5 transition-all hover:-translate-y-1 ${
                      activeStep === idx
                        ? 'border-[#14C6BD] bg-white text-[#0B1F3A] shadow-xl'
                        : 'border-white/12 bg-white/[0.05] text-white hover:border-[#14C6BD]/50'
                    }`}
                  >
                    <p
                      className={`relative z-10 text-xs font-bold ${
                        activeStep === idx ? 'text-[#009E97]' : 'text-[#14C6BD]'
                      }`}
                    >
                      {step.phase} · {step.days}
                    </p>
                    <h3 className="relative z-10 mt-2 font-heading text-sm font-bold leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`relative z-10 mt-2 line-clamp-3 text-xs leading-relaxed ${
                        activeStep === idx ? 'text-[#425466]' : 'text-[#B8CCE0]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </SpotlightCard>
                </button>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
};
