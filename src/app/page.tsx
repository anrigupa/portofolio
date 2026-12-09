'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Navbar } from '@/components/Navbar';
import { ThreeBackground } from '@/components/ThreeBackground';
import { HeroSection } from '@/components/HeroSection';
import { AboutSkillsSection } from '@/components/AboutSkillsSection';
import { TimelineSection } from '@/components/TimelineSection';
import { ContactSection } from '@/components/ContactSection';

export default function Home() {
  const portfolio = PORTFOLIO_DATA;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#2C2621] font-sans selection:bg-[#587B54] selection:text-[#FFFFFF] overflow-x-clip">
      {/* LAYER 0: ELEMEN 3D BACKGROUND CANVAS */}
      <ThreeBackground speedMultiplier={1} wireframeOpacity={0.3} />

      {/* NAVBAR */}
      <Navbar fullName={portfolio.fullName} onNavigate={scrollToSection} />

      {/* KONTEN UTAMA */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-16 sm:space-y-24">
        {/* 1. HERO SECTION */}
        <HeroSection
          fullName={portfolio.fullName}
          headline={portfolio.headline}
          professions={portfolio.professions}
          location={portfolio.location}
          about={portfolio.about}
          profileImageUrl={portfolio.profileImageUrl}
          onNavigate={scrollToSection}
        />

        {/* 2. ABOUT & SKILLS SECTION */}
        <AboutSkillsSection skills={portfolio.skills} />

        {/* 3. TIMELINE SECTION (PENGALAMAN & PENDIDIKAN) */}
        <TimelineSection
          experiences={portfolio.experiences}
          educations={portfolio.educations}
        />

        {/* 4. CONTACT SECTION */}
        <ContactSection
          contacts={portfolio.contacts}
          fullName={portfolio.fullName}
        />
      </main>
    </div>
  );
}
