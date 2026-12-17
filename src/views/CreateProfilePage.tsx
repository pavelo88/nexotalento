import React, { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, sendEmailVerification } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, query, where } from 'firebase/firestore';
import {
  ArrowRight,
  CheckCircle2,
  FileImage,
  FileText,
  ImagePlus,
  LoaderCircle,
  Mic,
  MicOff,
  Sparkles,
  Upload,
  UserRound,
  WandSparkles,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { auth, db } from '../lib/firebase';
import { AccountSetupCard } from '../components/profile/AccountSetupCard';
import { ProfileDraftReview } from '../components/profile/ProfileDraftReview';
import { allowedCvTypes, cvExtension, formatBytes, maxCvBytes, readCvBase64 } from '../features/profiles/profileFileUtils';
import type { PdfTheme, PortfolioThemeBg } from '../features/profiles/publicProfile';
import { normalizeProfileSlug, resolveAvailableSlug } from '../features/profiles/slugUtils';
import { downloadProfilePdf, generateProfilePdf, type GenericProfile, type ProfilePdfOptions } from '../utils/profilePdfGenerator';

type CreationMode = 'choose' | 'manual' | 'upload';
type DictationField = 'summary' | 'experience' | 'education' | 'references';

interface DraftResult {
  name: string;
  headline: string;
  summary: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function splitEducationAndReferences(rawEducation: string, rawReferences = ''): { education: string; references: string } {
  const edu = (rawEducation || '').trim();
  const ref = (rawReferences || '').trim();
  const match = edu.match(/(?:^|\n)\s*REFERENCIAS(?:\s+PERSONALES|\s+LABORALES|\s+PROFESIONALES)?\s*:?\s*([\s\S]*)$/iu);
  if (!match) return { education: edu, references: ref };
  const cleanedEdu = edu.slice(0, match.index).trim();
  const extractedRef = (match[1] || '').trim();
  return {
    education: cleanedEdu,
    references: ref || extractedRef,
  };
}

function parseReferencesText(text: string): Array<{ name: string; contact?: string }> {
  return text
    .split(/\n+/u)
    .map((line) => line.replace(/^[\s•·\-]+/u, '').trim())
    .filter(Boolean)
    .slice(0, 10)
    .map((line) => {
      const parts = line.split(/\s*[|–—-]\s*/u).map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return { name: parts[0], contact: parts.slice(1).join(' · ') };
      }
      return { name: line };
    });
}

function formatReferencesToText(refs: unknown): string {
  if (typeof refs === 'string') return refs.trim();
  if (!Array.isArray(refs)) return '';
  return refs
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (!item || typeof item !== 'object') return '';
      const r = item as { name?: string; role?: string; organization?: string; contact?: string };
      return [r.name, r.role, r.organization, r.contact].filter(Boolean).join(' - ');
    })
    .filter(Boolean)
    .join('\n');
}

