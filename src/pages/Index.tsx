import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import OtherProjectsSection from '@/components/OtherProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import BuildArchiveSection from '@/components/BuildArchiveSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import DesktopCursorGlow from '@/components/motion/DesktopCursorGlow';
import {
  BackToTopButton,
  ScrollProgressBar,
} from '@/components/motion/MotionPrimitives';

const Index = () => {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#070910] text-[#F8FAFC] overflow-x-hidden">
        <DesktopCursorGlow />
        <ScrollProgressBar />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <OtherProjectsSection />
          <SkillsSection />
          <EducationSection />
          <BuildArchiveSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
    </SmoothScrollProvider>
  );
};

export default Index;
