'use client';

import { useRouter } from 'next/navigation';
import { VacantesPage } from '../../views/VacantesPage';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);

  return (
    <VacantesPage
      onNavigate={handleNavigate}
      onOpenCVAnalyzer={() => router.push('/crear-perfil')}
    />
  );
}
