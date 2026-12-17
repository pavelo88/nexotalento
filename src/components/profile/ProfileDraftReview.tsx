import React from 'react';
import { CheckCircle2, Download, ExternalLink, Globe, Link2, UserRound } from 'lucide-react';

interface DraftResult {
  name: string;
  headline: string;
  summary: string;
}

interface ProfileDraftReviewProps {
  draft: DraftResult;
  photoPreview: string | null;
  customSlug: string;
  onChangeCustomSlug: (value: string) => void;
  isDark: boolean;
  surface: string;
  muted: string;
  isGeneratingPdf: boolean;
  isPublishing: boolean;
  pdfStatus: string | null;
  publishStatus: string | null;
  emailVerificationPending: boolean;
  onDownloadPdf: () => void;
  onPublish: () => void;
  onResendVerification: () => void;
  onRefreshVerification: () => void;
}

export const ProfileDraftReview: React.FC<ProfileDraftReviewProps> = ({
  draft,
  photoPreview,
  customSlug,
  onChangeCustomSlug,
  isDark,
  surface,
  muted,
  isGeneratingPdf,
  isPublishing,
  pdfStatus,
  publishStatus,
  emailVerificationPending,
  onDownloadPdf,
  onPublish,
  onResendVerification,
  onRefreshVerification,
}) => {
  const publishedUrl = publishStatus?.startsWith('Perfil publicado: ')
    ? publishStatus.slice(18)
    : null;

  return (
    <section
      id="borrador-perfil"
      className={`scroll-mt-28 mt-8 max-w-4xl mx-auto rounded-3xl border ${surface} p-6 sm:p-8 shadow-xl`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
            Paso 3 de 3 · Borrador listo
          </p>
          <h2 className="text-xl font-extrabold">Elige tu enlace y publica tu sitio personal</h2>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-[120px_1fr] gap-5 items-start">
        <div>
          {photoPreview ? (
            <img
              src={photoPreview}
              alt="Foto del perfil"
              className="w-28 h-28 rounded-2xl object-cover border-2 border-cyan-500/40"
            />
          ) : (
            <div
              className={`w-28 h-28 rounded-2xl ${
                isDark ? 'bg-slate-800' : 'bg-slate-100'
              } flex items-center justify-center`}
            >
              <UserRound className="w-8 h-8 text-slate-400" />
            </div>
          )}
        </div>
        <div>
          <h3 className="text-lg font-extrabold">{draft.name}</h3>
          <p className="mt-1 text-cyan-500 font-bold text-sm">{draft.headline}</p>
          <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{draft.summary}</p>
        </div>
      </div>

      {/* Custom Domain / URL Slug Picker */}
      <div
        className={`mt-6 rounded-2xl border p-4 ${
          isDark ? 'border-cyan-500/30 bg-slate-950/60' : 'border-cyan-200 bg-cyan-50/50'
        }`}
      >
        <label htmlFor="custom-profile-slug" className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
          <Link2 className="w-4 h-4" />
          Tu enlace personalizado (dominio)
        </label>
        <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2">
          <div
            className={`flex flex-1 items-center rounded-xl border overflow-hidden ${
              isDark ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-white'
            }`}
          >
            <span className="px-3 py-2.5 text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 select-none">
              nexotalento.com/
            </span>
            <input
              id="custom-profile-slug"
              type="text"
              value={customSlug}
              onChange={(e) => onChangeCustomSlug(e.target.value)}
              placeholder="tu_nombre"
              className="w-full bg-transparent px-3 py-2.5 text-sm font-bold outline-none"
            />
          </div>
          <a
            href="/nombre_recluta"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/30 px-3.5 py-2.5 text-xs font-bold text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/10 transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Ver ejemplo
          </a>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(() => {
            const parts = draft.name
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .toLowerCase()
              .replace(/[^a-z0-9\s]/g, ' ')
              .trim()
              .split(/\s+/)
              .filter(Boolean);
            const suggestions: string[] = [];
            if (parts.length >= 3) {
              suggestions.push(`${parts[0]}_${parts[2]}`);
              if (parts.length >= 4) suggestions.push(`${parts[0]}_${parts[2]}_${parts[3]}`);
              suggestions.push(`${parts[0]}_${parts[1]}`);
              suggestions.push(`${parts[0][0]}${parts[2]}`);
            } else if (parts.length === 2) {
              suggestions.push(`${parts[0]}_${parts[1]}`);
              suggestions.push(`${parts[0]}-${parts[1]}`);
              suggestions.push(`${parts[0][0]}${parts[1]}`);
            } else if (parts.length === 1) {
              suggestions.push(parts[0]);
            }
            const unique = Array.from(new Set(suggestions)).filter((s) => s.length >= 3);
            return unique.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onChangeCustomSlug(option)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  customSlug === option
                    ? 'bg-cyan-500 text-slate-950'
                    : isDark
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50'
                }`}
              >
                /{option}
              </button>
            ));
          })()}
        </div>
        <p className={`mt-2 text-xs ${muted}`}>
          Elige una sugerencia o escribe tu enlace. Solo letras minúsculas, números, guiones (-) o guion bajo (_).
        </p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="button"
          onClick={onDownloadPdf}
          disabled={isGeneratingPdf}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {isGeneratingPdf ? 'Generando PDF...' : 'Generar y descargar PDF'}
        </button>
        <button
          type="button"
          onClick={onPublish}
          disabled={isPublishing}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition-all hover:bg-cyan-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          <Globe className="w-4 h-4" />
          {isPublishing ? 'Publicando...' : 'Publicar en Nexo'}
        </button>
      </div>

      {(pdfStatus || publishStatus) && (
        <p
          className={`mt-4 text-xs leading-relaxed font-semibold ${
            publishedUrl ? 'text-emerald-500' : muted
          }`}
          role="status"
        >
          {publishedUrl ? (
            <>
              ¡Listo! Tu sitio ya está publicado:{' '}
              <a
                className="underline font-extrabold"
                href={publishedUrl}
                target="_blank"
                rel="noreferrer"
              >
                {publishedUrl}
              </a>
            </>
          ) : (
            publishStatus || pdfStatus
          )}
        </p>
      )}

      {emailVerificationPending && (
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed">
          <p>Tu cuenta aún no aparece verificada. Revisa Spam o Promociones.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onResendVerification}
              className="rounded-lg border border-amber-500/40 px-3 py-2 font-bold cursor-pointer"
            >
              Reenviar correo
            </button>
            <button
              type="button"
              onClick={onRefreshVerification}
              className="rounded-lg border border-slate-300 px-3 py-2 font-bold cursor-pointer"
            >
              Ya lo verifiqué
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
