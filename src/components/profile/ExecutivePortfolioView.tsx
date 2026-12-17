'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Cpu,
  Download,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserCheck,
  UserRound,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import type { PortfolioThemeBg, PublicProfile } from '../../features/profiles/publicProfile';
import { downloadProfilePdf } from '../../utils/profilePdfGenerator';
import { PortfolioQuickEditor, type QuickEditorValues } from './PortfolioQuickEditor';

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
    if (refPart) {
      refPart
        .split(/[•\n]/u)
        .map((s) => s.replace(/^[\s•·\-–—]+/u, '').trim())
        .filter(Boolean)
        .forEach((chunk) => {
          const [namePart, rest] = chunk.split(/[—–]/u);
          const restParts = (rest || '').split(',').map((p) => p.trim()).filter(Boolean);
          const org = restParts.slice(1).join(', ') || 'Referencia Profesional Verificada';
          const badge = /judicatura/i.test(org)
            ? 'SECTOR JUDICIAL'
            : /registro civil/i.test(org)
              ? 'REGISTRO CIVIL'
              : 'AVAL VERIFICADO';
          references.push({
            name: (namePart || '').trim(),
            role: restParts[0] || 'Referencia directa',
            organization: org,
            badge,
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
  const [currentUid, setCurrentUid] = useState<string | null>(() => auth.currentUser?.uid ?? null);
  const [editorOpen, setEditorOpen] = useState(false);

  const [themeBg, setThemeBg] = useState<PortfolioThemeBg>(profile.themeBg || 'nexo');
  const [livePhone, setLivePhone] = useState(profile.phone || '');
  const [liveLocation, setLiveLocation] = useState(profile.location || '');
  const [liveEmail, setLiveEmail] = useState(profile.contactEmail || '');
  const [liveLinkedin, setLiveLinkedin] = useState(profile.links?.[0]?.url || '');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUid(user?.uid ?? null);
    });
    return () => unsub();
  }, []);

  const isOwner = Boolean(profile.ownerUid && currentUid && currentUid === profile.ownerUid);

  const specialties = profile.specialties ?? [];
  const parsedExperiences = useMemo(() => parseExperiencesFromProfile(profile), [profile]);
  const { educationItems, references } = useMemo(() => parseReferencesAndEducation(profile), [profile]);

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

  const handleQuickEditorSaved = (values: QuickEditorValues) => {
    setThemeBg(values.themeBg);
    setLivePhone(values.phone);
    setLiveLocation(values.location);
    setLiveEmail(values.contactEmail);
    setLiveLinkedin(values.linkedinUrl);
  };

  const navItems: Array<{ id: PortfolioTab; label: string; badge?: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'perfil', label: 'Perfil', icon: UserRound },
    { id: 'trayectoria', label: 'Trayectoria', badge: parsedExperiences.length ? `${parsedExperiences.length} roles` : 'Carrera', icon: Briefcase },
    { id: 'habilidades', label: 'Habilidades', badge: specialties.length ? `${specialties.length}` : 'Perfil', icon: Cpu },
    { id: 'referencias', label: 'Referencias', badge: references.length ? 'Avales' : 'Formación', icon: UserCheck },
  ];

  const shellGlass = dark
    ? 'border-white/15 bg-[#091526]/72 text-white shadow-[0_16px_48px_rgba(0,0,0,0.48)]'
    : 'border-white/60 bg-white/78 text-[#0B1F3A] shadow-[0_16px_44px_rgba(11,31,58,0.12)]';
  const innerCard = dark
    ? 'border-white/10 bg-[#0D1E35]/65'
    : 'border-[#0B1F3A]/10 bg-white/75';
  const muted = dark ? 'text-slate-300' : 'text-[#47586E]';
  const subtle = dark ? 'text-slate-400' : 'text-[#5A6B82]';

  // Formatear nombre en Title Case si vino todo en MAYÚSCULAS
  const displayName = useMemo(() => {
    const n = (profile.name || 'Perfil Profesional').trim();
    if (n === n.toUpperCase()) {
      return n
        .toLowerCase()
        .replace(/(^|\s)\S/gu, (c) => c.toUpperCase());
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

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden lg:h-screen lg:overflow-hidden">
      {/* Fondo elegible (Imagen o Gradiente Nexo con marca de agua) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {themeBg === 'nexo' ? (
          <div
            className={`relative h-full w-full ${
              dark
                ? 'bg-gradient-to-br from-[#040B16] via-[#091C30] to-[#042A2F]'
                : 'bg-gradient-to-br from-[#0B223C] via-[#0E3652] to-[#007A74]'
            }`}
          >
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden select-none">
              <span className="font-heading text-[14vw] font-black uppercase tracking-[0.22em] text-white/[0.045] whitespace-nowrap">
                NEXO TALENTO
              </span>
            </div>
          </div>
        ) : (
          <>
            <img
              src={THEME_BG_IMAGES[themeBg]}
              alt=""
              className="h-full w-full object-cover object-center scale-105"
            />
            <div
              className={`absolute inset-0 ${
                dark ? 'bg-[#040B16]/72' : 'bg-[#0B1F3A]/40'
              }`}
            />
          </>
        )}
      </div>

      {/* Mobile Top Bar */}
      <header
        className={`sticky top-0 z-30 flex items-center justify-between border-b px-4 py-3 backdrop-blur-xl lg:hidden ${
          dark ? 'border-white/10 bg-[#050C18]/85 text-white' : 'border-[#0B1F3A]/10 bg-white/85 text-[#0B1F3A]'
        }`}
      >
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-black leading-tight">{displayName}</p>
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#007A74] dark:text-sky-400">
            {profile.headline || 'Perfil Profesional'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isOwner && (
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              aria-label="Personalizar portafolio"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-2.5 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 active:scale-95"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Editar
            </button>
          )}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 text-[11px] font-extrabold text-[#007A74] dark:text-sky-300 active:scale-95"
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Cambiar tema"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
              dark ? 'border-white/15 bg-white/5 text-amber-300' : 'border-[#0B1F3A]/15 bg-white text-[#0B1F3A]'
            }`}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Executive Shell (Mismo alto en desktop: Sidebar fijo + Panel derecho con scroll interno) */}
      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col px-4 pb-28 pt-5 sm:px-6 lg:h-full lg:px-10 lg:py-6">
        <div className="grid flex-1 grid-cols-1 gap-6 lg:min-h-0 lg:grid-cols-[295px_1fr]">
          {/* Sidebar Izquierdo (Fijo en desktop, mismo alto que el panel derecho) */}
          <aside className={`hidden flex-col justify-between rounded-3xl border p-6 backdrop-blur-2xl lg:flex lg:h-full lg:overflow-y-auto ${shellGlass}`}>
            <div>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label="Cambiar tema"
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                    dark ? 'border-white/15 bg-white/5 text-amber-300 hover:bg-white/10' : 'border-[#0B1F3A]/12 bg-white/80 text-[#0B1F3A] hover:bg-white'
                  }`}
                >
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                {isOwner ? (
                  <button
                    type="button"
                    onClick={() => setEditorOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 active:scale-95 transition-all cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Personalizar / Editar
                  </button>
                ) : (
                  <a
                    href="/"
                    className="inline-flex items-center gap-1 rounded-xl border border-sky-400/30 bg-sky-500/10 px-2.5 py-1.5 text-[10px] font-bold text-[#007A74] dark:text-sky-300 hover:bg-sky-500/20"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Nexo
                  </a>
                )}
              </div>

              <div className="mt-4 flex flex-col items-center border-b border-current/10 pb-5 text-center">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  title="Haz clic para descargar CV en PDF"
                  className="group relative h-24 w-24 overflow-hidden rounded-full border-4 border-sky-400/80 shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-transform duration-300 hover:scale-105 cursor-pointer"
                >
                  {profile.photoUrl ? (
                    <img src={profile.photoUrl} alt={displayName} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-sky-500/15 text-sky-400">
                      <UserRound className="h-10 w-10" />
                    </div>
                  )}
                </button>
                <h1 className="mt-3.5 font-heading text-xl font-black leading-tight tracking-tight">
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
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#007A74] dark:text-sky-400">
                    {profile.headline}
                  </p>
                )}
              </div>

              {/* 4 Pestañas exactas */}
              <nav className="mt-5 flex flex-col gap-2" aria-label="Secciones del portafolio">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                        active
                          ? dark
                            ? 'border-sky-400/50 bg-sky-500/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                            : 'border-[#009E97]/40 bg-[#007A74] text-white shadow-md'
                          : dark
                            ? 'border-transparent bg-white/5 text-slate-300 hover:bg-white/10'
                            : 'border-transparent bg-white/60 text-[#3B4C63] hover:bg-white/90'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      {item.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                            active
                              ? 'bg-white/20 text-current'
                              : dark
                                ? 'bg-slate-800/80 text-slate-400'
                                : 'bg-[#0B1F3A]/8 text-[#47586E]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Contacto Directo (5 botones conectados a datos reales) */}
            <div className="mt-6 border-t border-current/10 pt-5">
              <p className={`mb-3 text-[10px] font-extrabold uppercase tracking-[0.18em] ${subtle}`}>
                Contacto directo
              </p>
              <div className="grid grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloadingPdf}
                  title="Descargar PDF"
                  aria-label="Descargar PDF"
                  className="flex h-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/20 active:scale-95 transition-all cursor-pointer"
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
                          if (isOwner) setEditorOpen(true);
                          else handleShare();
                        }
                      : undefined
                  }
                  title={liveLinkedin ? 'LinkedIn / Web' : isOwner ? 'Agregar LinkedIn' : copiedLink ? 'Enlace copiado' : 'Copiar enlace'}
                  aria-label="Enlace profesional"
                  className="flex h-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-600 dark:text-blue-300 hover:bg-blue-500/20 active:scale-95 transition-all"
                >
                  {copiedLink ? <Check className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                </a>
                <a
                  href={mailHref || '/contacto'}
                  onClick={
                    !mailHref && isOwner
                      ? (e) => {
                          e.preventDefault();
                          setEditorOpen(true);
                        }
                      : undefined
                  }
                  title={liveEmail ? `Enviar correo a ${liveEmail}` : isOwner ? 'Agregar correo de contacto' : 'Enviar correo'}
                  aria-label="Enviar correo"
                  className="flex h-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-600 dark:text-purple-300 hover:bg-purple-500/20 active:scale-95 transition-all"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={telHref || '/contacto'}
                  onClick={
                    !telHref && isOwner
                      ? (e) => {
                          e.preventDefault();
                          setEditorOpen(true);
                        }
                      : undefined
                  }
                  title={livePhone ? `Llamar a ${livePhone}` : isOwner ? 'Agregar teléfono' : 'Llamar / Contacto'}
                  aria-label="Teléfono"
                  className="flex h-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 hover:bg-sky-500/20 active:scale-95 transition-all"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={waHref || '/contacto'}
                  target={waHref ? '_blank' : undefined}
                  rel={waHref ? 'noreferrer' : undefined}
                  onClick={
                    !waHref && isOwner
                      ? (e) => {
                          e.preventDefault();
                          setEditorOpen(true);
                        }
                      : undefined
                  }
                  title={waHref ? 'Escribir por WhatsApp' : isOwner ? 'Agregar WhatsApp' : 'WhatsApp'}
                  aria-label="WhatsApp"
                  className="flex h-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/20 active:scale-95 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </aside>

          {/* Panel Principal Derecho (Mismo alto en desktop con scroll interno) */}
          <main className={`relative rounded-3xl border p-6 backdrop-blur-2xl sm:p-8 lg:h-full lg:overflow-y-auto lg:p-10 ${shellGlass}`}>
            <AnimatePresence mode="wait">
              {/* TAB 1: PERFIL */}
              {activeTab === 'perfil' && (
                <motion.div
                  key="perfil"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em]">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[#007A74] dark:text-sky-300">
                        <MapPin className="h-3.5 w-3.5" />
                        {liveLocation || 'Perfil Verificado Nexo'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-purple-600 dark:text-purple-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        {profile.headline || 'Especialista Senior'}
                      </span>
                    </div>

                    <h2 className="mt-5 font-heading text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                      {profile.headline
                        ? profile.headline.charAt(0).toUpperCase() + profile.headline.slice(1).toLowerCase()
                        : 'Propuesta de Valor y Liderazgo'}
                    </h2>

                    <p className={`mt-5 max-w-3xl text-sm leading-7 sm:text-base ${muted}`}>
                      {profile.summary || 'Perfil profesional publicado en Nexo Talento.'}
                    </p>

                    {specialties.length > 0 && (
                      <p className={`mt-4 text-xs font-semibold leading-6 sm:text-sm ${subtle}`}>
                        {specialties.slice(0, 6).join('  |  ')}
                      </p>
                    )}
                  </div>

                  {/* 3 KPI Cards estilo Mi Portafolio */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className={`relative overflow-hidden rounded-3xl border p-5 lg:p-6 ${innerCard}`}>
                      <Award className="absolute right-4 top-4 h-7 w-7 text-sky-400/30" />
                      <div className="font-heading text-3xl font-black tracking-tight">
                        {parsedExperiences.length > 0 ? `${parsedExperiences.length}+` : 'Senior'}
                      </div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#007A74] dark:text-sky-400">
                        Trayectoria clave
                      </div>
                      <p className={`mt-1 text-xs ${subtle}`}>
                        {parsedExperiences.map((e) => e.company).slice(0, 2).join(' y ') || 'Experiencia documentada'}
                      </p>
                    </div>

                    <div className={`relative overflow-hidden rounded-3xl border p-5 lg:p-6 ${innerCard}`}>
                      <CheckCircle2 className="absolute right-4 top-4 h-7 w-7 text-emerald-400/30" />
                      <div className="font-heading text-3xl font-black tracking-tight text-emerald-500 dark:text-emerald-400">
                        {specialties.length || '100%'}
                      </div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Especialidades
                      </div>
                      <p className={`mt-1 text-xs ${subtle}`}>Evidencia, seguimiento y consistencia</p>
                    </div>

                    <div className={`relative overflow-hidden rounded-3xl border p-5 lg:p-6 ${innerCard}`}>
                      <Cpu className="absolute right-4 top-4 h-7 w-7 text-purple-400/30" />
                      <div className="font-heading text-2xl font-black tracking-tight text-purple-600 dark:text-purple-300">
                        {educationItems.length ? `${educationItems.length} Títulos` : 'Verificado'}
                      </div>
                      <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                        Formación &amp; Avales
                      </div>
                      <p className={`mt-1 text-xs ${subtle}`}>
                        {references.length ? `${references.length} referencias verificadas` : 'Respaldo profesional continuo'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: TRAYECTORIA (Timeline + Bullets en 2 columnas estilo Mi Portafolio) */}
              {activeTab === 'trayectoria' && (
                <motion.div
                  key="trayectoria"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#007A74] dark:text-sky-400">
                      <Award className="h-4 w-4" />
                      Operaciones y Mejora Continua
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-black sm:text-4xl">Experiencia profesional</h2>
                  </div>

                  <div className="relative space-y-6 pl-8 before:absolute before:bottom-2 before:left-3.5 before:top-2 before:w-0.5 before:bg-sky-400/35">
                    {parsedExperiences.map((exp, idx) => (
                      <article key={idx} className={`relative rounded-3xl border p-6 ${innerCard}`}>
                        <span className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-sky-400/50 bg-[#09182D] text-sky-300">
                          <Building2 className="h-3.5 w-3.5" />
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#007A74] dark:text-sky-300">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.period} · {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Verificado
                          </span>
                        </div>

                        <h3 className="mt-4 font-heading text-xl font-black">{exp.role}</h3>
                        {exp.intro && <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{exp.intro}</p>}

                        {exp.bullets.length > 0 && (
                          <div className="mt-4 grid gap-3 border-t border-current/10 pt-4 sm:grid-cols-2">
                            {exp.bullets.map((bullet, bIdx) => (
                              <div key={bIdx} className="flex items-start gap-2.5 text-xs leading-relaxed">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                                <span className={muted}>{bullet}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </article>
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
                  className="space-y-6"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-purple-600 dark:text-purple-400">
                      <Cpu className="h-4 w-4" />
                      Competencias y Capacidades
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-black sm:text-4xl">Habilidades y capacidades</h2>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {specialties.map((skill) => (
                      <div key={skill} className={`flex items-center gap-3 rounded-2xl border p-4 ${innerCard}`}>
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-500 dark:text-sky-300">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-bold">{skill}</span>
                      </div>
                    ))}
                  </div>

                  {educationItems.length > 0 && (
                    <div className="pt-2">
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#007A74] dark:text-sky-400">
                        <GraduationCap className="h-4 w-4" />
                        Formación Académica
                      </h3>
                      <div className="mt-3 space-y-3">
                        {educationItems.map((edu, idx) => (
                          <div key={idx} className={`rounded-2xl border p-4 text-sm font-semibold ${innerCard}`}>
                            {edu}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 4: REFERENCIAS PROFESIONALES (Cards Verificadas estilo Mi Portafolio) */}
              {activeTab === 'referencias' && (
                <motion.div
                  key="referencias"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                      <UserCheck className="h-4 w-4" />
                      Aval &amp; Respaldo Profesional
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-black sm:text-4xl">Referencias profesionales</h2>
                    <p className={`mt-2 text-sm ${muted}`}>
                      Personas que pueden respaldar la confiabilidad, coordinación y disciplina operativa del perfil.
                    </p>
                  </div>

                  {references.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2">
                      {references.map((ref, idx) => (
                        <article key={idx} className={`flex flex-col justify-between rounded-3xl border p-6 ${innerCard}`}>
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#007A74] dark:text-sky-300">
                                {ref.badge}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                Verificada
                              </span>
                            </div>

                            <div className="mt-5 flex items-start gap-3">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/10 text-sky-500 dark:text-sky-300">
                                <UserCheck className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-heading text-lg font-black">{ref.name}</h3>
                                <p className="text-xs font-bold text-[#007A74] dark:text-sky-400">{ref.role}</p>
                                <p className={`mt-1 text-xs ${subtle}`}>{ref.organization}</p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-4 text-[11px]">
                            <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Referencia Directa
                            </span>
                            <span className={`font-semibold uppercase tracking-wider ${subtle}`}>
                              Contacto previa solicitud
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className={`rounded-3xl border p-6 text-sm ${innerCard} ${muted}`}>
                      Las referencias profesionales están disponibles previa solicitud directa.
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        {/* Cuña elegante Nexo Talento */}
        <footer className="mt-4 flex shrink-0 items-center justify-center lg:mt-3">
          <a
            href="/crear-perfil"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold backdrop-blur-xl transition-all hover:scale-[1.02] active:scale-95 ${
              dark
                ? 'border-white/15 bg-[#091526]/70 text-slate-300 hover:border-sky-400/40 hover:text-white'
                : 'border-white/50 bg-white/75 text-[#3B4C63] hover:border-[#007A74]/40 hover:text-[#0B1F3A]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#007A74] dark:text-sky-400" />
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
          dark ? 'border-white/15 bg-[#050C18]/92' : 'border-[#0B1F3A]/12 bg-white/95'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-bold transition-colors ${
                active
                  ? 'bg-[#007A74] text-white dark:bg-sky-500/25 dark:text-sky-300'
                  : subtle
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Panel rápido de personalización para el dueño */}
      {isOwner && editorOpen && (
        <PortfolioQuickEditor
          slug={profile.slug}
          dark={dark}
          initialValues={{
            themeBg,
            phone: livePhone,
            location: liveLocation,
            contactEmail: liveEmail,
            linkedinUrl: liveLinkedin,
          }}
          onClose={() => setEditorOpen(false)}
          onSaved={handleQuickEditorSaved}
        />
      )}
    </div>
  );
};
