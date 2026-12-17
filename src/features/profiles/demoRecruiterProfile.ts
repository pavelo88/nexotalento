import { INITIAL_JOBS } from '../../data/jobsData';
import type { PublicProfile } from './publicProfile';

const SHOWCASE_SLUGS = new Set([
  'nombre_recluta',
  'nombre-recluta',
  'demo_reclutador',
  'ejemplo_recluta',
]);

export function isDemoRecruiterSlug(slug: string): boolean {
  return SHOWCASE_SLUGS.has(slug.trim().toLowerCase());
}

export function getDemoRecruiterProfile(slug: string): PublicProfile {
  const normalized = slug.trim().toLowerCase();
  return {
    slug: normalized || 'nombre_recluta',
    name: 'Camila Mendoza',
    headline: 'Senior Talent Partner & Tech Recruiter · Executive Search y Atención Personalizada',
    summary:
      'Acompaño a empresas en crecimiento en España y Latinoamérica a incorporar perfiles directivos, comerciales y tecnológicos en 18 días hábiles. Combino headhunting confidencial, evaluación por competencias y acompañamiento personal para garantizar una experiencia transparente y humana tanto para el comité de contratación como para cada postulante.',
    location: 'Madrid · Quito · Remoto LATAM & España',
    published: true,
    isRecruiterPortal: false,
    isShowcaseDemo: true,
    availabilityBadge: 'Recibiendo postulaciones y briefings activos',
    specialties: [
      'Executive Search & C-Level',
      'Selección Tech & Digital',
      'Atención personalizada',
      'Evaluación Psicométrica',
      'Entrevistas STAR',
      'Employer Branding',
      'Onboarding Estratégico',
      'People Analytics',
    ],
    metrics: [
      { value: '18 días', label: 'Tiempo medio de terna' },
      { value: '98.4%', label: 'Retención a 12 meses' },
      { value: '+140', label: 'Contrataciones exitosas' },
      { value: '4.9/5', label: 'Experiencia al postulante' },
    ],
    selectionMethodology: [
      {
        step: '01',
        title: 'Parsing de CV & Afinidad con IA',
        description:
          'Cada postulación se analiza en segundos contra las competencias del puesto para priorizar talento real sin sesgos.',
      },
      {
        step: '02',
        title: 'Entrevista Estructurada & Screening 24/7',
        description:
          'Preguntas clave adaptadas al rol y validación de motivaciones, expectativas salariales y encaje cultural.',
      },
      {
        step: '03',
        title: 'Evaluación Psicométrica & Técnica',
        description:
          'Pruebas conductuales y casos prácticos medibles que respaldan la decisión del Hiring Manager con datos.',
      },
      {
        step: '04',
        title: 'Feedback Garantizado & Onboarding',
        description:
          'Comunicación clara en cada etapa del pipeline y seguimiento a los 30, 90 y 180 días del ingreso.',
      },
    ],
    experience: [
      {
        role: 'Senior Talent Partner & Lead Recruiter',
        company: 'Nexo Talento Consultores',
        period: '2022 – Actualidad',
        description:
          'Dirección de búsquedas directivas, comerciales y tecnológicas en España y LATAM. Procesos de selección a medida que redujeron el time-to-hire en un 45%.',
      },
      {
        role: 'Regional Talent Acquisition Specialist',
        company: 'Scaleup Fintech & SaaS LATAM',
        period: '2019 – 2022',
        description:
          'Escalado de equipos de ingeniería, producto y ventas B2B de 40 a 190 personas en 6 países con multiposting integrado y evaluaciones técnicas estandarizadas.',
      },
      {
        role: 'Consultora de Selección & Assessment',
        company: 'Consultora Boutique de RR. HH.',
        period: '2016 – 2019',
        description:
          'Evaluaciones psicométricas, entrevistas por competencias STAR y gestión integral de mandos medios para banca, consumo masivo y logística.',
      },
    ],
    education: [
      {
        title: 'Máster en Dirección de Personas y People Analytics',
        institution: 'IEBS Business School · España',
        period: '2021',
        details: 'Especialización en reclutamiento predictivo, métricas de talento y experiencia del empleado.',
      },
      {
        title: 'Licenciatura en Psicología Organizacional',
        institution: 'Universidad San Francisco de Quito',
        period: '2016',
        details: 'Evaluación psicométrica, entrevistas conductuales y cultura organizacional.',
      },
    ],
    links: [
      { label: 'Ver todas las vacantes', url: '/vacantes' },
      { label: 'Crear mi enlace nexotalento.com/tu_nombre', url: '/crear-perfil' },
    ],
    managedVacancies: INITIAL_JOBS,
  };
}
