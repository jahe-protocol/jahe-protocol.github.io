import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StageSelectorSection from './components/StageSelectorSection';
import ResourcesSection from './components/ResourcesSection';
import InteractiveGateSection from './components/InteractiveGateSection';
import BenchmarkSection from './components/BenchmarkSection';
import ArchitectureSection from './components/ArchitectureSection';
import SolutionsSection from './components/SolutionsSection';
import PatentMatrixSection from './components/PatentMatrixSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F6F6F4] text-[#0D0D0F]">
        <Navbar />
        <main>
          <HeroSection />
          <StageSelectorSection />
          <ResourcesSection />
          <InteractiveGateSection />
          <BenchmarkSection />
          <ArchitectureSection />
          <SolutionsSection />
          <PatentMatrixSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
