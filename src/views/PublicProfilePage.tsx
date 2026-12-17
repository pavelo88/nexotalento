import React, { useEffect, useState, lazy, Suspense } from 'react';
import { LoaderCircle } from 'lucide-react';
import { getPublicProfile, type PublicProfile } from '../features/profiles/publicProfile';
import { useTheme } from '../context/ThemeContext';
import { ExecutivePortfolioView } from '../components/profile/ExecutivePortfolioView';
import type { JobPosition } from '../types';

const JobApplicationModal = lazy(() =>
  import('../components/JobApplicationModal').then((m) => ({ default: m.JobApplicationModal })),
);
const CVAnalyzerModal = lazy(() =>
  import('../components/CVAnalyzerModal').then((m) => ({ default: m.CVAnalyzerModal })),
);

interface PublicProfilePageProps {
  slug: string;
}

export const PublicProfilePage: React.FC<PublicProfilePageProps> = ({ slug }) => {
  const { theme, toggleTheme } = useTheme();
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    getPublicProfile(slug)
      .then((result) => {
        if (!active) return;
        setProfile(result);
        setLoading(false);
        if (result) {
          document.title = `${result.name} | Portal de Talento · Nexo Talento`;
        }
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08111F] text-white">
        <LoaderCircle className="h-8 w-8 animate-spin text-cyan-400" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08111F] px-6 text-center text-white">
        <div className="max-w-md">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Nexo Talento</p>
          <h1 className="mt-3 font-heading text-3xl font-black">Este perfil todavía no está publicado</h1>
          <p className="mt-3 text-slate-400">
            El enlace <strong className="text-slate-200">nexotalento.com/{slug}</strong> todavía no tiene un perfil activo. Puedes crear el tuyo o ver nuestro ejemplo oficial de reclutador.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              className="inline-block rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300 active:scale-95"
              href="/crear-perfil"
            >
              Crear mi perfil
            </a>
            <a
              className="inline-block rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-95"
              href="/nombre_recluta"
            >
              Ver ejemplo /nombre_recluta
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ExecutivePortfolioView
        profile={profile}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {selectedJob && (
        <Suspense fallback={null}>
          <JobApplicationModal
            job={selectedJob}
            isOpen={Boolean(selectedJob)}
            onClose={() => setSelectedJob(null)}
            theme={theme}
          />
        </Suspense>
      )}

      {isCVModalOpen && (
        <Suspense fallback={null}>
          <CVAnalyzerModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />
        </Suspense>
      )}
    </>
  );
};
