'use client';

import { useRouter } from 'next/navigation';
import { PorQueElegirnosPage } from '../../views/PorQueElegirnosPage';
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

  return <PorQueElegirnosPage onNavigate={handleNavigate} onOpenAIAgent={handleOpenWhatsApp} />;
}
