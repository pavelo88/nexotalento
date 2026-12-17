import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import type { JobPosition } from '../../types';
import { getDemoRecruiterProfile, isDemoRecruiterSlug } from './demoRecruiterProfile';

export type PortfolioThemeBg = 'urban' | 'corporate' | 'editorial' | 'nexo';
export type PdfTheme = 'navy' | 'emerald' | 'charcoal' | 'terracotta';

export interface PublicProfile {
  slug: string;
  ownerUid?: string;
  name: string;
  headline?: string;
  summary?: string;
  photoUrl?: string;
  location?: string;
  phone?: string;
  contactEmail?: string;
  themeBg?: PortfolioThemeBg;
  customBgUrl?: string;
  pdfTheme?: PdfTheme;
  specialties?: string[];
  experience?: Array<{ role: string; company?: string; period?: string; description?: string }>;
  education?: Array<{ title: string; institution?: string; period?: string; details?: string }>;
  references?: Array<{ name: string; role?: string; organization?: string; contact?: string }>;
  links?: Array<{ label: string; url: string }>;
  published?: boolean;
  isRecruiterPortal?: boolean;
  isShowcaseDemo?: boolean;
  availabilityBadge?: string;
  metrics?: Array<{ value: string; label: string }>;
  selectionMethodology?: Array<{ step: string; title: string; description: string }>;
  managedVacancies?: JobPosition[];
}

export async function getPublicProfile(slug: string): Promise<PublicProfile | null> {
  const normalized = slug.trim().toLowerCase();

  try {
    const snapshot = await getDoc(doc(db, 'profiles', normalized));
    if (snapshot.exists()) {
      const profile = snapshot.data() as PublicProfile;
      if (profile.published === true) {
        return { ...profile, slug: normalized };
      }
    }
  } catch {
    // Fallback to showcase demo if Firestore is unreachable for demo slugs
  }

  if (isDemoRecruiterSlug(normalized)) {
    return getDemoRecruiterProfile(normalized);
  }

  return null;
}
