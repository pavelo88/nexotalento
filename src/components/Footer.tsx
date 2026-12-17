import React from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { useTheme } from '../context/ThemeContext';
import { MessageSquare } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface FooterProps {
  onNavigate?: (path: PageRoute) => void;
  onOpenAIAgent: (agentType?: 'headhunter' | 'evaluator' | 'salary' | 'advisor') => void;
  onOpenCVAnalyzer: () => void;
  onOpenConcierge?: () => void;
  hideTopBanner?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const dark = theme === 'dark';

  const handleNav = (path: PageRoute) => {
    if (onNavigate) {
      onNavigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="site-footer"
      className="border-t border-zinc-200/90 bg-[#F8FAFA] text-xs text-zinc-600 transition-colors dark:border-[#94C5DC]/15 dark:bg-[#061224] dark:text-zinc-400"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 md:pb-7 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="text-left focus:outline-none cursor-pointer"
            >
              <Logo size="sm" showText={true} showSubtitle={false} forceDark={dark} />
            </button>
            <span className="hidden h-4 w-px bg-zinc-300 dark:bg-zinc-800 sm:block" />
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {COMPANY_CONFIG.addresses.madrid.full} · {COMPANY_CONFIG.phoneDisplay} ·{' '}
              <span>{COMPANY_CONFIG.emailUser}</span>
              <span>&#64;</span>
              <span>{COMPANY_CONFIG.emailDomain}</span>
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium">
            <a href="/nombre_recluta" className="hover:text-[#0B1F3A] dark:hover:text-white">
              /nombre_recluta
            </a>
            <button type="button" onClick={() => handleNav('/servicios')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Servicios
            </button>
            <button type="button" onClick={() => handleNav('/vacantes')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Vacantes
            </button>
            <button type="button" onClick={() => handleNav('/crear-perfil')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Crear perfil
            </button>
            <button type="button" onClick={() => handleNav('/contacto')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Contacto
            </button>
            <a
              href={COMPANY_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#008C7E] hover:underline dark:text-emerald-400"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-zinc-200/80 pt-4 text-[11px] text-zinc-500 dark:border-[#94C5DC]/15 sm:flex-row">
          <p>© {new Date().getFullYear()} Nexo Talento Consultores S.L. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => handleNav('/blog')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Blog
            </button>
            <button type="button" onClick={() => handleNav('/guia-salarial')} className="hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer">
              Guía Salarial
            </button>
            <a href="/privacidad" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Privacidad
            </a>
            <a href="/terminos" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Términos
            </a>
            <a href="/reembolsos" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Reembolsos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
