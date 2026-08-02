import React, { useState, useCallback, Suspense } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { SeoHead } from './components/SeoHead';
import { Service } from './types';

import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';

// Lazy-loaded secondary content sections
const WhyChooseMe = React.lazy(() => import('./components/WhyChooseMe').then(m => ({ default: m.WhyChooseMe })));
const ProcessSection = React.lazy(() => import('./components/ProcessSection').then(m => ({ default: m.ProcessSection })));
const BlogSection = React.lazy(() => import('./components/BlogSection').then(m => ({ default: m.BlogSection })));
const CertificationsSection = React.lazy(() => import('./components/CertificationsSection').then(m => ({ default: m.CertificationsSection })));

const SectionSkeleton: React.FC = () => (
  <div className="w-full py-16 px-4 max-w-7xl mx-auto flex flex-col items-center justify-center opacity-40 animate-pulse">
    <div className="h-4 w-32 bg-emerald-500/20 rounded-full mb-3" />
    <div className="h-8 w-64 bg-slate-700/30 rounded-xl mb-6" />
    <div className="h-32 w-full max-w-4xl rounded-2xl bg-slate-800/20 border border-white/5" />
  </div>
);

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleSelectService = (service: Service) => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const inputEl = document.getElementById('contact-name-input');
        if (inputEl) inputEl.focus();
      }, 400);
    }
  };

  const handleOpenResume = useCallback(() => {
    setResumeModalOpen(true);
  }, []);

  const handleCloseResume = useCallback(() => {
    setResumeModalOpen(false);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans relative selection:bg-[#10B981] selection:text-slate-950 ${
        isDark ? 'bg-[#090D16] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic SEO Meta Tags & Schema Markup */}
      <SeoHead />

      {/* Loading Preloader */}
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Custom Cursor Follower */}
      <CustomCursor />

      {/* Floating Navigation Header */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* Main Sections */}
      <main className="relative">
        <Hero onOpenResume={handleOpenResume} />
        <About />
        <SkillsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProjectsSection />
        <ExperienceTimeline />
        <TestimonialsSection />
        
        <Suspense fallback={<SectionSkeleton />}>
          <WhyChooseMe />
          <ProcessSection />
          <BlogSection />
          <CertificationsSection />
        </Suspense>

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Curriculum Vitae Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={handleCloseResume}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}


