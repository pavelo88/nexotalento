import type { Metadata } from 'next';
import { COMPANY_CONFIG } from '../../config/company';

export const metadata: Metadata = {
  title: 'Política de Privacidad RGPD | Nexo Talento Consultores',
  description:
    'Política de Privacidad y protección de datos personales de Nexo Talento Consultores S.L. conforme al RGPD (UE) 2016/679 y la LOPDGDD española.',
  alternates: { canonical: '/privacidad' },
};

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 text-zinc-700 dark:text-zinc-300 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-zinc-200 pb-6 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008C7E] dark:text-emerald-400">
          Cumplimiento RGPD / LOPDGDD
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white sm:text-4xl">
          Política de Privacidad y Protección de Datos
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Última actualización: diciembre 2026 · {COMPANY_CONFIG.legalName}
        </p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            1. Responsable del tratamiento
          </h2>
          <p>
            El responsable del tratamiento de los datos personales recabados a través de este sitio web es{' '}
            <strong>{COMPANY_CONFIG.legalName}</strong>, con domicilio social en{' '}
            {COMPANY_CONFIG.addresses.madrid.full}, teléfono {COMPANY_CONFIG.phoneDisplay} y correo de contacto{' '}
            <span className="font-medium text-[#0B1F3A] dark:text-white">
              <span>{COMPANY_CONFIG.emailUser}</span>
              <span>&#64;</span>
              <span>{COMPANY_CONFIG.emailDomain}</span>
            </span>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            2. Finalidad y base jurídica
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Empresas clientes:</strong> gestionar solicitudes de Executive Search, presupuestos y
              ejecución de mandatos de selección (ejecución de contrato y medidas precontractuales, art. 6.1.b RGPD).
            </li>
            <li>
              <strong>Candidatos y perfiles directivos:</strong> evaluar candidaturas, elaborar informes de
              adecuación y presentar perfiles a procesos activos con consentimiento expreso (art. 6.1.a RGPD).
            </li>
            <li>
              <strong>Medición y analítica web:</strong> únicamente cuando el usuario otorga su consentimiento en
              el banner de cookies (art. 6.1.a RGPD).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            3. Conservación y destinatarios
          </h2>
          <p>
            Los datos de candidatos se conservan durante un máximo de 24 meses desde la última actualización,
            salvo solicitud previa de supresión. Los datos de clientes se conservan durante la relación mercantil
            y los plazos legales de prescripción fiscal y mercantil. No cedemos datos a terceros salvo obligación
            legal o autorización expresa del candidato para un proceso concreto.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-[#0B1F3A] dark:text-white">
            4. Derechos de los interesados
          </h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento
            y portabilidad escribiendo a{' '}
            <span className="font-medium text-[#0B1F3A] dark:text-white">
              <span>{COMPANY_CONFIG.emailUser}</span>
              <span>&#64;</span>
              <span>{COMPANY_CONFIG.emailDomain}</span>
            </span>
            . Asimismo, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos
            (AEPD).
          </p>
        </section>
      </div>
    </article>
  );
}
