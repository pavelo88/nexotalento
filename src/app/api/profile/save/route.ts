import { NextRequest, NextResponse } from 'next/server';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { getFirebaseAdminFirestore } from '../../../../server/firebase-admin';
import { checkRateLimit } from '../../../../server/api-helpers';
import { RESERVED_PLATFORM_ROUTES } from '../../../../features/profiles/profileHost';

export const runtime = 'nodejs';

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_THEME_BGS = new Set(['urban', 'corporate', 'editorial', 'nexo']);

async function uploadPhotoToStorage(uid: string, slug: string, dataUrl: string): Promise<string | null> {
  const match = dataUrl.match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  if (!match) return null;
  const contentType = match[1].toLowerCase();
  if (!ALLOWED_IMAGE_MIMES.has(contentType)) return null;

  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) return null;

  const bucketName =
    process.env.FIREBASE_STORAGE_BUCKET ||
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    process.env.VITE_FIREBASE_STORAGE_BUCKET;
  if (!bucketName) return null;

  const ext = contentType.split('/')[1]?.replace('jpeg', 'jpg') || 'png';
  const filePath = `usuarios/${slug}/perfil/foto-${slug}.${ext}`;
  const bucket = getStorage().bucket(bucketName);
  const file = bucket.file(filePath);
  await file.save(buffer, {
    metadata: { contentType, cacheControl: 'public, max-age=31536000' },
  });
  await file.makePublic().catch(() => {});
  return `https://storage.googleapis.com/${bucketName}/${filePath}`;
}

export async function POST(request: NextRequest) {
  try {
    const rateLimited = checkRateLimit(request, 'profile-save', 20, 60 * 1000);
    if (rateLimited) return rateLimited;

    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return NextResponse.json({ error: 'Sesión no autenticada.' }, { status: 401 });
    }

    // Inicializar Firebase Admin PRIMERO antes de usar getAuth() o getStorage()
    const db = getFirebaseAdminFirestore();
    const decoded = await getAuth().verifyIdToken(token);
    const uid = decoded.uid;

    const body = await request.json();
    const rawSlug = String(body.slug || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    if (!rawSlug || rawSlug.length < 3) {
      return NextResponse.json({ error: 'El enlace debe tener al menos 3 caracteres.' }, { status: 400 });
    }

    if (RESERVED_PLATFORM_ROUTES.has(rawSlug)) {
      return NextResponse.json(
        { error: 'Ese enlace está reservado por la plataforma. Elige otro nombre.' },
        { status: 400 }
      );
    }

    const existing = await db.collection('profiles').doc(rawSlug).get();
    if (existing.exists && existing.data()?.ownerUid && existing.data()?.ownerUid !== uid) {
      return NextResponse.json({ error: 'Ese enlace ya está ocupado por otro profesional.' }, { status: 409 });
    }

    let finalPhotoUrl: string | null | undefined = undefined;
    if (typeof body.photoUrl === 'string' && body.photoUrl.startsWith('data:image/')) {
      const mimeMatch = body.photoUrl.match(/^data:(image\/[a-z0-9.+-]+);base64,/i);
      const mime = mimeMatch?.[1]?.toLowerCase() || '';
      if (!ALLOWED_IMAGE_MIMES.has(mime)) {
        return NextResponse.json(
          { error: 'Formato de imagen no permitido. Usa JPG, PNG o WebP.' },
          { status: 400 }
        );
      }
      try {
        finalPhotoUrl = await uploadPhotoToStorage(String(uid), rawSlug, String(body.photoUrl));
      } catch (storageErr) {
        console.warn('[api/profile/save] Storage upload fallback:', storageErr);
        finalPhotoUrl = String(body.photoUrl).length < 400_000 ? String(body.photoUrl) : null;
      }
    } else if (typeof body.photoUrl === 'string' && body.photoUrl.startsWith('http')) {
      finalPhotoUrl = body.photoUrl;
    } else if (body.photoUrl === null) {
      finalPhotoUrl = null;
    }

    const profileData: Record<string, unknown> = {
      ownerUid: uid,
      slug: rawSlug,
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (body.name !== undefined) profileData.name = String(body.name || '').trim();
    if (body.headline !== undefined) profileData.headline = String(body.headline || '').trim();
    if (body.summary !== undefined) profileData.summary = String(body.summary || '').trim();
    if (finalPhotoUrl !== undefined) profileData.photoUrl = finalPhotoUrl;
    if (Array.isArray(body.specialties)) profileData.specialties = body.specialties.slice(0, 15);
    if (Array.isArray(body.experience)) profileData.experience = body.experience.slice(0, 10);
    if (Array.isArray(body.education)) profileData.education = body.education.slice(0, 10);
    if (body.published !== undefined || !existing.exists) {
      profileData.published = Boolean(body.published ?? true);
    }

    if (body.location !== undefined) {
      profileData.location = String(body.location || '').trim().slice(0, 120);
    }
    if (body.phone !== undefined) {
      profileData.phone = String(body.phone || '').trim().slice(0, 40);
    }
    if (body.contactEmail !== undefined) {
      profileData.contactEmail = String(body.contactEmail || '').trim().slice(0, 160);
    }
    if (Array.isArray(body.links)) {
      profileData.links = body.links
        .slice(0, 8)
        .filter((l: unknown): l is { label: string; url: string } => Boolean(l && typeof l === 'object'))
        .map((l: { label?: unknown; url?: unknown }) => ({
          label: String(l.label || 'Enlace').trim().slice(0, 60),
          url: String(l.url || '').trim().slice(0, 300),
        }))
        .filter((l: { url: string }) => /^https?:\/\//i.test(l.url));
    }
    if (typeof body.themeBg === 'string' && ALLOWED_THEME_BGS.has(body.themeBg)) {
      profileData.themeBg = body.themeBg;
    }

    await db.collection('profiles').doc(rawSlug).set(profileData, { merge: true });

    // Marcar usuario verificado/activo si ya se publicó
    if (profileData.published) {
      await db.collection('users').doc(String(uid)).set(
        { status: 'active', emailVerified: true, updatedAt: FieldValue.serverTimestamp() },
        { merge: true }
      ).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      slug: rawSlug,
      photoUrl: finalPhotoUrl ?? existing.data()?.photoUrl ?? null,
    });
  } catch (error) {
    console.error('[api/profile/save] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'No se pudo guardar el perfil en el servidor.' },
      { status: 500 }
    );
  }
}
