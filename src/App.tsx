import { useAnchorLayout, useReveal } from './motion';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AISection } from './components/AISection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  useAnchorLayout();
  useReveal();
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Navbar onOpenResumeModal={() => setResumeModalOpen(true)} />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection onOpenResumeModal={() => setResumeModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <AISection />
        <SkillsSection />
        <EducationSection />
        <ContactSection onOpenResumeModal={() => setResumeModalOpen(true)} />
      </main>
      <Footer />
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}

export default App;
