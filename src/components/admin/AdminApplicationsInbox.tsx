import React, { useMemo, useState } from 'react';
import { getBlob, ref } from 'firebase/storage';
import { storage } from '../../lib/firebase';
import {
  BriefcaseBusiness,
  FileCheck2,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Sparkles,
  UserRound,
} from 'lucide-react';

interface ApplicationItem {
  id: string;
  createdAt: string | null;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  availability: string;
  status: string;
  hasCv: boolean;
  cvStoragePath: string | null;
  cvName: string | null;
}

interface AdminApplicationsInboxProps {
  applications: ApplicationItem[];
}

const ATS_STAGES = [
  { id: 'all', label: 'Todos' },
  { id: 'received', label: 'Postulados' },
  { id: 'screening_ia', label: 'Screening IA' },
  { id: 'entrevista', label: 'Entrevista' },
  { id: 'evaluacion', label: 'Evaluación' },
  { id: 'finalista', label: 'Finalista' },
  { id: 'contratado', label: 'Contratado' },
] as const;

function formatDate(value: string | null): string {
  if (!value) return 'Fecha pendiente';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Fecha pendiente' : date.toLocaleDateString('es-ES');
}

export const AdminApplicationsInbox: React.FC<AdminApplicationsInboxProps> = ({ applications }) => {
  const [error, setError] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [stageOverrides, setStageOverrides] = useState<Record<string, string>>({});

  const downloadCv = async (item: ApplicationItem) => {
    if (!item.cvStoragePath) return;
    setError('');
    try {
      const blob = await getBlob(ref(storage, item.cvStoragePath));
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = item.cvName || 'cv';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch {
      setError('No se pudo descargar el CV. Revisa tus permisos e inténtalo de nuevo.');
    }
  };

  const filteredApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return applications.filter((item) => {
      const currentStage = stageOverrides[item.id] || item.status || 'received';
      const matchesStage = stageFilter === 'all' || currentStage === stageFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.jobTitle.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query);
      return matchesStage && matchesQuery;
    });
  }, [applications, searchTerm, stageFilter, stageOverrides]);

  return (
    <section className="space-y-5" aria-label="Bandeja ATS de postulaciones">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            ATS Pipeline · Bolsa de empleo
          </p>
          <h2 className="text-lg font-bold text-stone-900 dark:text-white">
            Postulaciones recibidas y clasificación
          </h2>
        </div>
        <span className="w-fit rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-700 dark:text-cyan-300">
          {filteredApplications.length} de {applications.length} postulaciones
        </span>
      </div>

      {/* ATS Stage Filters & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900/70 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {ATS_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setStageFilter(stage.id)}
              className={`rounded-xl px-3 py-1.5 text-[11px] font-bold transition-all active:scale-95 cursor-pointer ${
                stageFilter === stage.id
                  ? 'bg-stone-900 text-white dark:bg-cyan-400 dark:text-slate-950'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar candidato o vacante..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-1.5 pl-8 pr-3 text-xs text-stone-900 outline-none focus:border-cyan-500 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm font-semibold text-rose-600">
          {error}
        </p>
      )}

      {filteredApplications.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredApplications.map((application) => {
            const currentStage = stageOverrides[application.id] || application.status || 'received';
            const cleanPhone = (application.phone || '').replace(/[^\d]/g, '');
            return (
              <article
                key={application.id}
                className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-900/80"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <select
                      aria-label={`Etapa ATS de ${application.name || 'candidato'}`}
                      value={currentStage}
                      onChange={(e) =>
                        setStageOverrides((prev) => ({ ...prev, [application.id]: e.target.value }))
                      }
                      className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-cyan-700 outline-none dark:text-cyan-300"
                    >
                      {ATS_STAGES.filter((s) => s.id !== 'all').map((stage) => (
                        <option key={stage.id} value={stage.id} className="bg-white text-slate-900">
                          {stage.label}
                        </option>
                      ))}
                    </select>
                    <h3 className="mt-1.5 flex items-center gap-2 font-bold text-stone-900 dark:text-white">
                      <BriefcaseBusiness className="h-4 w-4 text-cyan-500" />
                      {application.jobTitle}
                    </h3>
                  </div>
                  {application.hasCv && (
                    <button
                      type="button"
                      onClick={() => downloadCv(application)}
                      className="flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 transition-all hover:bg-emerald-500/20 active:scale-95 cursor-pointer"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      CV
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-stone-600 dark:text-stone-300">
                  <p className="flex items-center gap-2">
                    <UserRound className="h-3.5 w-3.5 text-stone-400" />
                    {application.name || 'Candidato sin nombre'}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-stone-400" />
                    {application.email || 'Sin correo'}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-stone-400" />
                    {application.phone || 'Sin teléfono'}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3 text-[11px] text-stone-500 dark:border-stone-800">
                  <span>
                    Recibida: {formatDate(application.createdAt)}
                    {application.availability ? ` · ${application.availability}` : ''}
                  </span>
                  {cleanPhone && (
                    <a
                      href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                        `Hola ${application.name || ''}, te escribimos de Nexo Talento respecto a tu postulación para ${application.jobTitle}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center dark:border-stone-700 dark:bg-stone-900/40">
          <BriefcaseBusiness className="mx-auto h-8 w-8 text-stone-400" />
          <p className="mt-3 text-sm font-bold text-stone-700 dark:text-stone-300">
            No hay postulaciones en esta etapa del pipeline.
          </p>
        </div>
      )}
    </section>
  );
};
