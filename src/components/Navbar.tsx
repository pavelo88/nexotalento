import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { useTheme } from '../context/ThemeContext';
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Menu,
  MessageSquare,
  Moon,
  Sparkles,
  Sun,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { MotionScrollProgress } from './motion/NexoMotionPrimitives';

interface NavbarProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
  onOpenAIAgent: (agentType?: 'headhunter' | 'evaluator' | 'salary' | 'advisor') => void;
  onOpenCVAnalyzer: () => void;
  onOpenJobSpecGenerator: () => void;
  onOpenConcierge: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [authUser, setAuthUser] = useState<{ email: string | null; name: string | null } | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  // Cargar Firebase Auth en segundo plano después del primer render para NO bloquear LCP/TBT
  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const [{ onAuthStateChanged }, { auth }] = await Promise.all([
          import('firebase/auth'),
          import('../lib/firebase'),
        ]);
        if (cancelled) return;
        unsub = onAuthStateChanged(auth, (user) => {
          setAuthUser(user ? { email: user.email, name: user.displayName } : null);
        });
      } catch {
        // Sin auth activa en entorno público
      }
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsub?.();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    onNavigate(path as PageRoute);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (!path.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onDarkHeroTop =
    !isScrolled &&
    !mobileMenuOpen &&
    activeDropdown === null &&
    (currentPath === '/' || currentPath === '/servicios' || currentPath === '/seleccion-de-personal');
  const useLightText = dark || onDarkHeroTop;

  const navLinkClass = (isActive: boolean) =>
    `px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
      isActive
        ? useLightText
          ? 'text-white bg-white/[0.12]'
          : 'text-[#0B1F3A] bg-[#0B1F3A]/[0.07]'
        : useLightText
          ? 'text-white/85 hover:text-white hover:bg-white/[0.08]'
          : 'text-[#3B4C63] hover:text-[#0B1F3A] hover:bg-[#0B1F3A]/[0.05]'
    }`;

  return (
    <header
      id="main-header"
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        isScrolled || mobileMenuOpen || activeDropdown !== null
          ? dark
            ? 'border-b border-[#94C5DC]/15 bg-[#061224]/90 backdrop-blur-xl py-2.5'
            : 'border-b border-[#0B1F3A]/10 bg-[#FAF8F4]/92 backdrop-blur-xl py-2.5'
          : 'border-b border-transparent bg-transparent py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="flex items-center text-left transition-opacity hover:opacity-85 cursor-pointer"
            aria-label="Ir a página de inicio Nexo Talento"
          >
            <Logo size="sm" showText={true} showSubtitle={false} forceDark={useLightText} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveDropdown((prev) => (prev === 'servicios' ? null : 'servicios'))}
                className={`${navLinkClass(currentPath === '/servicios' || activeDropdown === 'servicios')} inline-flex items-center gap-1`}
              >
                <span>Soluciones</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'servicios' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeDropdown === 'servicios' && (
                <div
                  className={`absolute left-0 top-full mt-2 w-80 rounded-2xl border p-2 shadow-xl animate-fadeIn z-50 ${
                    dark
                      ? 'border-white/[0.08] bg-[#0B1C34] text-zinc-100'
                      : 'border-zinc-200/90 bg-white text-zinc-900'
                  }`}
                >
                  {[
                    {
                      path: '/servicios#executive-search',
                      icon: Briefcase,
                      title: 'Executive Search & C-Level',
                      desc: 'Búsqueda confidencial con terna validada en 18 días.',
                    },
                    {
                      path: '/servicios#tech-digital',
                      icon: Sparkles,
                      title: 'Selección Tech & Digital',
                      desc: 'Ingeniería, producto, datos e inteligencia artificial.',
                    },
                    {
                      path: '/servicios#rpo-scaleup',
                      icon: Users,
                      title: 'RPO & Escalado de Equipos',
                      desc: 'Reclutamiento integrado para equipos en crecimiento.',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleLinkClick(item.path)}
                        className={`flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-colors cursor-pointer ${
                          dark ? 'hover:bg-white/[0.06]' : 'hover:bg-zinc-100/80'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            dark
                              ? 'border-white/10 bg-white/[0.04] text-emerald-400'
                              : 'border-zinc-200 bg-zinc-50 text-emerald-700'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold">
                            <span>{item.title}</span>
                                                      </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}

                  <div
                    className={`mt-1.5 flex items-center justify-between border-t px-2.5 pt-2 text-[11px] font-medium ${
                      dark ? 'border-white/[0.08]' : 'border-zinc-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/servicios')}
                      className="inline-flex items-center gap-1 text-zinc-600 hover:text-[#0B1F3A] dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                    >
                      <span>Ver catálogo</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <a
                      href="/nombre_recluta"
                      className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      Demo /nombre_recluta
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('/seleccion-de-personal')}
              className={navLinkClass(currentPath === '/seleccion-de-personal' || currentPath === '/proceso')}
            >
              Selección
            </button>
            <button type="button" onClick={() => handleLinkClick('/vacantes')} className={navLinkClass(currentPath === '/vacantes')}>
              Vacantes
            </button>
            <button type="button" onClick={() => handleLinkClick('/jobhunting')} className={navLinkClass(currentPath === '/jobhunting')}>
              Impulso laboral
            </button>
            <button type="button" onClick={() => handleLinkClick('/contacto')} className={navLinkClass(currentPath === '/contacto')}>
              Contacto
            </button>
          </nav>

          {/* Right Cluster */}
          <div className="flex items-center gap-2">
            {authUser ? (
              <div className="relative hidden lg:block">
                <button
                  type="button"
                  onClick={() => setActiveDropdown((prev) => (prev === 'account' ? null : 'account'))}
                  className="nexo-primary-button inline-flex h-9 items-center gap-2 rounded-full px-4 text-xs font-semibold cursor-pointer"
                >
                  <UserRound className="h-3.5 w-3.5" />
                  <span>{authUser.name?.split(' ')[0] || 'Mi cuenta'}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === 'account' && (
                  <div
                    className={`absolute right-0 top-full mt-2 w-56 rounded-2xl border p-2 shadow-xl backdrop-blur-xl ${
                      dark
                        ? 'border-white/10 bg-[#0B1C34] text-zinc-100'
                        : 'border-[#0B1F3A]/10 bg-white text-[#0B1F3A]'
                    }`}
                  >
                    <p className="truncate px-3 py-1.5 text-[11px] font-medium opacity-70">
                      {authUser.email}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/perfil')}
                      className={`mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        dark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                      }`}
                    >
                      <UserRound className="h-3.5 w-3.5 text-[#009E97]" />
                      Mi perfil y postulaciones
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/crear-perfil')}
                      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        dark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#009E97]" />
                      Crear / Editar perfil
                    </button>
                    <div className={`my-1 h-px ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                    <button
                      type="button"
                      onClick={async () => {
                        setActiveDropdown(null);
                        const [{ signOut }, { auth }] = await Promise.all([
                          import('firebase/auth'),
                          import('../lib/firebase'),
                        ]);
                        await signOut(auth);
                        handleLinkClick('/');
                      }}
                      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-red-500 transition-colors cursor-pointer ${
                        dark ? 'hover:bg-white/10' : 'hover:bg-red-50'
                      }`}
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
            <a
              href="/crear-perfil?modo=ingresar"
              className={`hidden h-9 items-center rounded-full border px-4 text-xs font-semibold transition-all active:scale-95 lg:inline-flex ${
                useLightText
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-[#0B1F3A]/15 bg-white text-[#0B1F3A] hover:bg-zinc-50'
              }`}
            >
              Iniciar sesión
            </a>

                <button
                  type="button"
                  onClick={() => handleLinkClick('/crear-perfil')}
                  className="nexo-primary-button hidden lg:inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold cursor-pointer"
                >
                  <span>Crear mi perfil</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}

            <button
              id="theme-toggle-btn"
              type="button"
              onClick={toggleTheme}
              title={dark ? 'Cambiar a modo claro (Apple)' : 'Cambiar a modo oscuro (Linear)'}
              aria-label="Cambiar tema de color"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all active:scale-95 cursor-pointer ${
                dark
                  ? 'border-white/[0.1] bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden cursor-pointer ${
                dark
                  ? 'border-white/[0.1] bg-white/[0.04] text-zinc-200'
                  : 'border-zinc-200 bg-white text-zinc-800'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`border-b px-4 pb-6 pt-3 lg:hidden animate-fadeIn ${
            dark ? 'border-white/[0.08] bg-[#061224] text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Inicio', path: '/' },
              { label: 'Soluciones', path: '/servicios' },
              { label: 'Selección', path: '/seleccion-de-personal' },
              { label: 'Vacantes', path: '/vacantes' },
              { label: 'Impulso laboral', path: '/jobhunting' },
              { label: 'Crear mi perfil', path: '/crear-perfil' },
              { label: 'Contacto', path: '/contacto' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLinkClick(item.path)}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  currentPath === item.path
                    ? dark
                      ? 'border-white bg-[#F4F7F9] text-[#0B1F3A]'
                      : 'border-zinc-950 bg-zinc-950 text-white'
                    : dark
                      ? 'border-white/[0.08] bg-[#0B1C34] text-zinc-200'
                      : 'border-zinc-200 bg-[#EAF1F4] text-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            {authUser ? (
              <button
                type="button"
                onClick={() => handleLinkClick('/perfil')}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold cursor-pointer ${
                  dark ? 'border-white/[0.1] bg-[#0B1C34] text-cyan-300' : 'border-zinc-200 bg-white text-[#0B1F3A]'
                }`}
              >
                <UserRound className="h-3.5 w-3.5" />
                Mi cuenta
              </button>
            ) : (
              <a
                href="/crear-perfil?modo=ingresar"
                className={`flex-1 rounded-xl border py-2.5 text-center text-xs font-semibold ${
                  dark ? 'border-white/[0.1] bg-[#0B1C34] text-cyan-300' : 'border-zinc-200 bg-white text-[#0B1F3A]'
                }`}
              >
                Iniciar sesión
              </a>
            )}
            <a
              href="https://wa.me/34614143763"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0">
        <MotionScrollProgress />
      </div>
    </header>
  );
};
