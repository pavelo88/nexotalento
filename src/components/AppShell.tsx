'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeProvider } from '../context/ThemeContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { NexoFloatingMenu } from './NexoFloatingMenu';
import { MobileActionBar } from './navigation/MobileActionBar';
import { AnalyticsConsent } from './analytics/AnalyticsConsent';
import { COMPANY_CONFIG } from '../config/company';
import { PageRoute } from '../types';

const KNOWN_ROUTES = new Set<string>([
  '/',
  '/servicios',
  '/por-que-elegirnos',
  '/testimonios',
  '/seleccion-de-personal',
  '/contacto',
  '/vacantes',
  '/jobhunting',
  '/crear-perfil',
  '/perfil',
  '/guia-salarial',
  '/calculadora-roi',
  '/blog',
  '/admin',
  '/privacidad',
  '/terminos',
  '/reembolsos',
]);

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const isPublicPortfolio =
    pathname !== '/' && !KNOWN_ROUTES.has(pathname) && !pathname.startsWith('/admin');
  const isAdmin = pathname.startsWith('/admin');
  const currentPath = (KNOWN_ROUTES.has(pathname) ? pathname : '/') as PageRoute;

  const handleNavigate = (path: PageRoute) => {
    router.push(path);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenWhatsApp = () => {
    if (typeof window !== 'undefined') {
      window.open(COMPANY_CONFIG.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <ThemeProvider>
      {!isPublicPortfolio && !isAdmin && (
        <Navbar
          currentPath={currentPath}
          onNavigate={handleNavigate}
          onOpenAIAgent={handleOpenWhatsApp}
          onOpenCVAnalyzer={() => setCvModalOpen(true)}
          onOpenJobSpecGenerator={handleOpenWhatsApp}
          onOpenConcierge={handleOpenWhatsApp}
        />
      )}

      <main className={!isAdmin && !isPublicPortfolio ? 'pb-20 md:pb-0' : undefined}>
        {children}
      </main>

      {!isPublicPortfolio && !isAdmin && (
        <Footer
          onNavigate={handleNavigate}
          onOpenAIAgent={handleOpenWhatsApp}
          onOpenCVAnalyzer={() => setCvModalOpen(true)}
        />
      )}

      {/* Botón flotante WhatsApp (Desktop) */}
      {!isPublicPortfolio && !isAdmin && (
        <NexoFloatingMenu onNavigateToContact={() => handleNavigate('/contacto')} />
      )}

      {/* Barra inferior estilo app móvil (Solo < md) */}
      {!isPublicPortfolio && !isAdmin && (
        <MobileActionBar currentPath={currentPath} onNavigate={handleNavigate} />
      )}

      {!isAdmin && <AnalyticsConsent />}
      {cvModalOpen && <span className="sr-only" />}
    </ThemeProvider>
  );
};
