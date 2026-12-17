'use client';

import { useRouter } from 'next/navigation';
import { JobhuntingPage } from '../../views/JobhuntingPage';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);

  return (
    <JobhuntingPage
      onNavigate={handleNavigate}
      onOpenCVAnalyzer={() => router.push('/crear-perfil')}
    />
  );
}
