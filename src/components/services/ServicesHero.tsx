import React from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PageRoute } from '../../types';
import { HeroAmbientBackground } from '../motion/HeroAmbientBackground';

export const ServicesHero: React.FC<{ onNavigate: (path: PageRoute) => void }> = ({ onNavigate }) => (
  <section className="relative isolate flex min-h-[82vh] items-center overflow-hidden bg-[#071a2d] text-white">
    <div className="absolute inset-0 bg-[#071a2d] sm:bg-[url('/areas/headhunting.webp')] sm:bg-cover sm:bg-center" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#061224]/30 via-[#061224]/35 to-[#061224]/55 sm:bg-gradient-to-r sm:from-[#061224]/85 sm:via-[#061224]/40 sm:to-transparent" />
    <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-16 pt-40 sm:px-8 sm:pb-24 sm:pt-48 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:px-8 lg:pb-28">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-cyan-200"><Sparkles className="h-4 w-4" /> Personas. Visión. Futuro.</p>
        <h1 className="mt-7 max-w-3xl font-heading text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">El talento adecuado <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">lo cambia todo.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">Conectamos personas y organizaciones para construir equipos, impulsar carreras y abrir nuevas posibilidades en España y Latinoamérica.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('/contacto')} className="inline-flex items-center gap-3 rounded-full bg-[#00b4aa] px-6 py-4 text-sm font-bold text-white transition hover:bg-teal-400">Hablemos de tu proyecto <ArrowUpRight className="h-4 w-4" /></button>
          <a href="#areas-especializacion" className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/15">Explorar servicios <ArrowDown className="h-4 w-4" /></a>
        </div>
      </div>
      <div className="relative isolate max-w-sm overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(rgba(7,26,45,0.72),rgba(7,26,45,0.72)),url('/areas/servicios-hero-mobile.webp')] before:bg-cover before:bg-bottom before:content-[''] sm:before:hidden lg:ml-auto">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-200">Una conexión que transforma</p>
        <p className="mt-4 font-heading text-2xl leading-snug text-white">Cada gran historia comienza con las personas correctas.</p>
        <div className="mt-6 h-px bg-gradient-to-r from-cyan-300/70 to-transparent" />
        <p className="mt-4 text-sm text-slate-200">Selección · Liderazgo · Desarrollo profesional</p>
      </div>
    </div>
  </section>
);
