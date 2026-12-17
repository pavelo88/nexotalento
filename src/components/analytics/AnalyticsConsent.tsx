'use client';

import { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { trackEvent, trackOperationalEvent } from '../../lib/tracking';

const CONSENT_KEY = 'nexo-analytics-consent';
const GTM_ID = 'GTM-PX6M5QSS';
const GA4_ID = 'G-T4ZC2SJXHS';

export function hasAnalyticsConsent(): boolean {
  return typeof window !== 'undefined' && window.localStorage.getItem(CONSENT_KEY) === 'granted';
}

function loadAnalyticsTags() {
  if (document.getElementById('nexo-gtm-script')) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true });

  const gtag = document.createElement('script');
  gtag.id = 'nexo-ga4-script';
  gtag.async = true;
  gtag.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(gtag);

  const gtm = document.createElement('script');
  gtm.id = 'nexo-gtm-script';
  gtm.async = true;
  gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(gtm);
}

export function AnalyticsConsent() {
  const [choice, setChoice] = useState<'unknown' | 'granted' | 'denied'>('unknown');

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'granted') {
      setChoice('granted');
      loadAnalyticsTags();
    } else if (saved === 'denied') {
      setChoice('denied');
    }
  }, []);

  const accept = () => {
    window.localStorage.setItem(CONSENT_KEY, 'granted');
    setChoice('granted');
    loadAnalyticsTags();
    trackEvent({ eventName: 'analytics_consent_granted', category: 'Consentimiento', label: 'Banner de cookies' });
  };

  const reject = () => {
    window.localStorage.setItem(CONSENT_KEY, 'denied');
    setChoice('denied');
    trackOperationalEvent({ eventName: 'analytics_consent_denied', category: 'Consentimiento', label: 'Banner de cookies' });
  };

  if (choice !== 'unknown') return null;

  return (
    <aside
      aria-label="Preferencias de cookies y medición"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-zinc-200/90 bg-white/95 px-4 py-3 text-zinc-900 shadow-[0_-8px_30px_rgba(10,10,12,0.06)] backdrop-blur-xl dark:border-[#94C5DC]/15 dark:bg-[#0B1C34]/95 dark:text-[#F1F6FA]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:px-2 lg:px-4">
        <div className="flex items-start gap-2.5 sm:items-center">
          <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 sm:mt-0" />
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
            <strong className="font-semibold text-[#0B1F3A] dark:text-white">Cookies y medición:</strong>{' '}
            usamos métricas anónimas para mejorar Nexo Talento. Con tu permiso activamos Google Analytics; nunca enviamos tus datos de contacto.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          <button
            type="button"
            onClick={reject}
            className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 active:scale-95 dark:border-white/[0.1] dark:bg-[#102542] dark:text-zinc-300 dark:hover:bg-white/[0.08] cursor-pointer"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={accept}
            className="nexo-primary-button rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
          >
            Aceptar
          </button>
        </div>
      </div>
    </aside>
  );
}
