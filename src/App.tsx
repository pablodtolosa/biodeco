import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProgramSection } from './components/ProgramSection';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { SymptomSearchSection } from './components/SymptomSearchSection';
import { FechasSection } from './components/FechasSection';
import { InscripcionSection } from './components/InscripcionSection';
import { TestimonialesSection } from './components/TestimonialesSection';
import { ContactoSection } from './components/ContactoSection';
import { Footer } from './components/Footer';
import { ModuleData } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [isModuleModalOpen, setIsModuleModalOpen] = useState<boolean>(false);
  const [selectedModule, setSelectedModule] = useState<ModuleData | null>(null);
  const [preselectedCohortId, setPreselectedCohortId] = useState<string>('');

  const handleOpenModule = (module: ModuleData) => {
    setSelectedModule(module);
    setIsModuleModalOpen(true);
  };

  const handleOpenAllModules = () => {
    setSelectedModule(null);
    setIsModuleModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCohort = (cohortId: string) => {
    setPreselectedCohortId(cohortId);
    scrollToSection('inscripcion');
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#151c27] flex flex-col font-['Manrope',sans-serif] selection:bg-[#30568b] selection:text-white">
      
      {/* Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenSymptomSearch={() => scrollToSection('buscador')}
      />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <Hero
          onGoToRegistration={() => scrollToSection('inscripcion')}
          onGoToProgram={() => scrollToSection('programa')}
          onOpenSymptomSearch={() => scrollToSection('buscador')}
        />

        {/* Academic Program Section */}
        <ProgramSection
          onOpenAllModules={handleOpenAllModules}
          onSelectModule={handleOpenModule}
        />

        {/* Interactive Symptom Search Section */}
        <SymptomSearchSection
          onGoToRegistration={() => scrollToSection('inscripcion')}
        />

        {/* Cohort Dates & Schedule Section */}
        <FechasSection
          onSelectCohort={handleSelectCohort}
        />

        {/* Registration Section */}
        <InscripcionSection
          preselectedCohortId={preselectedCohortId}
        />

        {/* Testimonials & FAQs */}
        <TestimonialesSection />

        {/* Contact Section */}
        <ContactoSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Module Detail Modal */}
      <ModuleDetailModal
        isOpen={isModuleModalOpen}
        selectedModule={selectedModule}
        onClose={() => setIsModuleModalOpen(false)}
        onGoToRegistration={() => {
          setIsModuleModalOpen(false);
          scrollToSection('inscripcion');
        }}
      />

    </div>
  );
}
