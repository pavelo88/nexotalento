import React from 'react';
import { CheckCircle2, Download, Globe, UserRound } from 'lucide-react';

interface DraftResult {
  name: string;
  headline: string;
  summary: string;
}

interface ProfileDraftReviewProps {
  draft: DraftResult;
  photoPreview: string | null;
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
}) => (
  <section id="borrador-perfil" className={`scroll-mt-28 mt-8 max-w-4xl mx-auto rounded-3xl border ${surface} p-6 sm:p-8 shadow-xl`}>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
      <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-500">Borrador preparado</p><h2 className="text-xl font-extrabold">Revisa tu información antes de publicar</h2></div>
    </div>

    <div className="mt-6 grid sm:grid-cols-[120px_1fr] gap-5 items-start">
      <div>{photoPreview ? <img src={photoPreview} alt="Foto del perfil" className="w-28 h-28 rounded-2xl object-cover" /> : <div className={`w-28 h-28 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-slate-100'} flex items-center justify-center`}><UserRound className="w-8 h-8 text-slate-400" /></div>}</div>
      <div><h3 className="text-lg font-extrabold">{draft.name}</h3><p className="mt-1 text-cyan-500 font-bold text-sm">{draft.headline}</p><p className={`mt-3 text-sm leading-relaxed ${muted}`}>{draft.summary}</p></div>
    </div>

    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
      <button type="button" onClick={onDownloadPdf} disabled={isGeneratingPdf} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><Download className="w-4 h-4" />{isGeneratingPdf ? 'Generando PDF...' : 'Generar y descargar PDF'}</button>
      <button type="button" onClick={onPublish} disabled={isPublishing} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><Globe className="w-4 h-4" />{isPublishing ? 'Publicando...' : 'Publicar mi perfil'}</button>
    </div>

    {(pdfStatus || publishStatus) && <p className={`mt-3 text-xs leading-relaxed ${publishStatus?.startsWith('Perfil publicado') ? 'text-emerald-500' : muted}`} role="status">{publishStatus || pdfStatus}</p>}
    {emailVerificationPending && <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed"><p>Tu cuenta aún no aparece verificada. Revisa Spam o Promociones.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={onResendVerification} className="rounded-lg border border-amber-500/40 px-3 py-2 font-bold">Reenviar correo</button><button type="button" onClick={onRefreshVerification} className="rounded-lg border border-slate-300 px-3 py-2 font-bold">Ya lo verifiqué</button></div></div>}
    <div className="mt-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs leading-relaxed">Al publicar, tu perfil quedará disponible en un subdominio personal. Podrás revisar el PDF antes de compartirlo.</div>
  </section>
);
