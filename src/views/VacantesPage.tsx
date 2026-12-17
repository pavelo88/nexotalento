import React from 'react';
import { JobsPortal } from '../components/JobsPortal';
import { PageRoute } from '../types';
import { useTheme } from '../context/ThemeContext';
import { VacancyCampaignHero } from '../components/vacancies/VacancyCampaignHero';
import { SectionReveal } from '../components/motion/NexoMotionPrimitives';

interface VacantesPageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenCVAnalyzer: () => void;
}

export const VacantesPage: React.FC<VacantesPageProps> = ({
  onNavigate,
  onOpenCVAnalyzer
}) => {
  const { theme } = useTheme();

  return (
    <div className={`pt-24 sm:pt-28 pb-20 relative overflow-x-clip min-h-screen transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#061224] text-[#F1F6FA]' : 'bg-[#F4F7F9] text-[#0B1F3A]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionReveal delay={0}>
          <VacancyCampaignHero onNavigate={onNavigate} />
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <JobsPortal
            onOpenCVAnalyzer={onOpenCVAnalyzer}
            isFullPage={true}
          />
        </SectionReveal>
      </div>
    </div>
  );
};
