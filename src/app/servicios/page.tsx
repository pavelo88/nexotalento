'use client';

import { useRouter } from 'next/navigation';
import { ServiciosPage } from '../../views/ServiciosPage';
import { COMPANY_CONFIG } from '../../config/company';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);
  const handleOpenWhatsApp = () => {
    if (typeof window !== 'undefined') {
      window.open(COMPANY_CONFIG.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <ServiciosPage
      onNavigate={handleNavigate}
      onOpenAIAgent={handleOpenWhatsApp}
      onOpenJobSpecGenerator={handleOpenWhatsApp}
    />
  );
}
