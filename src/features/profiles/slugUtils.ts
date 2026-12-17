import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { RESERVED_PLATFORM_ROUTES } from './profileHost';
import { isDemoRecruiterSlug } from './demoRecruiterProfile';

export function normalizeProfileSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/gu, '_')
    .replace(/^[-_]+|[-_]+$/gu, '')
    .slice(0, 42);
}

export function validateProfileSlug(slug: string): string | null {
  if (!slug || slug.length < 3) {
    return 'El enlace debe tener al menos 3 caracteres (letras, números, guion o guion bajo).';
  }
  if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/u.test(slug)) {
    return 'Usa solo letras, números, guiones (-) o guion bajo (_).';
  }
  if (RESERVED_PLATFORM_ROUTES.has(slug) || isDemoRecruiterSlug(slug)) {
    return 'Ese nombre está reservado por Nexo Talento. Elige otro enlace personal.';
  }
  return null;
}

export async function resolveAvailableSlug(
  preferredSlug: string,
  ownerUid: string,
  savedSlug: string | null,
): Promise<{ slug: string | null; error: string | null }> {
  const clean = normalizeProfileSlug(preferredSlug);
  const validationError = validateProfileSlug(clean);
  if (validationError) {
    return { slug: null, error: validationError };
  }

  if (savedSlug && savedSlug === clean) {
    return { slug: clean, error: null };
  }

  try {
    const existing = await getDoc(doc(db, 'profiles', clean));
    if (!existing.exists()) {
      return { slug: clean, error: null };
    }
    const data = existing.data() as { ownerUid?: string };
    if (data.ownerUid === ownerUid) {
      return { slug: clean, error: null };
    }
    return {
      slug: null,
      error: `El enlace nexotalento.com/${clean} ya está en uso. Prueba añadiendo tu apellido o un número.`,
    };
  } catch {
    return { slug: clean, error: null };
  }
}
