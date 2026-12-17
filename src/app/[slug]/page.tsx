'use client';

import { useParams } from 'next/navigation';
import { PublicProfilePage } from '../../views/PublicProfilePage';

export default function Page() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug || '';

  return <PublicProfilePage slug={slug} />;
}
