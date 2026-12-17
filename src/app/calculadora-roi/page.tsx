'use client';

import { useRouter } from 'next/navigation';
import { CalculadoraRoiPage } from '../../views/CalculadoraRoiPage';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);

  return <CalculadoraRoiPage onNavigate={handleNavigate} />;
}
