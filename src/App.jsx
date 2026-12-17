import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StageSelectorSection from './components/StageSelectorSection';
import InteractiveGateSection from './components/InteractiveGateSection';
import ArchitectureSection from './components/ArchitectureSection';
import BenchmarkSection from './components/BenchmarkSection';
import PatentMatrixSection from './components/PatentMatrixSection';
import ResourcesSection from './components/ResourcesSection';
import SolutionsSection from './components/SolutionsSection';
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
          <InteractiveGateSection />
          <ArchitectureSection />
          <BenchmarkSection />
          <PatentMatrixSection />
          <ResourcesSection />
          <SolutionsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
