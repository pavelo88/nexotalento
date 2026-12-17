'use client';

import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Cpu,
  Download,
  FileCheck,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  UserRound,
} from 'lucide-react';
import type { PortfolioThemeBg, PublicProfile } from '../../features/profiles/publicProfile';
import { downloadProfilePdf } from '../../utils/profilePdfGenerator';

type PortfolioTab = 'perfil' | 'trayectoria' | 'habilidades' | 'referencias';

interface ExecutivePortfolioViewProps {
  profile: PublicProfile;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface ParsedExperience {
  company: string;
  period: string;
  role: string;
  intro: string;
  bullets: string[];
}

interface ParsedReference {
  name: string;
  role: string;
  organization: string;
  badge: string;
  relationship: string;
  accent: 'sky' | 'emerald';
}

function parseExperiencesFromProfile(profile: PublicProfile): ParsedExperience[] {
  const rawList = profile.experience ?? [];
  const results: ParsedExperience[] = [];

  for (const item of rawList) {
    const rawText = (item.description || '').replace(/^.*?\bEXPERIENCIA RELEVANTE\b\s*/iu, '').trim();
    const expRegex = /([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ\s.,&/-]{3,75})\|\s*(\d{4}(?:\s*[–-]\s*(?:\d{4}|Actualidad|Presente))?)\s*/gu;
    const matches = [...rawText.matchAll(expRegex)];

    if (matches.length > 0) {
      matches.forEach((m, idx) => {
        const start = (m.index ?? 0) + m[0].length;
        const end = idx + 1 < matches.length ? (matches[idx + 1].index ?? rawText.length) : rawText.length;
        const body = rawText.slice(start, end).trim();
        const sentences = body.split(/(?<=\.)\s+/u).map((s) => s.trim()).filter(Boolean);
        const roleLine = sentences[0]?.replace(/\.$/, '') || item.role || 'Experiencia profesional';
        const intro = sentences[1] || '';
        const bullets = sentences.slice(2);
        results.push({
          company: m[1].trim(),
          period: m[2].trim(),
          role: roleLine,
          intro,
          bullets,
        });
      });
    } else if (rawText || item.role) {
      const sentences = rawText.split(/(?<=\.)\s+/u).map((s) => s.trim()).filter(Boolean);
      results.push({
        company: item.company || 'Trayectoria Profesional',
        period: item.period || 'Experiencia verificada',
        role: item.role || 'Especialista',
        intro: sentences[0] || '',
        bullets: sentences.slice(1),
      });
    }
  }
  return results;
}

function parseReferencesAndEducation(profile: PublicProfile): {
  educationItems: string[];
  references: ParsedReference[];
} {
  const educationItems: string[] = [];
  const references: ParsedReference[] = [];

  if (profile.references && profile.references.length > 0) {
    profile.references.forEach((ref, idx) => {
      const org = ref.organization || 'Referencia Profesional Verificada';
      const isJudicial = /judicatura/i.test(org);
      const isRegistro = /registro civil/i.test(org);
      const badge = isJudicial ? 'Sector Judicial' : isRegistro ? 'Registro Civil' : 'Aval Verificado';
      references.push({
        name: ref.name,
        role: ref.role || 'Referencia directa',
        organization: org,
        badge,
        relationship:
          ref.contact ||
          `Supervisión y coordinación profesional directa en ${org}, respaldando la confiabilidad y disciplina operativa del perfil.`,
        accent: idx % 2 === 0 ? 'sky' : 'emerald',
      });
    });
  }

  for (const edu of profile.education ?? []) {
    const combined = [edu.title, edu.details].filter(Boolean).join('\n');
    const [eduPart, refPart] = combined.split(/\bREFERENCIAS\b/iu);
    if (eduPart) {
      eduPart
        .split(/[•\n]/u)
        .map((s) => s.replace(/^[\s•·\-–—]+/u, '').trim())
        .filter((s) => s && !/^Formación y habilidades$/iu.test(s))
        .forEach((s) => educationItems.push(s));
    }
    if (refPart && references.length === 0) {
      refPart
        .split(/[•\n]/u)
        .map((s) => s.replace(/^[\s•·\-–—]+/u, '').trim())
        .filter(Boolean)
        .forEach((chunk, idx) => {
          const [mainChunk, explicitScope] = chunk.split(/\s*(?:\||Alcance de Gestión:)\s*/iu);
          const [namePart, rest] = mainChunk.split(/[—–]/u);
          const restParts = (rest || '').split(',').map((p) => p.trim()).filter(Boolean);
          const org = restParts.slice(1).join(', ') || 'Referencia Profesional Verificada';
          const badge = /judicatura/i.test(org)
            ? 'Sector Judicial'
            : /registro civil/i.test(org)
              ? 'Registro Civil'
              : 'Aval Verificado';
          references.push({
            name: (namePart || '').trim(),
            role: restParts[0] || 'Referencia directa',
            organization: org,
            badge,
            relationship:
              explicitScope?.trim() ||
              `Supervisión y coordinación profesional directa en ${org}, respaldando la confiabilidad, trazabilidad y disciplina operativa del perfil.`,
            accent: idx % 2 === 0 ? 'sky' : 'emerald',
          });
        });
    }
  }

  return { educationItems, references };
}

const THEME_BG_IMAGES: Record<Exclude<PortfolioThemeBg, 'nexo'>, string> = {
  urban: '/areas/executive-search.webp',
  corporate: '/areas/headhunting.webp',
  editorial: '/areas/outplacement.webp',
};

export const ExecutivePortfolioView: React.FC<ExecutivePortfolioViewProps> = ({
  profile,
  theme,
  onToggleTheme,
}) => {
  const dark = theme === 'dark';
  const [activeTab, setActiveTab] = useState<PortfolioTab>('perfil');
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  const themeBg: PortfolioThemeBg = profile.themeBg || 'nexo';
  const customBgUrl = profile.customBgUrl?.trim() || '';
  const livePhone = profile.phone || '';
  const liveLocation = profile.location || '';
  const liveEmail = profile.contactEmail || '';
  const liveLinkedin = profile.links?.[0]?.url || '';

  const specialties = profile.specialties ?? [];
  const parsedExperiences = useMemo(() => parseExperiencesFromProfile(profile), [profile]);
  const { educationItems, references } = useMemo(() => parseReferencesAndEducation(profile), [profile]);

  const handleTabChange = (tab: PortfolioTab) => {
    setActiveTab(tab);
    if (mainRef.current) mainRef.current.scrollTo({ top: 0 });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  };

  const handleDownloadPdf = async () => {
    if (downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      await downloadProfilePdf({
        name: profile.name,
        headline: profile.headline,
        summary: profile.summary,
        skills: specialties.join(' • '),
        experience: (profile.experience ?? [])
          .map((e) => [e.role, e.company, e.period, e.description].filter(Boolean).join(' | '))
          .join('\n'),
        education: (profile.education ?? [])
          .map((e) => [e.title, e.institution, e.details].filter(Boolean).join(' · '))
          .join('\n'),
        photoDataUrl: profile.photoUrl || undefined,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : `https://www.nexotalento.com/${profile.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const navItems: Array<{ id: PortfolioTab; label: string; badge?: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'perfil', label: 'Perfil', icon: UserRound },
    { id: 'trayectoria', label: 'Trayectoria', badge: parsedExperiences.length ? `${parsedExperiences.length} roles` : 'Carrera', icon: Briefcase },
    { id: 'habilidades', label: 'Habilidades', badge: specialties.length ? `${specialties.length}` : 'Perfil', icon: Cpu },
    { id: 'referencias', label: 'Referencias', badge: references.length ? 'Avales' : 'Formación', icon: UserCheck },
  ];

  const displayName = useMemo(() => {
    const n = (profile.name || 'Perfil Profesional').trim();
    if (n === n.toUpperCase()) {
      return n.toLowerCase().replace(/(^|\s)\S/gu, (c) => c.toUpperCase());
    }
    return n;
  }, [profile.name]);

  const nameParts = useMemo(() => displayName.split(/\s+/).filter(Boolean), [displayName]);
  const hasFourPartName = nameParts.length === 4;

  const cleanPhoneDigits = livePhone.replace(/[^\d+]/g, '');
  const waDigits = livePhone.replace(/\D/g, '');
  const mailHref = liveEmail ? `mailto:${liveEmail}` : undefined;
  const telHref = cleanPhoneDigits ? `tel:${cleanPhoneDigits}` : undefined;
  const waHref = waDigits ? `https://wa.me/${waDigits}` : undefined;

  const bgImageSrc = customBgUrl || (themeBg !== 'nexo' ? THEME_BG_IMAGES[themeBg] : '');

  const sidebarGlass = dark
    ? 'bg-slate-900/40 border-white/20 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]'
    : 'bg-[#f8fafc]/92 border-slate-900/10 text-slate-900 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)]';
  const mainGlass = dark
    ? 'bg-slate-900/20 border-white/20 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]'
    : 'bg-[#f8fafc]/92 border-slate-900/10 text-slate-900 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)]';
  const bodyText = dark ? 'text-slate-300' : 'text-slate-800';
  const mutedText = dark ? 'text-slate-400' : 'text-slate-600';
  const roleColor = dark ? 'text-sky-400' : 'text-sky-700';

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden lg:h-screen lg:overflow-hidden flex flex-col ${
        dark ? 'portfolio-theme-dark' : 'portfolio-theme-light'
      }`}
    >
      {/* Fondo elegible: customBgUrl, preset fotográfico con filtro .bg-buildings o gradiente Nexo */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {bgImageSrc ? (
          <>
            <div className="bg-buildings">
              <img src={bgImageSrc} alt="" className="h-full w-full object-cover object-center" />
            </div>
            <div className="bg-buildings-overlay" />
          </>
        ) : (
          <div
            className={`relative h-full w-full ${
              dark
                ? 'bg-gradient-to-br from-[#030712] via-[#0f172a] to-[#042A2F]'
                : 'bg-gradient-to-br from-[#0B223C] via-[#0E3652] to-[#0284c7]'
            }`}
          >
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden select-none">
              <span className="font-heading text-[14vw] font-black uppercase tracking-[0.22em] text-white/[0.045] whitespace-nowrap">
                NEXO TALENTO
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Top Header */}
      <header
        className={`lg:hidden sticky top-0 z-40 flex h-14 items-center justify-between border-b px-4 backdrop-blur-[18px] shadow-xl ${
          dark
            ? 'border-white/10 bg-[#030712]/55 text-white'
            : 'border-slate-200/60 bg-white/75 text-slate-900'
        }`}
      >
        <button
          type="button"
          onClick={() => handleTabChange('perfil')}
          className="flex min-w-0 items-center gap-2 text-left focus:outline-none"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold leading-none">{displayName}</p>
            <p className={`mt-0.5 truncate text-[10px] font-bold tracking-tight ${roleColor}`}>
              {profile.headline || 'Perfil Profesional'}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            className={`flex h-9 items-center gap-1 rounded-xl border px-2.5 text-[10px] font-extrabold transition-all active:scale-95 ${
              dark
                ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                : 'border-slate-300 bg-black/5 text-slate-800 hover:bg-black/10'
            }`}
          >
            <Download className="h-3.5 w-3.5 text-sky-400" />
            PDF
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Cambiar tema"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all active:scale-95 ${
              dark
                ? 'border-white/15 bg-white/5 text-amber-300'
                : 'border-slate-300 bg-black/5 text-sky-700'
            }`}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Executive Shell (1:1 Mi Portafolio: 280px Sidebar + Glass Main Panel) */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden px-4 pb-24 pt-5 lg:px-10 lg:pb-5 lg:pt-5">
        <div className="mx-auto grid h-full w-full max-w-[1400px] flex-1 grid-cols-1 gap-5 lg:min-h-0 lg:grid-cols-[280px_1fr] lg:gap-6">
          {/* Desktop Executive Sidebar */}
          <aside
            className={`relative hidden h-full max-h-full flex-col overflow-hidden rounded-3xl border backdrop-blur-xl lg:flex ${sidebarGlass}`}
          >
            <div className="flex h-full flex-col justify-between overflow-y-auto p-5 lg:p-6">
              <div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label="Cambiar tema"
                    className={`rounded-xl border p-2 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                      dark
                        ? 'border-white/10 bg-white/5 text-amber-300 hover:bg-white/10'
                        : 'border-slate-900/10 bg-white/80 text-sky-700 hover:bg-white'
                    }`}
                  >
                    {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>

                  <a
                    href="/"
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                      dark
                        ? 'border-sky-400/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                        : 'border-sky-600/25 bg-sky-500/10 text-sky-700 hover:bg-sky-500/20'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Nexo
                  </a>
                </div>

                {/* Avatar + Nombre */}
                <div
                  className={`mb-5 mt-3 flex flex-col items-center border-b pb-5 text-center ${
                    dark ? 'border-white/10' : 'border-slate-900/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    title="Haz clic para descargar CV en PDF"
                    className="group relative mb-3 h-24 w-24 cursor-pointer overflow-hidden rounded-full border-4 border-sky-400/60 shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-transform hover:scale-105"
                  >
                    {profile.photoUrl ? (
                      <img
                        src={profile.photoUrl}
                        alt={displayName}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-sky-500/15 text-sky-400">
                        <UserRound className="h-10 w-10" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
                  </button>

                  <h1 className="portfolio-heading-main mb-1 text-xl font-black tracking-tight lg:text-2xl">
                    {hasFourPartName ? (
                      <>
                        <span>{`${nameParts[0]} ${nameParts[1]}`}</span>
                        <br />
                        <span>{`${nameParts[2]} ${nameParts[3]}`}</span>
                      </>
                    ) : (
                      displayName
                    )}
                  </h1>

                  {profile.headline && (
                    <p className={`text-[10px] font-bold uppercase tracking-[0.15em] ${roleColor}`}>
                      {profile.headline}
                    </p>
                  )}
                </div>

                {/* 4 Pestañas exactas */}
                <nav className="flex flex-col gap-2" aria-label="Navegación principal de escritorio">
                  {navItems.map(({ id, icon: Icon, label, badge }) => {
                    const isActive = activeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleTabChange(id)}
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-xs font-semibold transition-all active:scale-[0.98] lg:text-sm cursor-pointer ${
                          isActive
                            ? dark
                              ? 'border-sky-400/50 bg-sky-500/20 text-white shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                              : 'border-sky-600/55 bg-sky-500/15 text-[#073b58]'
                            : dark
                              ? 'border-transparent bg-white/5 text-slate-300 hover:border-white/10 hover:bg-white/10'
                              : 'border-slate-900/10 bg-white/80 text-slate-900 hover:bg-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              isActive
                                ? dark
                                  ? 'text-sky-300'
                                  : 'text-sky-700'
                                : dark
                                  ? 'text-slate-400'
                                  : 'text-slate-600'
                            }`}
                          />
                          {label}
                        </span>
                        {badge && (
                          <span
                            className={`w-16 shrink-0 rounded-full py-0.5 text-center text-[9px] font-extrabold ${
                              isActive
                                ? dark
                                  ? 'bg-sky-400/30 text-sky-200'
                                  : 'bg-sky-600/15 text-sky-800'
                                : dark
                                  ? 'bg-slate-800/60 text-slate-400'
                                  : 'bg-slate-900/8 text-slate-700'
                            }`}
                          >
                            {badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Contacto Directo */}
              <div className={`mt-6 border-t pt-5 ${dark ? 'border-white/10' : 'border-slate-900/10'}`}>
                <p className={`mb-3 text-[9px] font-extrabold uppercase tracking-[0.18em] ${mutedText}`}>
                  Contacto directo
                </p>
                <div className="grid grid-cols-5 gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    title="Descargar PDF"
                    aria-label="Descargar PDF"
                    className={`flex h-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 transition-colors hover:bg-cyan-500/20 cursor-pointer ${
                      dark ? 'text-cyan-300' : 'text-cyan-700'
                    }`}
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <a
                    href={liveLinkedin || '#'}
                    target={liveLinkedin ? '_blank' : undefined}
                    rel={liveLinkedin ? 'noreferrer' : undefined}
                    onClick={
                      !liveLinkedin
                        ? (e) => {
                            e.preventDefault();
                            handleShare();
                          }
                        : undefined
                    }
                    title={liveLinkedin ? 'LinkedIn / Web' : copiedLink ? 'Enlace copiado' : 'Copiar enlace'}
                    aria-label="Enlace profesional"
                    className={`flex h-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 transition-colors hover:bg-blue-500/20 ${
                      dark ? 'text-blue-300' : 'text-blue-800'
                    }`}
                  >
                    {copiedLink ? <Check className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                  </a>
                  <a
                    href={mailHref || '/contacto'}
                    title={liveEmail ? `Enviar correo a ${liveEmail}` : 'Enviar correo'}
                    aria-label="Correo"
                    className={`flex h-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 transition-colors hover:bg-purple-500/20 ${
                      dark ? 'text-purple-300' : 'text-purple-700'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <a
                    href={telHref || '/contacto'}
                    title={livePhone ? `Llamar a ${livePhone}` : 'Llamada'}
                    aria-label="Llamada"
                    className={`flex h-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 transition-colors hover:bg-sky-500/20 ${
                      dark ? 'text-sky-300' : 'text-sky-700'
                    }`}
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={waHref || '/contacto'}
                    target={waHref ? '_blank' : undefined}
                    rel={waHref ? 'noreferrer' : undefined}
                    title="WhatsApp"
                    aria-label="WhatsApp"
                    className={`flex h-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 transition-colors hover:bg-emerald-500/20 ${
                      dark ? 'text-emerald-300' : 'text-emerald-700'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Primary Viewport Content Glass Panel */}
          <main
            className={`relative flex h-full flex-col overflow-hidden rounded-3xl border backdrop-blur-md ${mainGlass}`}
          >
            <div ref={mainRef} className="flex-1 overflow-y-auto scroll-smooth p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {/* TAB 1: PERFIL */}
                {activeTab === 'perfil' && (
                  <motion.div
                    key="perfil"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                          dark
                            ? 'border-sky-400/20 bg-sky-500/10 text-sky-400'
                            : 'border-sky-600/25 bg-sky-500/15 text-sky-700'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        {liveLocation || 'Perfil Verificado Nexo'}
                      </span>
                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                          dark
                            ? 'border-purple-400/20 bg-purple-500/10 text-purple-300'
                            : 'border-purple-600/25 bg-purple-500/10 text-purple-700'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {profile.headline || 'Especialista Senior'}
                      </span>
                    </div>

                    <h2 className="portfolio-heading-main mb-6 text-3xl font-black leading-[1.15] sm:text-4xl lg:text-5xl">
                      {profile.headline
                        ? profile.headline.charAt(0).toUpperCase() + profile.headline.slice(1).toLowerCase()
                        : 'Propuesta de Valor y Liderazgo'}
                    </h2>

                    <div className={`mb-8 max-w-3xl space-y-4 text-justify text-sm leading-relaxed sm:text-base ${bodyText}`}>
                      <p>{profile.summary || 'Perfil profesional publicado en Nexo Talento.'}</p>
                      {specialties.length > 0 && (
                        <p className={`text-xs font-semibold sm:text-sm ${mutedText}`}>
                          {specialties.slice(0, 6).join('  |  ')}
                        </p>
                      )}
                    </div>

                    {/* 3 Executive KPI Stats (1:1 Mi Portafolio) */}
                    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="executive-card group relative overflow-hidden rounded-3xl p-5 lg:p-6">
                        <div className="absolute right-4 top-4 text-sky-400/20 transition-colors group-hover:text-sky-400/40">
                          <Award className="h-8 w-8" />
                        </div>
                        <div className="mb-1 font-heading text-3xl font-black tracking-tight lg:text-4xl">
                          {parsedExperiences.length > 0 ? `${parsedExperiences.length}+` : 'Senior'}
                        </div>
                        <div className={`mb-1 text-[11px] font-bold uppercase tracking-wider ${roleColor}`}>
                          Trayectoria clave
                        </div>
                        <div className={`text-xs ${mutedText}`}>
                          {parsedExperiences.map((e) => e.company).slice(0, 2).join(' y ') || 'Experiencia documentada'}
                        </div>
                      </div>

                      <div className="executive-card group relative overflow-hidden rounded-3xl p-5 lg:p-6">
                        <div className="absolute right-4 top-4 text-emerald-400/20 transition-colors group-hover:text-emerald-400/40">
                          <CheckCircle2 className="h-8 w-8" />
                        </div>
                        <div
                          className={`mb-1 font-heading text-2xl font-black tracking-tight lg:text-3xl ${
                            dark ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                        >
                          {specialties.length || '100%'}
                        </div>
                        <div
                          className={`mb-1 text-[11px] font-bold uppercase tracking-wider ${
                            dark ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                        >
                          Especialidades
                        </div>
                        <div className={`text-xs ${mutedText}`}>Evidencia, seguimiento y consistencia</div>
                      </div>

                      <div className="executive-card group relative overflow-hidden rounded-3xl p-5 lg:p-6">
                        <div className="absolute right-4 top-4 text-purple-400/20 transition-colors group-hover:text-purple-400/40">
                          <Cpu className="h-8 w-8" />
                        </div>
                        <div
                          className={`mb-1 pr-8 font-heading text-xl font-black leading-tight tracking-tight lg:text-2xl ${
                            dark ? 'text-purple-300' : 'text-purple-700'
                          }`}
                        >
                          {educationItems.length ? `${educationItems.length} Títulos` : 'Verificado'}
                        </div>
                        <div
                          className={`mb-1 text-[11px] font-bold uppercase tracking-wider ${
                            dark ? 'text-purple-400' : 'text-purple-700'
                          }`}
                        >
                          Formación &amp; Avales
                        </div>
                        <div className={`text-xs ${mutedText}`}>
                          {references.length ? `${references.length} referencias verificadas` : 'Respaldo profesional continuo'}
                        </div>
                      </div>
                    </div>

                    {/* 2 Core Principle Cards (1:1 Mi Portafolio) */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="executive-card flex items-start gap-4 rounded-2xl p-5">
                        <div className="shrink-0 rounded-xl border border-sky-400/20 bg-sky-500/10 p-3 text-sky-400">
                          <FileCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="mb-1 text-sm font-bold">Ejecución y control operativo</h3>
                          <p className={`text-xs leading-relaxed ${bodyText}`}>
                            Enfoque estructurado en trazabilidad, cumplimiento de objetivos y mejora continua de procesos.
                          </p>
                        </div>
                      </div>

                      <div className="executive-card flex items-start gap-4 rounded-2xl p-5">
                        <div className="shrink-0 rounded-xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-400">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="mb-1 text-sm font-bold">Liderazgo orientado a resultados</h3>
                          <p className={`text-xs leading-relaxed ${bodyText}`}>
                            Coordinación efectiva de equipos, comunicación clara y toma de decisiones respaldada por datos.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: TRAYECTORIA */}
                {activeTab === 'trayectoria' && (
                  <motion.div
                    key="trayectoria"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                  >
                    <div className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${roleColor}`}>
                      <Award className="h-4 w-4" />
                      Operaciones y mejora continua
                    </div>
                    <h2 className="portfolio-heading-main mb-8 text-3xl font-black sm:text-4xl lg:text-5xl">
                      Experiencia profesional
                    </h2>

                    <div className="relative max-w-4xl space-y-6 before:absolute before:inset-0 before:left-3 before:z-0 before:w-0.5 before:bg-gradient-to-b before:from-sky-500 before:via-blue-500 before:to-transparent sm:before:left-4">
                      {parsedExperiences.map((exp, idx) => (
                        <div key={idx} className="group relative pl-8 sm:pl-10">
                          <div className="absolute left-0 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-sky-400 bg-slate-900 text-sky-400 sm:h-8 sm:w-8">
                            <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </div>
                          <article className="executive-card relative rounded-3xl p-6 lg:p-8">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <div
                                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                                  dark
                                    ? 'border-sky-400/20 bg-sky-500/10 text-sky-400'
                                    : 'border-sky-600/25 bg-sky-500/15 text-sky-700'
                                }`}
                              >
                                <Calendar className="h-3.5 w-3.5" />
                                {exp.period} • {exp.company}
                              </div>
                              <span
                                className={`flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                  dark
                                    ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                    : 'border-emerald-600/25 bg-emerald-500/10 text-emerald-700'
                                }`}
                              >
                                <ShieldCheck className="h-3 w-3" />
                                Verificado
                              </span>
                            </div>

                            <h3 className="mb-2 text-xl font-bold sm:text-2xl">{exp.role}</h3>
                            {exp.intro && <p className={`mb-4 text-sm leading-relaxed ${bodyText}`}>{exp.intro}</p>}

                            {exp.bullets.length > 0 && (
                              <div
                                className={`grid grid-cols-1 gap-3 border-t pt-4 text-xs sm:grid-cols-2 ${
                                  dark ? 'border-white/10' : 'border-slate-900/10'
                                } ${bodyText}`}
                              >
                                {exp.bullets.map((bullet, bIdx) => (
                                  <div key={bIdx} className="flex items-start gap-2">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                                    <span>{bullet}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </article>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: HABILIDADES Y FORMACIÓN */}
                {activeTab === 'habilidades' && (
                  <motion.div
                    key="habilidades"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                  >
                    <div
                      className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
                        dark ? 'text-purple-400' : 'text-purple-700'
                      }`}
                    >
                      <Cpu className="h-4 w-4" />
                      Competencias y Capacidades
                    </div>
                    <h2 className="portfolio-heading-main mb-8 text-3xl font-black sm:text-4xl lg:text-5xl">
                      Habilidades y capacidades
                    </h2>

                    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {specialties.map((skill) => (
                        <div key={skill} className="executive-card flex items-center gap-3.5 rounded-2xl p-5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-400">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                          <span className="text-sm font-bold">{skill}</span>
                        </div>
                      ))}
                    </div>

                    {educationItems.length > 0 && (
                      <div>
                        <h3 className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${roleColor}`}>
                          <GraduationCap className="h-4 w-4" />
                          Formación Académica
                        </h3>
                        <div className="space-y-3">
                          {educationItems.map((edu, idx) => (
                            <div key={idx} className="executive-card rounded-2xl p-5 text-sm font-semibold">
                              {edu}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 4: REFERENCIAS PROFESIONALES (1:1 Mi Portafolio con Alcance de Gestión) */}
                {activeTab === 'referencias' && (
                  <motion.div
                    key="referencias"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                  >
                    <div
                      className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
                        dark ? 'text-emerald-400' : 'text-emerald-700'
                      }`}
                    >
                      <UserCheck className="h-4 w-4" />
                      Aval &amp; Respaldo Profesional
                    </div>
                    <h2 className="portfolio-heading-main mb-3 text-3xl font-black sm:text-4xl lg:text-5xl">
                      Referencias profesionales
                    </h2>
                    <p className={`mb-8 max-w-3xl text-sm leading-relaxed sm:text-base ${bodyText}`}>
                      Personas que pueden respaldar la confiabilidad, coordinación, disciplina operativa y capacidad para ordenar procesos.
                    </p>

                    {references.length > 0 ? (
                      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {references.map((ref, idx) => {
                          const isSky = ref.accent === 'sky';
                          const badgeClass = isSky
                            ? dark
                              ? 'border-sky-400/30 text-sky-400 bg-sky-500/10'
                              : 'border-sky-600/30 text-sky-700 bg-sky-500/15'
                            : dark
                              ? 'border-emerald-400/30 text-emerald-400 bg-emerald-500/10'
                              : 'border-emerald-600/30 text-emerald-700 bg-emerald-500/15';
                          return (
                            <article
                              key={idx}
                              className="executive-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 lg:p-8"
                            >
                              <div>
                                <div className="mb-4 flex items-center justify-between gap-2">
                                  <span
                                    className={`rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${badgeClass}`}
                                  >
                                    {ref.badge}
                                  </span>
                                  <span className={`flex items-center gap-1 text-[11px] font-semibold ${mutedText}`}>
                                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                                    Verificada
                                  </span>
                                </div>

                                <div className="mb-4 flex items-start gap-4">
                                  <div
                                    className={`shrink-0 rounded-2xl border p-3 transition-colors group-hover:border-sky-400/40 ${
                                      dark ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-slate-900/5'
                                    }`}
                                  >
                                    <UserCheck
                                      className={`h-6 w-6 ${
                                        isSky
                                          ? dark
                                            ? 'text-sky-400'
                                            : 'text-sky-700'
                                          : dark
                                            ? 'text-emerald-400'
                                            : 'text-emerald-700'
                                      }`}
                                    />
                                  </div>
                                  <div>
                                    <h3 className="mb-1 text-xl font-bold leading-tight">{ref.name}</h3>
                                    <p className={`text-xs font-bold leading-snug ${roleColor}`}>{ref.role}</p>
                                    <p className={`mt-1 flex items-center gap-1 text-[11px] font-medium ${mutedText}`}>
                                      <Building2 className="h-3 w-3 shrink-0 opacity-70" />
                                      {ref.organization}
                                    </p>
                                  </div>
                                </div>

                                {/* Alcance de Gestión completo (1:1 Mi Portafolio) */}
                                <div
                                  className={`mb-4 rounded-2xl border p-4 text-xs leading-relaxed ${
                                    dark
                                      ? 'border-white/5 bg-white/5 text-slate-300'
                                      : 'border-slate-900/8 bg-slate-900/5 text-slate-700'
                                  }`}
                                >
                                  <p>
                                    <strong className={dark ? 'text-white' : 'text-slate-900'}>
                                      Alcance de Gestión:
                                    </strong>{' '}
                                    {ref.relationship}
                                  </p>
                                </div>
                              </div>

                              <div
                                className={`flex items-center justify-between border-t pt-3 text-xs ${
                                  dark ? 'border-white/10 text-slate-400' : 'border-slate-900/10 text-slate-600'
                                }`}
                              >
                                <span
                                  className={`flex items-center gap-1.5 font-semibold ${
                                    dark ? 'text-emerald-400' : 'text-emerald-700'
                                  }`}
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Referencia Directa
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                  Contacto previa solicitud
                                </span>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    ) : (
                      <div className={`executive-card rounded-3xl p-6 text-sm ${bodyText}`}>
                        Las referencias profesionales están disponibles previa solicitud directa.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>

        {/* Cuña elegante Nexo Talento */}
        <footer className="mt-3 flex shrink-0 items-center justify-center">
          <a
            href="/crear-perfil"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold backdrop-blur-xl transition-all hover:scale-[1.02] active:scale-95 ${
              dark
                ? 'border-white/15 bg-slate-900/70 text-slate-300 hover:border-sky-400/40 hover:text-white'
                : 'border-slate-900/10 bg-white/85 text-slate-700 hover:border-sky-600/40 hover:text-slate-900'
            }`}
          >
            <Sparkles className={`h-3.5 w-3.5 ${roleColor}`} />
            <span>
              Creado con <strong className="font-extrabold">Nexo Talento</strong> ·{' '}
              <span className="underline decoration-current/40 underline-offset-2">
                Crea tu portafolio gratis
              </span>
            </span>
          </a>
        </footer>
      </div>

      {/* Mobile Bottom App Nav */}
      <nav
        aria-label="Navegación móvil del portafolio"
        className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 gap-1 rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl lg:hidden ${
          dark ? 'border-white/15 bg-[#030712]/90' : 'border-slate-900/10 bg-white/95'
        }`}
      >
        {navItems.map(({ id, icon: Icon, label }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabChange(id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-bold transition-colors ${
                active
                  ? dark
                    ? 'bg-sky-500/25 text-sky-300'
                    : 'bg-sky-600 text-white'
                  : mutedText
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
