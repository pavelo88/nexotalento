'use client';

import { useRouter } from 'next/navigation';
import { AdminPage } from '../../views/AdminPage';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);

  return <AdminPage onNavigate={handleNavigate} />;
}
