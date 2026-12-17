import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileSearch,
  GraduationCap,
  MapPin,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import type { PublicProfile } from '../../features/profiles/publicProfile';
import type { JobPosition } from '../../types';
import { COMPANY_CONFIG } from '../../config/company';
import { Logo } from '../Logo';
import { RecruiterVacanciesGrid } from './RecruiterVacanciesGrid';

interface RecruiterPortalViewProps {
  profile: PublicProfile;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onApplyJob: (job: JobPosition) => void;
  onOpenCVAnalyzer: () => void;
}

type PortalTab = 'vacantes' | 'perfil' | 'proceso';

export const RecruiterPortalView: React.FC<RecruiterPortalViewProps> = ({
  profile,
  theme,
  onToggleTheme,
  onApplyJob,
  onOpenCVAnalyzer,
}) => {
  const dark = theme === 'dark';
  const hasVacancies = Boolean(profile.managedVacancies?.length);
  const [activeTab, setActiveTab] = useState<PortalTab>(hasVacancies ? 'vacantes' : 'perfil');
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://www.nexotalento.com/${profile.slug}`;
  const whatsappHref = `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hola ${profile.name}, vi tu portal de reclutamiento en nexotalento.com/${profile.slug} y me gustaría conversar sobre una oportunidad.`,
  )}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F9] text-[#0B1F3A] transition-colors duration-200 dark:bg-[#061224] dark:text-[#F1F6FA]">
      {/* Apple Light / Linear Dark Top Bar */}
      <nav
        aria-label="Navegación del portal del reclutador"
        className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl dark:border-[#94C5DC]/15 dark:bg-[#061224]/85"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="/"
            className="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-500 transition-colors hover:text-[#0B1F3A] dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <Logo size="sm" showText={true} showSubtitle={false} forceDark={dark} />
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-[#EAF1F4] px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-200/70 active:scale-95 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] dark:text-zinc-200 dark:hover:bg-[#102542] sm:inline-flex cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Enlace copiado' : `nexotalento.com/${profile.slug}`}</span>
            </button>

            <a
              href="/crear-perfil"
              className="nexo-primary-button inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
            >
              <span>Crear mi enlace</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Cambiar tema de color"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-all hover:bg-zinc-100 active:scale-95 dark:border-white/[0.1] dark:bg-[#0B1C34] dark:text-zinc-200 dark:hover:bg-[#102542] cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Editorial Profile Header */}
      <header className="border-b border-zinc-200/80 bg-[#EAF1F4]/70 pb-12 pt-12 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34]/70 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {profile.isShowcaseDemo && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-600 dark:border-[#94C5DC]/15 dark:bg-[#061224] dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Ejemplo oficial de portal público:{' '}
              <strong className="font-semibold text-[#0B1F3A] dark:text-white">
                nexotalento.com/{profile.slug}
              </strong>
            </p>
          )}

          <div className="grid items-center gap-8 md:grid-cols-[136px_1fr_auto]">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={`Foto de ${profile.name}`}
                width={136}
                height={136}
                className="h-32 w-32 rounded-3xl border border-zinc-200 object-cover shadow-sm dark:border-white/10"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-3xl border border-zinc-200 bg-white font-heading text-4xl font-semibold text-zinc-900 shadow-xs dark:border-white/10 dark:bg-[#061224] dark:text-white">
                {profile.name
                  .split(' ')
                  .slice(0, 2)
                  .map((part) => part.charAt(0))
                  .join('')}
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {profile.isRecruiterPortal ? 'Reclutador Verificado' : 'Perfil Profesional'}
                </span>
                {profile.availabilityBadge && (
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    · {profile.availabilityBadge}
                  </span>
                )}
              </div>

              <h1 className="mt-2.5 font-heading text-3xl font-semibold tracking-tight text-[#0B1F3A] dark:text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-2 text-base font-medium text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {profile.headline || 'Profesional en Nexo Talento'}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {profile.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Procesos con ATS &amp; Evaluación IA
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="nexo-primary-button inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Hablar con {profile.name.split(' ')[0]}</span>
              </a>
              <button
                type="button"
                onClick={onOpenCVAnalyzer}
                className="nexo-secondary-button inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold cursor-pointer"
              >
                <FileSearch className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Analizar mi CV con IA</span>
              </button>
            </div>
          </div>

          {profile.metrics?.length ? (
            <div className="mt-8 grid grid-cols-2 divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/80 bg-white dark:divide-white/[0.08] dark:border-[#94C5DC]/15 dark:bg-[#061224] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {profile.metrics.map((metric) => (
                <div key={metric.label} className="px-5 py-4">
                  <p className="font-heading text-2xl font-semibold text-[#0B1F3A] dark:text-white">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{metric.label}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      {/* Tabs */}
      {hasVacancies && (
        <div className="border-b border-zinc-200/80 bg-white dark:border-[#94C5DC]/15 dark:bg-[#061224]">
          <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2.5 sm:px-6">
            {[
              { id: 'vacantes' as const, label: `Vacantes activas (${profile.managedVacancies?.length || 0})` },
              { id: 'perfil' as const, label: 'Trayectoria y especialidades' },
              ...(profile.selectionMethodology?.length ? [{ id: 'proceso' as const, label: 'Cómo evalúo con IA' }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-[#0B1F3A]'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        {hasVacancies && activeTab === 'vacantes' && (
          <RecruiterVacanciesGrid
            recruiterName={profile.name}
            vacancies={profile.managedVacancies || []}
            dark={dark}
            onApplyJob={onApplyJob}
          />
        )}

        {(!hasVacancies || activeTab === 'perfil') && (
          <div className="space-y-10">
            {profile.summary && (
              <section>
                <p className="nexo-section-kicker">Resumen ejecutivo</p>
                <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
                  {profile.summary}
                </p>
              </section>
            )}

            {profile.specialties?.length ? (
              <section>
                <p className="nexo-section-kicker">Especialidades</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.specialties.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-zinc-200 bg-[#EAF1F4] px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] dark:text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}

            {profile.experience?.length ? (
              <section>
                <p className="nexo-section-kicker">Experiencia</p>
                <div className="mt-4 space-y-3">
                  {profile.experience.map((item, index) => (
                    <article
                      key={`${item.role}-${index}`}
                      className="rounded-2xl border border-zinc-200/80 bg-white p-5 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34]"
                    >
                      <h3 className="flex items-center gap-2 font-heading text-base font-semibold">
                        <BriefcaseBusiness className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        {item.role}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {[item.company, item.period].filter(Boolean).join(' · ')}
                      </p>
                      {item.description && (
                        <p className="mt-2.5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {profile.education?.length ? (
              <section>
                <p className="nexo-section-kicker">Formación</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {profile.education.map((item, index) => (
                    <article
                      key={`${item.title}-${index}`}
                      className="rounded-2xl border border-zinc-200/80 bg-white p-5 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34]"
                    >
                      <h3 className="flex items-center gap-2 font-heading text-base font-semibold">
                        <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {[item.institution, item.period, item.details].filter(Boolean).join(' · ')}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        )}

        {activeTab === 'proceso' && profile.selectionMethodology?.length ? (
          <section aria-label="Metodología de selección asistida por IA" className="space-y-6">
            <div>
              <p className="nexo-section-kicker">Transparencia con IA</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
                Cómo funciona cada proceso en este portal
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {profile.selectionMethodology.map((phase) => (
                <article
                  key={phase.step}
                  className="rounded-2xl border border-zinc-200/80 bg-[#EAF1F4]/70 p-6 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34]"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {phase.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {phase.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-zinc-200/80 bg-[#EAF1F4] p-7 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="nexo-section-kicker">Tu propio enlace</p>
            <h2 className="mt-1.5 font-heading text-xl font-semibold sm:text-2xl">
              Activa tu portal en nexotalento.com/tu_nombre
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Sube tu foto y PDF o centraliza tus vacantes con evaluación asistida por IA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/crear-perfil"
              className="nexo-primary-button inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold"
            >
              <Calendar className="h-4 w-4" />
              <span>Crear mi enlace</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-zinc-200/80 px-4 py-8 text-xs text-zinc-500 dark:border-[#94C5DC]/15 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row">
          <span>Nexo Talento · nexotalento.com/{profile.slug}</span>
        </div>
      </footer>
    </div>
  );
};
