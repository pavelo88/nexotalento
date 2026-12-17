'use client';

import { useRouter } from 'next/navigation';
import { MyProfilePage } from '../../views/MyProfilePage';
import { PageRoute } from '../../types';

export default function Page() {
  const router = useRouter();
  const handleNavigate = (path: PageRoute) => router.push(path);

  return <MyProfilePage onNavigate={handleNavigate} />;
}