export const CreateProfilePage: React.FC = () => {
  const { theme } = useTheme();
  const cvInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const [mode, setMode] = useState<CreationMode>('choose');
  const [accountReady, setAccountReady] = useState(Boolean(auth.currentUser));
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDraggingCv, setIsDraggingCv] = useState(false);
  const [cvError, setCvError] = useState('');
  const [generationError, setGenerationError] = useState('');
  const [isReadingCv, setIsReadingCv] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isPreviewingPdf, setIsPreviewingPdf] = useState(false);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<string | null>(null);
  const [emailVerificationPending, setEmailVerificationPending] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [customSlug, setCustomSlug] = useState('');
  const [savedPhotoUrl, setSavedPhotoUrl] = useState<string | null>(null);
  const [pdfTheme, setPdfTheme] = useState<PdfTheme>('navy');
  const [themeBg, setThemeBg] = useState<PortfolioThemeBg>('nexo');
  const [customBgPreview, setCustomBgPreview] = useState<string | null>(null);
  const [savedCustomBgUrl, setSavedCustomBgUrl] = useState<string | null>(null);
  const [listeningField, setListeningField] = useState<DictationField | null>(null);
  const [draft, setDraft] = useState<DraftResult | null>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    headline: '',
    summary: '',
    experience: '',
    education: '',
    references: '',
    skills: '',
  });

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
    };
  }, [pdfPreviewUrl]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAccountReady(Boolean(user));
      setProfileLoaded(false);
      if (!user) {
        setEmailVerificationPending(false);
        return;
      }
      if (user.email) updateForm('email', user.email);

      if (user.emailVerified) {
        setEmailVerificationPending(false);
      } else {
        getDoc(doc(db, 'users', user.uid))
          .then((userSnap) => {
            const userData = userSnap.data();
            const isVerifiedInDoc =
              userData?.emailVerified === true ||
              userData?.status === 'active' ||
              userData?.status === 'verified';
            setEmailVerificationPending(!isVerifiedInDoc);
          })
          .catch(() => setEmailVerificationPending(true));
      }

      getDocs(query(collection(db, 'profiles'), where('ownerUid', '==', user.uid), limit(1))).then((snapshot) => {
        const saved = snapshot.docs[0];
        const existing = saved?.data();
        setProfileLoaded(true);
        if (!existing) return;
        setSavedSlug(saved.id);
        setCustomSlug(saved.id);
        setSavedPhotoUrl(existing.photoUrl || null);
        setPhotoPreview(existing.photoUrl || null);
        if (existing.pdfTheme) setPdfTheme(existing.pdfTheme as PdfTheme);
        if (existing.themeBg) setThemeBg(existing.themeBg as PortfolioThemeBg);
        if (existing.customBgUrl) {
          setSavedCustomBgUrl(existing.customBgUrl);
          setCustomBgPreview(existing.customBgUrl);
        }
        const linkedinLink = Array.isArray(existing.links)
          ? existing.links.find((l: { label?: string; url?: string }) => /linkedin/i.test(`${l.label || ''} ${l.url || ''}`))?.url || ''
          : '';
        const { education: cleanEdu, references: cleanRef } = splitEducationAndReferences(
          existing.education?.[0]?.details || '',
          formatReferencesToText(existing.references)
        );
        setForm((current) => ({
          ...current,
          name: existing.name || current.name,
          email: existing.contactEmail || current.email,
          phone: existing.phone || current.phone,
          location: existing.location || current.location,
          linkedin: linkedinLink || current.linkedin,
          headline: existing.headline || current.headline,
          summary: existing.summary || current.summary,
          experience: existing.experience?.[0]?.description || '',
          education: cleanEdu,
          references: cleanRef,
          skills: Array.isArray(existing.specialties) ? existing.specialties.join(', ') : current.skills,
        }));
        setDraft({ name: existing.name || '', headline: existing.headline || '', summary: existing.summary || '' });
        setMode('manual');
        setPublishStatus('Recuperamos tu perfil guardado. Puedes editarlo y volver a publicarlo.');
      }).catch(() => setPublishStatus('No pudimos recuperar tu perfil. Inténtalo nuevamente antes de editarlo.'));
    });
    return unsubscribe;
  }, []);

  const isDark = theme === 'dark';
  const surface = `card-spring-hover backdrop-blur-2xl shadow-[0_24px_70px_rgba(15,23,42,0.14)] ${isDark ? 'bg-slate-900/55 border-white/10' : 'bg-white/45 border-white/80'}`;
  const muted = isDark ? 'text-slate-400' : 'text-slate-600';
  const input = isDark
    ? 'bg-slate-950 border-slate-700 text-white placeholder:text-slate-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const selectCv = (file: File | null) => {
    if (file && (!cvExtension.test(file.name) || !file.size)) {
      setCvError(file.size ? 'Selecciona un PDF, DOC, DOCX, JPG, PNG o WEBP.' : 'El archivo está vacío. Elige otro archivo.');
      return;
    }
    if (file && file.size > maxCvBytes) {
      setCvError('El archivo supera el límite de 3,5 MB. Elige una versión más ligera.');
      return;
    }
    setCvError('');
    setGenerationError('');
    setCvFile(file);
    setDraft(null);
  };

  const handleCvChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (file && !isGenerating) selectCv(file);
  };

  const handleCvDragEnter = (event: React.DragEvent) => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dragDepth.current += 1;
    setIsDraggingCv(true);
  };

  const handleCvDragLeave = () => {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (!dragDepth.current) setIsDraggingCv(false);
  };
  const handleCvDrop = (event: React.DragEvent) => {
    event.preventDefault();
    dragDepth.current = 0;
    setIsDraggingCv(false);
    if (isGenerating) return;
    const { files } = event.dataTransfer;
    if (files.length > 1) setCvError('Suelta un solo CV a la vez.');
    else if (files[0]) selectCv(files[0]);
  };

  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  const selectPhotoFile = (file: File | null) => {
    if (!file || !file.type.startsWith('image/')) return;
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    selectPhotoFile(event.target.files?.[0] ?? null);
    event.currentTarget.value = '';
  };

  const handlePhotoDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDraggingPhoto(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    selectPhotoFile(file);
  };

  const toggleDictation = (field: DictationField) => {
    if (typeof window === 'undefined') return;
    if (listeningField === field) {
      recognitionRef.current?.stop();
      setListeningField(null);
      return;
    }
    recognitionRef.current?.stop();
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => BrowserSpeechRecognition; webkitSpeechRecognition?: new () => BrowserSpeechRecognition })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => BrowserSpeechRecognition }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setGenerationError('Tu navegador no soporta dictado por voz. Prueba con Chrome o Edge.');
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = 'es-ES';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = Array.from({ length: event.results.length }, (_, i) => event.results[i]?.[0]?.transcript || '')
        .join(' ')
        .trim();
      if (!transcript) return;
      setForm((current) => ({
        ...current,
        [field]: current[field] ? `${current[field].trim()} ${transcript}` : transcript,
      }));
    };
    recognition.onerror = () => setListeningField(null);
    recognition.onend = () => setListeningField(null);
    recognitionRef.current = recognition;
    setListeningField(field);
    recognition.start();
  };

  const handleCustomBgUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setCustomBgPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCustomBg = () => {
    setCustomBgPreview(null);
    setSavedCustomBgUrl(null);
  };

  const buildLinksPayload = (linkedinValue: string) => {
    const cleanUrl = linkedinValue.trim();
    if (!cleanUrl) return [];
    const normalizedUrl = /^https?:\/\//i.test(cleanUrl) ? cleanUrl : `https://${cleanUrl}`;
    return [{ label: 'LinkedIn', url: normalizedUrl }];
  };

  const publishProfile = async () => {
    const user = auth.currentUser;
    if (!user || !draft || isPublishing) return;
    if (!profileLoaded) { setPublishStatus('Espera a que se recupere tu perfil o recarga la página antes de publicar.'); return; }
    setIsPublishing(true);
    setPublishStatus(null);
    try {
      await user.reload().catch(() => {});
      const preferred = customSlug || draft.name || form.name;
      const { slug, error: slugError } = await resolveAvailableSlug(preferred, user.uid, savedSlug);
      if (slugError || !slug) throw new Error(slugError || 'Necesitamos un nombre válido para tu enlace público.');

      const { education: cleanEdu, references: cleanRef } = splitEducationAndReferences(form.education, form.references);
      const idToken = await user.getIdToken();
      const saveRes = await fetch('/api/profile/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          slug,
          name: draft.name || form.name,
          headline: draft.headline || form.headline,
          summary: draft.summary || form.summary,
          photoUrl: photoPreview || savedPhotoUrl || null,
          phone: form.phone,
          location: form.location,
          contactEmail: form.email,
          links: buildLinksPayload(form.linkedin),
          specialties: form.skills.split(/[•,\n]/u).map((item) => item.replace(/^[\s•·\-]+/u, '').trim()).filter(Boolean).slice(0, 12),
          experience: form.experience ? [{ role: 'Experiencia profesional', description: form.experience }] : [],
          education: cleanEdu ? [{ title: 'Formación académica', details: cleanEdu }] : [],
          references: parseReferencesText(cleanRef),
          themeBg,
          customBgUrl: customBgPreview ?? savedCustomBgUrl ?? null,
          pdfTheme,
          published: true,
        }),
      });
      const saveJson = await saveRes.json().catch(() => ({}));
      if (!saveRes.ok) {
        throw new Error(saveJson.error || 'No se pudo guardar el perfil en el servidor.');
      }

      setSavedSlug(slug);
      setCustomSlug(slug);
      if (saveJson.photoUrl) {
        setSavedPhotoUrl(saveJson.photoUrl);
        setPhotoPreview(saveJson.photoUrl);
      }
      if (saveJson.customBgUrl !== undefined) {
        setSavedCustomBgUrl(saveJson.customBgUrl);
        setCustomBgPreview(saveJson.customBgUrl);
      }
      const baseOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://www.nexotalento.com';
      setPublishStatus(`Perfil publicado: ${baseOrigin}/${slug}`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : '';
      setPublishStatus(msg || 'No se pudo publicar el perfil. Revisa los archivos e inténtalo de nuevo.');
    } finally {
      setIsPublishing(false);
    }
  };

  const resendVerification = async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      const settings = typeof window !== 'undefined'
        ? { url: `${window.location.origin}/crear-perfil?modo=ingresar`, handleCodeInApp: false }
        : undefined;
      await sendEmailVerification(user, settings);
      setPublishStatus(`Correo de verificación reenviado a ${user.email || 'tu correo'}. Revisa también Spam o Promociones.`);
    } catch {
      setPublishStatus('No pudimos reenviar el correo. Inténtalo nuevamente más tarde.');
    }
  };

  const refreshVerification = async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await user.reload();
    } catch {
      /* Ignorar DB_TIMEOUT transitorio de IndexedDB y verificar en Firestore */
    }
    let verified = Boolean(auth.currentUser?.emailVerified);
    if (!verified) {
      const userSnap = await getDoc(doc(db, 'users', user.uid)).catch(() => null);
      const userData = userSnap?.data();
      if (userData?.emailVerified === true || userData?.status === 'verified' || userData?.status === 'active') {
        verified = true;
      }
    }
    setEmailVerificationPending(!verified);
    setPublishStatus(verified ? 'Correo verificado. Ya puedes publicar tu perfil.' : 'Aún no aparece la verificación. Revisa Spam o Promociones y vuelve a intentarlo.');
  };

  const removePhoto = () => {
    if (photoPreview?.startsWith('blob:')) URL.revokeObjectURL(photoPreview);
    setPhotoFile(null);
    setPhotoPreview(null);
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const generateDraft = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isGenerating) return;

    const sourceFile = mode === 'upload' ? cvFile : null;
    const name = form.name.trim();
    setGenerationError('');
    setDraft(null);
    if (!sourceFile && !name) {
      setGenerationError('Escribe tu nombre o adjunta un CV para preparar el perfil.');
      return;
    }

    setIsGenerating(true);
    const formText = [
      name,
      form.headline,
      form.summary,
      form.experience,
      form.education,
      form.references,
      form.skills,
    ].filter(Boolean).join('\n');
    try {
      let sourceBase64 = '';
      let sourceText = formText;
      let sourceMimeType = '';
      if (sourceFile) {
        if (/\.doc$/i.test(sourceFile.name)) {
          setGenerationError('Guarda el DOC como DOCX o PDF y vuelve a adjuntarlo para analizarlo.');
          return;
        }
        setIsReadingCv(true);
        try {
          sourceBase64 = await readCvBase64(sourceFile);
          sourceMimeType = sourceFile.type || (/\.(jpe?g|png|webp)$/i.test(sourceFile.name) ? 'image/jpeg' : 'application/octet-stream');
        } catch {
          setGenerationError('No se pudo leer el CV. Elige otro archivo o quita el adjunto y pega el texto.');
          return;
        } finally {
          setIsReadingCv(false);
        }
      }

      if (!sourceBase64 && sourceText.trim().length < 20) {
        setGenerationError('Añade más información, por ejemplo tu experiencia o tu titular profesional.');
        return;
      }
      const response = await fetch('/api/analyze-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(45_000),
        body: JSON.stringify({
          targetRole: form.headline,
          ...(sourceBase64 ? { sourceFile: { base64: sourceBase64, mimeType: sourceMimeType, fileName: sourceFile?.name } } : { cvText: sourceText.slice(0, 8000) }),
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        if (response.status === 429) {
          setGenerationError('Hay demasiadas solicitudes. Espera un momento y vuelve a intentarlo.');
        } else {
          const errorDetail = typeof result?.error === 'string'
            ? result.error : 'Vuelve a intentarlo.';
          setGenerationError(`El análisis falló (HTTP ${response.status}). ${errorDetail}`);
        }
        return;
      }
      if (typeof result?.executiveSummary !== 'string' || !result.executiveSummary.trim()) {
        setGenerationError('El servicio devolvió una respuesta incompleta. Vuelve a intentarlo.');
        return;
      }
      const candidateName = typeof result.candidateName === 'string' ? result.candidateName.trim() : '';
      const analyzedName = /^candidato\s+(evaluado|analizado)$/iu.test(candidateName) ? '' : candidateName;
      if (!name && !analyzedName) {
        setGenerationError('El análisis no pudo identificar tu nombre. Escríbelo para preparar el borrador.');
        return;
      }
      const generatedHeadline = typeof result.headline === 'string' && result.headline.trim()
        ? result.headline.trim()
        : typeof result.recommendedRoles?.[0] === 'string' ? result.recommendedRoles[0] : '';
      const generatedSummary = result.executiveSummary.trim();
      const extractedPhoto = typeof result.photoDataUrl === 'string' && result.photoDataUrl.startsWith('data:image/') ? result.photoDataUrl : '';
      if (extractedPhoto && !photoFile) setPhotoPreview(extractedPhoto);

      const rawEduFromResult = typeof result.education === 'string' ? result.education : '';
      const rawRefFromResult = typeof result.references === 'string' ? result.references : formatReferencesToText(result.references);
      const { education: cleanedEdu, references: cleanedRef } = splitEducationAndReferences(
        form.education || rawEduFromResult,
        form.references || rawRefFromResult
      );
      const extractedPhone = typeof result.contact?.phone === 'string' ? result.contact.phone.trim() : '';
      const extractedLocation = typeof result.contact?.location === 'string' ? result.contact.location.trim() : '';
      const extractedLinkedin =
        (typeof result.contact?.linkedin === 'string' && result.contact.linkedin.trim()) ||
        (typeof result.contact?.website === 'string' && /linkedin/i.test(result.contact.website) ? result.contact.website.trim() : '');

      const nextEmail = form.email || result.contact?.email || '';
      const nextPhone = form.phone || extractedPhone;
      const nextLocation = form.location || extractedLocation;
      const nextLinkedin = form.linkedin || extractedLinkedin;
      const nextExperience = form.experience || (typeof result.experience === 'string' ? result.experience : '');
      const nextSkills = form.skills || (typeof result.skills === 'string' ? result.skills : '');

      setForm((current) => ({
        ...current,
        name: sourceFile && analyzedName ? analyzedName : current.name,
        email: current.email || result.contact?.email || '',
        phone: current.phone || extractedPhone,
        location: current.location || extractedLocation,
        linkedin: current.linkedin || extractedLinkedin,
        headline: current.headline || generatedHeadline,
        summary: current.summary || generatedSummary,
        experience: current.experience || (typeof result.experience === 'string' ? result.experience : ''),
        education: cleanedEdu,
        references: cleanedRef,
        skills: current.skills || (typeof result.skills === 'string' ? result.skills : ''),
      }));
      const draftName = sourceFile && analyzedName ? analyzedName : name || analyzedName;
      const nameParts = draftName.trim().split(/\s+/);
      const shortSlug = nameParts.length >= 3
        ? normalizeProfileSlug(`${nameParts[0]}_${nameParts[2]}`)
        : normalizeProfileSlug(draftName);
      const targetSlug = customSlug || savedSlug || shortSlug;
      setCustomSlug(targetSlug);
      setDraft({
        name: draftName,
        headline: form.headline || generatedHeadline || 'Profesional en desarrollo',
        summary: generatedSummary,
      });

      // Auto-guardar borrador en Firebase inmediatamente al pulsar "Preparar mi perfil"
      const currentUser = auth.currentUser;
      if (currentUser && targetSlug) {
        currentUser.getIdToken().then((idToken) =>
          fetch('/api/profile/save', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({
              slug: targetSlug,
              name: draftName,
              headline: form.headline || generatedHeadline || 'Profesional en desarrollo',
              summary: generatedSummary,
              photoUrl: extractedPhoto || photoPreview || savedPhotoUrl || null,
              phone: nextPhone,
              location: nextLocation,
              contactEmail: nextEmail,
              links: buildLinksPayload(nextLinkedin),
              specialties: nextSkills
                .split(/[•,\n]/u)
                .map((item: string) => item.replace(/^[\s•·\-]+/u, '').trim())
                .filter(Boolean)
                .slice(0, 12),
              experience: nextExperience
                ? [{ role: 'Experiencia profesional', description: nextExperience }]
                : [],
              education: cleanedEdu
                ? [{ title: 'Formación académica', details: cleanedEdu }]
                : [],
              references: parseReferencesText(cleanedRef),
              themeBg,
              customBgUrl: customBgPreview ?? savedCustomBgUrl ?? null,
              pdfTheme,
              published: false,
            }),
          })
            .then((res) => {
              if (res.ok) {
                setSavedSlug(targetSlug);
                setPublishStatus('Borrador guardado automáticamente en Firebase. Cuando quieras, pulsa "Publicar en Nexo".');
              }
            })
            .catch(() => {})
        ).catch(() => {});
      }
    } catch (error) {
      setGenerationError(error instanceof DOMException && error.name === 'TimeoutError'
        ? 'El análisis tardó demasiado. Vuelve a intentarlo.'
        : 'No se pudo conectar con el servicio de análisis. Vuelve a intentarlo.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!accountReady) {
    return (
      <AccountSetupCard
        isDark={isDark}
        surface={surface}
        input={input}
        muted={muted}
        onSuccess={(name, email) => {
          setForm((current) => ({ ...current, name, email }));
          setAccountReady(true);
        }}
      />
    );
  }

  const buildPdfProfile = (): GenericProfile => {
    const { education: cleanEdu, references: cleanRef } = splitEducationAndReferences(form.education, form.references);
    return {
      name: draft?.name || form.name,
      title: draft?.headline || form.headline,
      summary: draft?.summary || form.summary,
      photo: photoPreview || undefined,
      contact: {
        email: form.email || undefined,
        phone: form.phone || undefined,
        location: form.location || undefined,
        website: form.linkedin || undefined,
      },
      specialties: form.skills
        .split(/[•,\n]/u)
        .map((item) => item.replace(/^[\s•·\-]+/u, '').trim())
        .filter(Boolean)
        .slice(0, 12),
      experience: form.experience ? [{ role: 'Experiencia profesional', description: form.experience }] : [],
      education: cleanEdu ? [{ title: 'Formación académica', details: cleanEdu }] : [],
      references: parseReferencesText(cleanRef),
      links: buildLinksPayload(form.linkedin),
    };
  };

  const handlePdfPreview = async () => {
    if (!draft || isPreviewingPdf) return;
    setIsPreviewingPdf(true);
    setPdfStatus(null);
    try {
      const profile = buildPdfProfile();
      const docPdf = await generateProfilePdf(profile);
      const blob = docPdf.output('blob');
      if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
      setPdfPreviewUrl(URL.createObjectURL(blob));
    } catch {
      setPdfStatus('No se pudo cargar la vista previa del PDF.');
    } finally {
      setIsPreviewingPdf(false);
    }
  };

  const handlePdfDownload = async () => {
    if (!draft || isGeneratingPdf) return;

    const profile = buildPdfProfile();
    setIsGeneratingPdf(true);
    setPdfStatus(null);
    try {
      const options = { fileName: `${profile.name}-perfil-profesional`, theme: pdfTheme } as ProfilePdfOptions;
      await downloadProfilePdf(profile, options);
      setPdfStatus('PDF generado correctamente.');
    } catch {
      setPdfStatus('No se pudo generar el PDF. Revisa los datos e inténtalo de nuevo.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className={`min-h-screen pt-24 pb-12 ${isDark ? 'bg-[#061224] text-[#F1F6FA]' : 'bg-[#FAF8F4] text-[#0B1F3A]'}`}>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#009E97]/10 border border-[#009E97]/25 text-[#007A74] dark:text-[#7CE8E1] text-xs font-bold uppercase tracking-wider">
            <WandSparkles className="w-3.5 h-3.5" /> Nexo Talento Studio
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            {savedSlug ? 'Edita tu perfil profesional' : 'Convierte tu trayectoria en un perfil profesional'}
          </h1>
          <p className={`mt-3 text-base sm:text-lg leading-relaxed ${muted}`}>
            Carga tu CV o completa tus datos para generar tu sitio personal en Nexo y tu PDF listo para compartir.
          </p>
        </div>

        {mode === 'choose' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <button type="button" onClick={() => setMode('manual')} className={`text-left p-7 rounded-3xl border ${surface} hover:border-cyan-500 hover:-translate-y-1 transition-all shadow-xl`}>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center mb-5">
                <UserRound className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-extrabold">Llenar mis datos</h2>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                Empieza desde cero y construye tu perfil paso a paso con control sobre cada texto.
              </p>
              <span className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-cyan-500">Comenzar manualmente <ArrowRight className="w-4 h-4" /></span>
            </button>

            <button type="button" onClick={() => setMode('upload')} className={`text-left p-7 rounded-3xl border ${surface} hover:border-teal-500 hover:-translate-y-1 transition-all shadow-xl`}>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/15 text-teal-500 flex items-center justify-center mb-5">
                <Upload className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-extrabold">Cargar mi CV</h2>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                Sube un PDF, Word o una foto completa. Después podrás revisar y completar lo que falte.
              </p>
              <span className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-teal-500">Cargar documento <ArrowRight className="w-4 h-4" /></span>
            </button>
          </div>
        )}

        {mode !== 'choose' && (
          <form onSubmit={generateDraft} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
            <div className={`rounded-3xl border ${surface} p-6 sm:p-8 shadow-xl space-y-6`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-500">Paso 1 de 3</p>
                  <h2 className="mt-1 text-2xl font-extrabold">{mode === 'upload' ? 'Carga tu información' : 'Cuéntanos sobre ti'}</h2>
                </div>
                <button type="button" disabled={isGenerating} onClick={() => setMode('choose')} className={`p-2 rounded-xl ${isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`} aria-label="Volver a elegir método"><X className="w-5 h-5" /></button>
              </div>

              {mode === 'upload' && (
                <div
                  onDragEnter={handleCvDragEnter}
                  onDragOver={(event) => {
                    if (!event.dataTransfer.types.includes('Files')) return;
                    event.preventDefault();
                    event.dataTransfer.dropEffect = isGenerating ? 'none' : 'copy';
                  }}
                  onDragLeave={handleCvDragLeave}
                  onDrop={handleCvDrop}
                >
                  <input ref={cvInputRef} type="file" accept={allowedCvTypes} onChange={handleCvChange} className="hidden" />
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => cvInputRef.current?.click()}
                    className={`w-full min-h-36 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors ${
                      isDraggingCv && !isGenerating ? 'border-teal-500 bg-teal-500/15 ring-4 ring-teal-500/20'
                        : isDark ? 'border-slate-700 hover:border-teal-500 bg-slate-950/35'
                        : 'border-cyan-300/70 hover:border-teal-500 bg-white/35 backdrop-blur-xl'
                    }`}
                  >
                    <FileText className="w-8 h-8 text-teal-500" />
                    <span className="font-bold text-sm">{isDraggingCv && !isGenerating ? 'Suelta tu CV aquí' : 'Arrastra tu CV aquí o selecciona un archivo'}</span>
                    <span className={`text-xs ${muted}`}>PDF, DOC, DOCX, JPG, PNG o WEBP</span>
                  </button>
                  {cvFile && (
                    <div className="mt-3 flex items-center justify-between gap-3 p-3 rounded-xl bg-teal-500/10 border border-teal-500/30">
                      <div className="flex items-center gap-2 min-w-0" role="status">
                        <FileText className="w-4 h-4 text-teal-500 shrink-0" />
                        <span className="text-xs truncate">{cvFile.name} · {formatBytes(cvFile.size)}</span>
                      </div>
                      <button type="button" disabled={isGenerating} onClick={() => selectCv(null)} className="text-xs text-teal-500 font-bold">Quitar</button>
                    </div>
                  )}
                  {cvError && <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300">{cvError}</p>}
                  <p className={`mt-3 text-xs leading-relaxed ${muted}`}>{cvFile ? 'Pulsa «Preparar mi perfil» para leer el archivo y generar el borrador.' : 'También puedes completar los campos a mano.'}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="text-xs font-bold">Nombre completo{mode === 'upload' && cvFile ? '' : ' *'}<input value={form.name} onChange={(e) => updateForm('name', e.target.value)} placeholder="Ej. María López" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
                <label className="text-xs font-bold">Correo electrónico<input type="email" value={form.email} onChange={(e) => updateForm('email', e.target.value)} placeholder="tu@correo.com" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="text-xs font-bold">Teléfono<input type="tel" value={form.phone} onChange={(e) => updateForm('phone', e.target.value)} placeholder="+593 99 000 0000" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
                <label className="text-xs font-bold">Ubicación<input value={form.location} onChange={(e) => updateForm('location', e.target.value)} placeholder="Ej. Quito, Ecuador" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
                <label className="text-xs font-bold">LinkedIn<input value={form.linkedin} onChange={(e) => updateForm('linkedin', e.target.value)} placeholder="linkedin.com/in/tu-perfil" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
              </div>
              <label className="block text-xs font-bold">Titular profesional<input value={form.headline} onChange={(e) => updateForm('headline', e.target.value)} placeholder="Ej. Directora de Operaciones | Transformación Digital" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 ${input}`} /></label>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="field-summary" className="text-xs font-bold">Resumen profesional</label>
                  <button
                    type="button"
                    onClick={() => toggleDictation('summary')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      listeningField === 'summary'
                        ? 'bg-red-500/15 text-red-500 animate-pulse'
                        : 'text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                    }`}
                  >
                    {listeningField === 'summary' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {listeningField === 'summary' ? 'Detener dictado' : 'Dictar por voz'}
                  </button>
                </div>
                <textarea id="field-summary" rows={4} value={form.summary} onChange={(e) => updateForm('summary', e.target.value)} placeholder="Escribe o dicta aquí tu resumen, logros y propuesta de valor..." className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 resize-y ${input}`} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="field-experience" className="text-xs font-bold">Experiencia</label>
                    <button
                      type="button"
                      onClick={() => toggleDictation('experience')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        listeningField === 'experience'
                          ? 'bg-red-500/15 text-red-500 animate-pulse'
                          : 'text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                      }`}
                    >
                      {listeningField === 'experience' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      {listeningField === 'experience' ? 'Detener' : 'Dictar'}
                    </button>
                  </div>
                  <textarea id="field-experience" rows={4} value={form.experience} onChange={(e) => updateForm('experience', e.target.value)} placeholder="Cargos, empresas, años y logros" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 resize-y ${input}`} />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="field-education" className="text-xs font-bold">Formación</label>
                    <button
                      type="button"
                      onClick={() => toggleDictation('education')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        listeningField === 'education'
                          ? 'bg-red-500/15 text-red-500 animate-pulse'
                          : 'text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                      }`}
                    >
                      {listeningField === 'education' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      {listeningField === 'education' ? 'Detener' : 'Dictar'}
                    </button>
                  </div>
                  <textarea id="field-education" rows={4} value={form.education} onChange={(e) => updateForm('education', e.target.value)} placeholder="Estudios, títulos, cursos y certificaciones" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 resize-y ${input}`} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="field-references" className="text-xs font-bold">Referencias</label>
                  <button
                    type="button"
                    onClick={() => toggleDictation('references')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      listeningField === 'references'
                        ? 'bg-red-500/15 text-red-500 animate-pulse'
                        : 'text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                    }`}
                  >
                    {listeningField === 'references' ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {listeningField === 'references' ? 'Detener dictado' : 'Dictar por voz'}
                  </button>
                </div>
                <textarea id="field-references" rows={3} value={form.references} onChange={(e) => updateForm('references', e.target.value)} placeholder="Una referencia por línea: Nombre - Cargo / Empresa - Teléfono o correo" className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 resize-y ${input}`} />
              </div>
              <label className="block text-xs font-bold">Habilidades<textarea rows={3} value={form.skills} onChange={(e) => updateForm('skills', e.target.value)} placeholder="Ej. Liderazgo, Excel, negociación, idiomas..." className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-cyan-500 resize-y ${input}`} /></label>
              <button type="submit" disabled={isGenerating} aria-busy={isGenerating} className="w-full rounded-xl py-3.5 px-5 bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-extrabold flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-60 transition-opacity">
                {isGenerating ? <><LoaderCircle className="w-4 h-4 animate-spin" /> {isReadingCv ? 'Leyendo tu CV…' : 'Analizando tu información…'}</> : <><Sparkles className="w-4 h-4" /> Preparar mi perfil</>}
              </button>
              {generationError && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{generationError}</p>}
              <span role="status" className="sr-only">{isGenerating ? (isReadingCv ? 'Leyendo tu CV' : 'Analizando tu información') : draft ? 'Borrador listo' : ''}</span>
              {draft && <a href="#borrador-perfil" className={`block text-sm font-bold underline ${muted}`}>Borrador listo. Ir a la revisión</a>}
            </div>

            <aside
              onDragOver={(e) => { e.preventDefault(); setIsDraggingPhoto(true); }}
              onDragLeave={() => setIsDraggingPhoto(false)}
              onDrop={handlePhotoDrop}
              className={`rounded-3xl border ${isDraggingPhoto ? 'border-[#009E97] ring-2 ring-[#009E97]/30' : ''} ${surface} p-6 shadow-xl space-y-5 lg:sticky lg:top-28 transition-all`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-500">Paso 2 de 3</p>
                <h2 className="mt-1 text-lg font-extrabold">Tu foto profesional</h2>
                <p className={`mt-2 text-xs leading-relaxed ${muted}`}>Arrastra tu foto aquí o haz clic para subirla. Se usará en tu sitio y en el PDF.</p>
              </div>
              <input ref={photoInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              <div className="flex justify-center">
                {photoPreview ? (
                  <div className="relative">
                    <img src={photoPreview} alt="Vista previa de la foto profesional" className="w-36 h-36 rounded-3xl object-cover border-4 border-cyan-500/50" />
                    <button type="button" onClick={removePhoto} className="absolute -top-2 -right-2 p-1.5 rounded-full bg-slate-950 text-white border border-white/20 cursor-pointer" aria-label="Quitar foto"><X className="w-3.5 h-3.5" /></button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className={`w-36 h-36 rounded-3xl border-2 border-dashed transition-colors cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      isDraggingPhoto
                        ? 'border-[#009E97] bg-[#009E97]/10'
                        : isDark
                          ? 'border-slate-700 bg-slate-950 hover:border-cyan-500'
                          : 'border-slate-300 bg-slate-50 hover:border-cyan-500'
                    }`}
                  >
                    <ImagePlus className="w-8 h-8 text-slate-400" />
                    <span className="text-[10px] font-semibold text-slate-400">Arrastra o clic</span>
                  </button>
                )}
              </div>
              <button type="button" onClick={() => photoInputRef.current?.click()} className={`w-full rounded-xl border py-3 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-50'}`}><FileImage className="w-4 h-4 text-cyan-500" /> {photoFile ? 'Cambiar foto' : 'Cargar foto'}</button>
              <div className={`pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} space-y-2`}>
                <p className="text-xs font-bold">Después podrás:</p>
                {['Elegir una plantilla', 'Revisar el texto generado', 'Publicar tu perfil y descargar el PDF'].map((item) => <p key={item} className={`text-xs flex items-start gap-2 ${muted}`}><CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5" />{item}</p>)}
              </div>
            </aside>
          </form>
        )}

        {draft && (
          <ProfileDraftReview
            draft={draft}
            photoPreview={photoPreview}
            customSlug={customSlug}
            onChangeCustomSlug={(value) => setCustomSlug(normalizeProfileSlug(value))}
            pdfTheme={pdfTheme}
            onChangePdfTheme={(value) => {
              setPdfTheme(value);
              if (pdfPreviewUrl) {
                URL.revokeObjectURL(pdfPreviewUrl);
                setPdfPreviewUrl(null);
              }
            }}
            themeBg={themeBg}
            onChangeThemeBg={setThemeBg}
            customBgPreview={customBgPreview}
            onUploadCustomBg={handleCustomBgUpload}
            onRemoveCustomBg={handleRemoveCustomBg}
            isPreviewingPdf={isPreviewingPdf}
            pdfPreviewUrl={pdfPreviewUrl}
            onPreviewPdf={handlePdfPreview}
            onClosePdfPreview={() => {
              if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
              setPdfPreviewUrl(null);
            }}
            isDark={isDark}
            surface={surface}
            muted={muted}
            isGeneratingPdf={isGeneratingPdf}
            isPublishing={isPublishing}
            pdfStatus={pdfStatus}
            publishStatus={publishStatus}
            emailVerificationPending={emailVerificationPending}
            onDownloadPdf={handlePdfDownload}
            onPublish={publishProfile}
            onResendVerification={resendVerification}
            onRefreshVerification={refreshVerification}
          />
        )}
      </section>
    </div>
  );
};
