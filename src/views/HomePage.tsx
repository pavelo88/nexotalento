import React, { lazy, Suspense } from 'react';
import { Hero } from '../components/Hero';
import { BragBar } from '../components/BragBar';
import { MetricStatsSection } from '../components/MetricStatsSection';
import { PageRoute, AgentType } from '../types';

const FeaturedVacanciesSummary = lazy(() =>
  import('../components/FeaturedVacanciesSummary').then((m) => ({ default: m.FeaturedVacanciesSummary })),
);
const SuccessStories = lazy(() =>
  import('../components/SuccessStories').then((m) => ({ default: m.SuccessStories })),
);
const FAQSection = lazy(() =>
  import('../components/FAQSection').then((m) => ({ default: m.FAQSection })),
);
const ContactSection = lazy(() =>
  import('../components/ContactSection').then((m) => ({ default: m.ContactSection })),
);
const SpecializationSectorsSection = lazy(() =>
  import('../components/SpecializationSectorsSection').then((m) => ({ default: m.SpecializationSectorsSection })),
);
const AreasEspecializacionSection = lazy(() =>
  import('../components/AreasEspecializacionSection').then((m) => ({ default: m.AreasEspecializacionSection })),
);
const JobhuntingTeaserSection = lazy(() =>
  import('../components/JobhuntingTeaserSection').then((m) => ({ default: m.JobhuntingTeaserSection })),
);

interface HomePageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenAIAgent: (agentType?: AgentType) => void;
  onOpenCVAnalyzer: () => void;
  onOpenJobSpecGenerator: () => void;
  selectedAgentType?: AgentType;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenAIAgent,
  onOpenCVAnalyzer,
}) => {
  return (
    <div className="w-full min-h-screen overflow-x-clip bg-[#F4F7F9] text-[#0B1F3A] transition-colors duration-200 dark:bg-[#061224] dark:text-[#F1F6FA]">
      <Hero
        onOpenAIAgent={onOpenAIAgent}
        onOpenCVAnalyzer={onOpenCVAnalyzer}
        onNavigate={onNavigate}
      />
      <BragBar />
      <MetricStatsSection />

      <Suspense
        fallback={
          <div className="flex h-32 items-center justify-center">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          </div>
        }
      >
        <JobhuntingTeaserSection onNavigate={onNavigate} />
        <FeaturedVacanciesSummary onNavigate={onNavigate} onOpenCVAnalyzer={onOpenCVAnalyzer} />
        <AreasEspecializacionSection onNavigate={onNavigate} />
        <SpecializationSectorsSection onNavigate={onNavigate} />
        <SuccessStories onNavigateToTestimonials={() => onNavigate('/testimonios')} />
        <FAQSection />
        <ContactSection />
      </Suspense>
    </div>
  );
};
