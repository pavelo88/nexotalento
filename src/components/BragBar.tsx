import React from 'react';

const trustedCompanies = [
  { name: 'Baterías Ecuador', logoFile: '/logos/baterias_ecuador.webp' },
  { name: 'Takoo', logoFile: '/logos/takoo.webp' },
  { name: 'All Technology CS', logoFile: '/logos/alltechnologycs.webp' },
  { name: 'Fast Line', logoFile: '/logos/fast_line.webp' },
  { name: 'Assis', logoFile: '/logos/assis.webp' },
  { name: 'UpConta', logoFile: '/logos/upconta.webp' },
  { name: 'Vita Alimentos', logoFile: '/logos/vita.webp' },
  { name: 'EBF Cargo', logoFile: '/logos/ebf_cargo.webp' },
  { name: 'Global Ecuador', logoFile: '/logos/global_ecuador.webp' },
  { name: 'Gravity', logoFile: '/logos/gravity.webp' },
  { name: 'Intellcard', logoFile: '/logos/intellcard.webp' },
  { name: 'Limon Flowers', logoFile: '/logos/limon.webp' },
];

export const BragBar: React.FC = () => {
  return (
    <section
      id="marcas-confianza"
      aria-label="Empresas que confían en Nexo Talento"
      className="border-y border-zinc-200/80 bg-white py-8 text-zinc-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
          Empresas que confían en Nexo Talento
        </p>
      </div>

      <div className="relative mt-5 w-full overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" aria-hidden="true" />

        <div className="animate-infinite-carousel carousel-duration-60s flex items-center gap-10 py-1.5">
          {[...trustedCompanies, ...trustedCompanies].map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex h-12 min-w-[140px] shrink-0 items-center justify-center px-3 transition-transform duration-200 hover:scale-105"
              title={company.name}
            >
              <img
                src={company.logoFile}
                alt={company.name}
                width={150}
                height={44}
                loading="lazy"
                className="max-h-10 w-auto max-w-[145px] object-contain mix-blend-multiply"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).classList.add('hidden');
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
