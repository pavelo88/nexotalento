import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import type { JobPosition } from '../../types';

interface RecruiterVacanciesGridProps {
  recruiterName: string;
  vacancies: JobPosition[];
  dark: boolean;
  onApplyJob: (job: JobPosition) => void;
}

export const RecruiterVacanciesGrid: React.FC<RecruiterVacanciesGridProps> = ({
  recruiterName,
  vacancies,
  onApplyJob,
}) => {
  return (
    <section aria-label="Vacantes activas gestionadas por el reclutador" className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="nexo-section-kicker">Postulación directa</p>
          <h2 className="mt-1.5 font-heading text-2xl font-semibold sm:text-3xl">
            Vacantes abiertas con {recruiterName}
          </h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {vacancies.map((job) => (
          <article
            key={job.id}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 transition-all hover:border-zinc-300 dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] dark:hover:border-white/[0.16]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EAF1F4] px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300">
                  {job.department}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {job.modality}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-lg font-semibold text-[#0B1F3A] dark:text-white">
                {job.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {job.location}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {job.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags?.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-200/80 bg-[#EAF1F4] px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/[0.06] dark:bg-[#061224] dark:text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-white/[0.06]">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                  Rango estimado
                </p>
                <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  {job.salaryRange}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onApplyJob(job)}
                className="nexo-primary-button inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold cursor-pointer"
              >
                <span>Postularme</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
