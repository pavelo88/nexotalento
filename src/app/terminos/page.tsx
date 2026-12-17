import type { Metadata } from 'next';
import { COMPANY_CONFIG } from '../../config/company';

export const metadata: Metadata = {
  title: 'Términos y Condiciones de Uso | Nexo Talento Consultores',
  description:
    'Términos y condiciones generales de uso del portal y contratación de servicios de Executive Search de Nexo Talento Consultores S.L.',
  alternates: { canonical: '/terminos' },
};

export default function TerminosPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 text-zinc-700 dark:text-zinc-300 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-zinc-200 pb-6 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008C7E] dark:text-emerald-400">
          Aviso Legal y Condiciones Generales
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white sm:text-4xl">
          Términos y Condiciones de Servicio
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Última actualización: diciembre 2026 · {COMPANY_CONFIG.legalName}
        </p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            1. Objeto e identificación
          </h2>
          <p>
            El presente documento regula el acceso y uso del sitio web operado por{' '}
            <strong>{COMPANY_CONFIG.legalName}</strong> ({COMPANY_CONFIG.addresses.madrid.full}), así como las
            condiciones generales aplicables a los servicios de Executive Search, selección directiva y asesoría
            de carrera profesional.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            2. Alcance de los servicios y SLA
          </h2>
          <p>
            Cada mandato de búsqueda se formaliza mediante propuesta comercial específica que detalla el perfil
            objetivo, honorarios, calendario de hitos y el compromiso estándar de entrega de{' '}
            <strong>{COMPANY_CONFIG.commitments.slaText}</strong>. El uso del portal por parte de candidatos para
            crear su perfil o postular a vacantes es gratuito.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            3. Propiedad intelectual y confidencialidad
          </h2>
          <p>
            Todos los contenidos, metodologías, marcas, diseños e informes elaborados por {COMPANY_CONFIG.name}{' '}
            están protegidos por la normativa de propiedad intelectual e industrial. Tanto los datos de las
            empresas clientes como la identidad de los candidatos se tratan bajo estricta confidencialidad.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            4. Legislación aplicable y contacto
          </h2>
          <p>
            Estos términos se rigen por la legislación española. Para cualquier consulta legal o contractual,
            puedes escribirnos a{' '}
            <span className="font-medium text-[#0B1F3A] dark:text-white">
              <span>{COMPANY_CONFIG.emailUser}</span>
              <span>&#64;</span>
              <span>{COMPANY_CONFIG.emailDomain}</span>
            </span>{' '}
            o llamar al {COMPANY_CONFIG.phoneDisplay}.
          </p>
        </section>
      </div>
    </article>
  );
}
