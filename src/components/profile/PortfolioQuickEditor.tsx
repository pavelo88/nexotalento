'use client';

import React, { useState } from 'react';
import { Check, Loader2, Palette, Save, X } from 'lucide-react';
import { auth } from '../../lib/firebase';
import type { PortfolioThemeBg } from '../../features/profiles/publicProfile';

export interface QuickEditorValues {
  themeBg: PortfolioThemeBg;
  phone: string;
  location: string;
  contactEmail: string;
  linkedinUrl: string;
}

interface PortfolioQuickEditorProps {
  slug: string;
  dark: boolean;
  initialValues: QuickEditorValues;
  onClose: () => void;
  onSaved: (values: QuickEditorValues) => void;
}

const BG_OPTIONS: Array<{ id: PortfolioThemeBg; label: string; preview?: string }> = [
  { id: 'urban', label: 'Urbano', preview: '/areas/executive-search.webp' },
  { id: 'corporate', label: 'Corporativo', preview: '/areas/headhunting.webp' },
  { id: 'editorial', label: 'Editorial', preview: '/areas/outplacement.webp' },
  { id: 'nexo', label: 'Nexo' },
];

export const PortfolioQuickEditor: React.FC<PortfolioQuickEditorProps> = ({
  slug,
  dark,
  initialValues,
  onClose,
  onSaved,
}) => {
  const [themeBg, setThemeBg] = useState<PortfolioThemeBg>(initialValues.themeBg);
  const [phone, setPhone] = useState(initialValues.phone);
  const [location, setLocation] = useState(initialValues.location);
  const [contactEmail, setContactEmail] = useState(initialValues.contactEmail);
  const [linkedinUrl, setLinkedinUrl] = useState(initialValues.linkedinUrl);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError(null);

    try {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
      }
      const token = await user.getIdToken();
      const trimmedLinkedin = linkedinUrl.trim();
      const normalizedLinkedin =
        trimmedLinkedin && !/^https?:\/\//i.test(trimmedLinkedin)
          ? `https://${trimmedLinkedin}`
          : trimmedLinkedin;

      const payload = {
        slug,
        themeBg,
        phone: phone.trim(),
        location: location.trim(),
        contactEmail: contactEmail.trim(),
        links: normalizedLinkedin ? [{ label: 'LinkedIn', url: normalizedLinkedin }] : [],
      };

      const res = await fetch('/api/profile/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'No se pudieron guardar los cambios.');
      }

      onSaved({
        themeBg,
        phone: payload.phone,
        location: payload.location,
        contactEmail: payload.contactEmail,
        linkedinUrl: normalizedLinkedin,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar cambios.');
    } finally {
      setSaving(false);
    }
  };

  const inputClass = dark
    ? 'w-full rounded-xl border border-white/15 bg-[#091526]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-sky-400'
    : 'w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 outline-none focus:border-[#007A74]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar portafolio"
    >
      <div
        className={`w-full max-w-lg rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl ${
          dark
            ? 'border-white/15 bg-[#0A1729]/95 text-white'
            : 'border-[#0B1F3A]/15 bg-white/95 text-[#0B1F3A]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-current/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500 dark:text-sky-300">
              <Palette className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-heading text-base font-black">Personalizar portafolio</h2>
              <p className="text-xs opacity-70">Los cambios se publican al instante</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-current/15 opacity-75 hover:opacity-100 active:scale-95 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider opacity-75">
              Fondo de pantalla
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {BG_OPTIONS.map((opt) => {
                const selected = themeBg === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setThemeBg(opt.id)}
                    className={`group relative overflow-hidden rounded-2xl border p-1.5 text-left transition-all active:scale-95 cursor-pointer ${
                      selected
                        ? 'border-sky-400 ring-2 ring-sky-400/40'
                        : 'border-current/15 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="relative h-12 w-full overflow-hidden rounded-xl">
                      {opt.preview ? (
                        <img
                          src={opt.preview}
                          alt={opt.label}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071528] via-[#0B2A3E] to-[#007A74] text-[8px] font-black tracking-widest text-white/60">
                          NEXO
                        </div>
                      )}
                      {selected && (
                        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sky-400 text-slate-950">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <span className="mt-1.5 block text-center text-[11px] font-bold">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="qe-location" className="mb-1 block text-xs font-bold opacity-80">
                Ubicación
              </label>
              <input
                id="qe-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej. Quito, Ecuador"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="qe-phone" className="mb-1 block text-xs font-bold opacity-80">
                Teléfono / WhatsApp
              </label>
              <input
                id="qe-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. +593 99 123 4567"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="qe-email" className="mb-1 block text-xs font-bold opacity-80">
              Correo de contacto
            </label>
            <input
              id="qe-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="Ej. tu.nombre@correo.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="qe-linkedin" className="mb-1 block text-xs font-bold opacity-80">
              LinkedIn o sitio web
            </label>
            <input
              id="qe-linkedin"
              type="text"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/tu-perfil"
              className={inputClass}
            />
          </div>

          {error && (
            <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-400">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-current/15 px-4 py-2.5 text-xs font-bold opacity-80 hover:opacity-100 active:scale-95 transition-all cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007A74] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#009089] active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
