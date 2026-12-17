import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  Lightbulb,
  LogOut,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { useTheme } from '../context/ThemeContext';
import { PageRoute } from '../types';
import { AccountSetupCard } from '../components/profile/AccountSetupCard';
import { MiNexoPortal } from '../components/profile/MiNexoPortal';
import { downloadProfilePdf } from '../utils/profilePdfGenerator';

interface SavedProfile {
  slug: string;
  name: string;
  headline?: string;
  summary?: string;
  photoUrl?: string | null;
  specialties?: string[];
  experience?: Array<{ role?: string; company?: string; period?: string; description?: string }>;
  education?: Array<{ title?: string; institution?: string; details?: string }>;
}

interface MyProfilePageProps {
  onNavigate: (path: PageRoute) => void;
}

export const MyProfilePage: React.FC<MyProfilePageProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(auth.currentUser);
  const [profile, setProfile] = useState<SavedProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const surface = isDark
    ? 'border-white/10 bg-[#0B1C34]/90 text-[#F1F6FA]'
    : 'border-[#0B1F3A]/10 bg-white text-[#0B1F3A]';
  const muted = isDark ? 'text-[#9BB0C7]' : 'text-[#47586E]';
  const input = isDark
    ? 'bg-slate-950 border-slate-700 text-white placeholder:text-slate-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        setProfile(null);
        setLoadingProfile(false);
        return;
      }
      setLoadingProfile(true);
      getDocs(query(collection(db, 'profiles'), where('ownerUid', '==', currentUser.uid), limit(1)))
        .then((snap) => {
          const docSnap = snap.docs[0];
          if (!docSnap) {
            setProfile(null);
          } else {
            const data = docSnap.data();
            setProfile({
              slug: docSnap.id,
              name: data.name || currentUser.displayName || 'Mi Perfil',
              headline: data.headline || '',
              summary: data.summary || '',
              photoUrl: data.photoUrl || null,
              specialties: Array.isArray(data.specialties) ? data.specialties : [],
              experience: Array.isArray(data.experience) ? data.experience : [],
              education: Array.isArray(data.education) ? data.education : [],
            });
          }
        })
        .catch(() => setProfile(null))
        .finally(() => setLoadingProfile(false));
    });
    return unsubscribe;
  }, []);

  if (!authReady) {
    return (
      <div className={`min-h-screen pt-28 flex items-center justify-center ${isDark ? 'bg-[#061224] text-white' : 'bg-[#FAF8F4] text-[#0B1F3A]'}`}>
        <p className="text-sm font-semibold">Cargando tu cuenta...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <AccountSetupCard
        isDark={isDark}
        surface={surface}
        input={input}
        muted={muted}
        onSuccess={() => setUser(auth.currentUser)}
      />
    );
  }

  const recommendations: string[] = [];
  if (profile) {
    if (!profile.photoUrl) recommendations.push('Añade una fotografía profesional para aumentar la confianza en tu perfil público.');
    if (!profile.summary || profile.summary.length < 120) recommendations.push('Amplía tu resumen profesional destacando años de experiencia y logros medibles.');
    if (!profile.specialties || profile.specialties.length < 5) recommendations.push('Agrega al menos 5 especialidades clave para mejorar tu posicionamiento ante reclutadores.');
    if (!profile.experience || profile.experience.length === 0) recommendations.push('Detalla tu experiencia relevante con cargo, empresa y resultados alcanzados.');
    if (!profile.education || profile.education.length === 0) recommendations.push('Incluye tu formación académica y certificaciones principales.');
    if (recommendations.length === 0) {
      recommendations.push('Tu perfil está completo. Comparte tu enlace público en LinkedIn y en tus postulaciones activas.');
    }
  }

  const handleDownloadPdf = async () => {
    if (!profile || downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      await downloadProfilePdf({
        name: profile.name,
        email: user.email || undefined,
        headline: profile.headline,
        summary: profile.summary,
        skills: (profile.specialties || []).join(', '),
        experience: (profile.experience || []).map((e) => e.description || e.role || '').filter(Boolean).join('\n'),
        education: (profile.education || []).map((e) => e.details || e.title || '').filter(Boolean).join('\n'),
        photoDataUrl: profile.photoUrl || undefined,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <div className={`min-h-screen pt-28 pb-16 ${isDark ? 'bg-[#061224] text-[#F1F6FA]' : 'bg-[#FAF8F4] text-[#0B1F3A]'}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Cabecera de Mi Cuenta */}
        <div className={`rounded-3xl border p-6 sm:p-8 shadow-sm ${surface}`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {profile?.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="h-20 w-20 rounded-2xl object-cover border-2 border-[#009E97]/40"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#009E97]/15 text-[#007A74] dark:text-[#14C6BD]">
                  <UserRound className="h-9 w-9" />
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#007A74] dark:text-[#14C6BD]">Mi Perfil en Nexo</p>
                <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">
                  {profile?.name || user.displayName || 'Tu cuenta profesional'}
                </h1>
                <p className={`text-sm ${muted}`}>{profile?.headline || user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {profile ? (
                <>
                  <a
                    href={`/${profile.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#007A74] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#006661] active:scale-95 transition-all dark:bg-[#14C6BD] dark:text-[#061224]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Ver mi sitio (/{profile.slug})
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs font-bold text-white hover:opacity-90 active:scale-95 transition-all cursor-pointer dark:bg-white dark:text-[#0B1F3A]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {downloadingPdf ? 'Generando...' : 'Descargar PDF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/crear-perfil')}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      isDark ? 'border-white/15 hover:bg-white/10' : 'border-[#0B1F3A]/15 hover:bg-slate-100'
                    }`}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Editar perfil
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/crear-perfil')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#007A74] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#006661] active:scale-95 transition-all cursor-pointer dark:bg-[#14C6BD] dark:text-[#061224]"
                >
                  <Sparkles className="h-4 w-4" />
                  Crear mi perfil
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={async () => {
                  await signOut(auth);
                  onNavigate('/');
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isDark ? 'border-white/15 text-slate-300 hover:bg-white/10' : 'border-[#0B1F3A]/15 text-[#47586E] hover:bg-slate-100'
                }`}
              >
                <LogOut className="h-3.5 w-3.5" />
                Salir
              </button>
            </div>
          </div>
        </div>

        {/* Estado sin perfil creado */}
        {!loadingProfile && !profile && (
          <div className={`rounded-3xl border p-8 text-center shadow-sm ${surface}`}>
            <Briefcase className="mx-auto h-10 w-10 text-[#009E97]" />
            <h2 className="mt-4 font-serif text-2xl font-bold">Aún no has creado tu perfil público</h2>
            <p className={`mx-auto mt-2 max-w-lg text-sm ${muted}`}>
              Sube tu CV o completa tus datos para generar tu página web personal en Nexo Talento y tu PDF profesional.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/crear-perfil')}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#007A74] px-6 py-3 text-sm font-bold text-white hover:bg-[#006661] active:scale-95 transition-all cursor-pointer dark:bg-[#14C6BD] dark:text-[#061224]"
            >
              Crear mi perfil ahora
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Datos publicados + Recomendaciones */}
        {profile && (
          <div className="grid gap-6 lg:grid-cols-[1.45fr_0.55fr]">
            <div className={`rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6 ${surface}`}>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#007A74] dark:text-[#14C6BD]">
                  Tus datos visibles en tu página web
                </h2>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                  {profile.summary || 'Sin resumen profesional registrado.'}
                </p>
              </div>

              {profile.specialties && profile.specialties.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#007A74] dark:text-[#14C6BD]">
                    Especialidades
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {profile.specialties.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isDark ? 'bg-white/10 text-slate-200' : 'bg-[#EAF1F4] text-[#0B1F3A]'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile.experience && profile.experience.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#007A74] dark:text-[#14C6BD]">
                    Experiencia
                  </h3>
                  <div className="mt-2.5 space-y-3">
                    {profile.experience.map((exp, idx) => (
                      <div key={idx} className={`rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-white/5' : 'border-[#0B1F3A]/8 bg-[#F7F9FB]'}`}>
                        <p className="text-sm font-bold">{exp.role || 'Experiencia profesional'}</p>
                        {exp.description && <p className={`mt-1 text-xs leading-relaxed ${muted}`}>{exp.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {profile.education && profile.education.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#007A74] dark:text-[#14C6BD]">
                    Formación
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {profile.education.map((edu, idx) => (
                      <p key={idx} className={`text-sm ${muted}`}>
                        • {edu.details || edu.title}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Recomendaciones para mejorar tu perfil */}
            <aside className={`rounded-3xl border p-6 shadow-sm h-fit space-y-4 ${surface}`}>
              <div className="flex items-center gap-2 text-[#007A74] dark:text-[#14C6BD]">
                <Lightbulb className="h-5 w-5" />
                <h2 className="text-sm font-extrabold uppercase tracking-wider">Recomendaciones</h2>
              </div>
              <ul className="space-y-3">
                {recommendations.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-xs leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009E97]" />
                    <span className={muted}>{tip}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        )}

        {/* Mis Postulaciones */}
        <div>
          <MiNexoPortal isDark={isDark} muted={muted} surface={surface} />
        </div>
      </div>
    </div>
  );
};
