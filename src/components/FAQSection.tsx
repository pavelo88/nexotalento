import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: '¿En qué se diferencia Nexo Talento de una agencia de empleo tradicional?',
    answer:
      'Operamos como firma boutique de Executive Search y Headhunting con atención personalizada de un consultor senior. Realizamos búsqueda directa confidencial de profesionales en activo y entregamos evaluaciones estructuradas sin ruido.',
  },
  {
    question: '¿Cuánto tiempo tarda un proceso de selección ejecutiva?',
    answer:
      'Nuestro compromiso estándar es la entrega de la terna final validada en 18 días hábiles desde la aprobación del briefing de posición.',
  },
  {
    question: '¿Qué garantía ofrecen ante una posible desvinculación?',
    answer:
      'Garantía contractual de reposición de 3 a 6 meses según el nivel de la vacante. Si el candidato no supera el periodo de prueba, reiniciamos el proceso sin coste adicional de honorarios.',
  },
  {
    question: '¿Cómo funciona el enlace personal nexotalento.com/tu_nombre?',
    answer:
      'En /crear-perfil puedes subir tu CV en PDF, Word o imagen junto con tu foto. La IA ordena tu perfil, te genera un PDF listo para compartir y publica tu sitio personal en nexotalento.com/tu_nombre.',
  },
  {
    question: '¿Cómo garantizan la confidencialidad en puestos directivos?',
    answer:
      'Firmamos un Acuerdo de Confidencialidad (NDA) antes de iniciar cualquier prospección y no revelamos identidad de la empresa contratante hasta validar y autorizar cada entrevista.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="nexo-section-kicker">Preguntas frecuentes</p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#0B1F3A] dark:text-white sm:text-4xl">
            Respuestas claras antes de empezar.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-zinc-200/80 border-y border-zinc-200/80 dark:divide-white/[0.08] dark:border-[#94C5DC]/15">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-heading text-base font-semibold text-[#0B1F3A] dark:text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0B1F3A] dark:text-white' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-[#EAF1F4] p-6 text-center dark:border-[#94C5DC]/15 dark:bg-[#0B1C34] sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
              ¿Tienes una búsqueda específica en mente?
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Habla directamente con un Senior Talent Partner hoy mismo.
            </p>
          </div>
          <a
            href={COMPANY_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nexo-primary-button inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
