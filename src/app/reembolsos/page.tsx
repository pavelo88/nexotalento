import type { Metadata } from 'next';
import { COMPANY_CONFIG } from '../../config/company';

export const metadata: Metadata = {
  title: 'Política de Reembolsos y Garantía | Nexo Talento',
  description:
    'Condiciones de cancelación, reembolsos y garantía contractual de reposición de 3 a 6 meses en procesos de Executive Search de Nexo Talento.',
  alternates: { canonical: '/reembolsos' },
};

export default function ReembolsosPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 text-zinc-700 dark:text-zinc-300 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-zinc-200 pb-6 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008C7E] dark:text-emerald-400">
          Garantía Contractual y Cancelaciones
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white sm:text-4xl">
          Política de Reembolsos y Garantía de Reposición
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Última actualización: diciembre 2026 · {COMPANY_CONFIG.legalName}
        </p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            1. Garantía de reposición sin coste (3 a 6 meses)
          </h2>
          <p>
            Todos los procesos de Executive Search y selección directiva contratados con{' '}
            <strong>{COMPANY_CONFIG.legalName}</strong> incluyen{' '}
            <strong>{COMPANY_CONFIG.commitments.warrantyText}</strong> desde la fecha de incorporación del
            candidato seleccionado. Si el profesional causa baja voluntaria o no supera el periodo de prueba por
            causas imputables al encaje del perfil, activamos una nueva búsqueda de reposición sin honorarios
            adicionales.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            2. Cancelación de mandatos y reembolsos
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Antes del inicio de la búsqueda:</strong> si el cliente desiste del mandato por escrito antes
              de la sesión de kick-off y mapeo de mercado, se reembolsará el 100% del anticipo abonado en un plazo
              máximo de 10 días hábiles.
            </li>
            <li>
              <strong>Durante el proceso activo:</strong> los honorarios de inicio (retainer) cubren la
              investigación, headhunting directo y evaluación ejecutada hasta la fecha de cancelación, pudiendo
              aplicarse como crédito a otra vacante equivalente durante 6 meses.
            </li>
            <li>
              <strong>Servicios a éxito:</strong> no generan coste alguno si no se produce la incorporación efectiva
              del candidato.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            3. Procedimiento de solicitud
          </h2>
          <p>
            Para activar la garantía de reposición o solicitar una revisión de reembolso, envía un correo a{' '}
            <span className="font-medium text-[#0B1F3A] dark:text-white">
              <span>{COMPANY_CONFIG.emailUser}</span>
              <span>&#64;</span>
              <span>{COMPANY_CONFIG.emailDomain}</span>
            </span>{' '}
            indicando el número de mandato o factura. Nuestro equipo responderá en un máximo de 48 horas hábiles.
          </p>
        </section>
      </div>
    </article>
  );
}
