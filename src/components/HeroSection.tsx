'use client';

import React from 'react';
import { Sparkles, MapPin, ChevronRight, Mail } from 'lucide-react';
import { ProfileAvatar } from './ProfileAvatar';

interface HeroSectionProps {
  fullName: string;
  headline: string;
  professions: string[];
  location: string;
  about: string;
  profileImageUrl: string;
  onNavigate: (id: string) => void;
}

export function HeroSection({
  fullName,
  headline,
  professions,
  location,
  about,
  profileImageUrl,
  onNavigate
}: HeroSectionProps) {
  return (
    <section id="hero" className="scroll-mt-24 pt-2 sm:pt-6">
      <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E5DFD5] p-6 sm:p-10 lg:p-14 shadow-[0_4px_20px_rgba(44,38,33,0.05)] overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          <ProfileAvatar photoUrl={profileImageUrl} name={fullName} />

          <div className="flex-1 text-center lg:text-left space-y-5">
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F3E5DC] text-[#A66A46] border border-[#E8D2C3]">
                <Sparkles className="w-3.5 h-3.5 text-[#A66A46]" />
                {headline}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F2EFE9] text-[#665E57] border border-[#E5DFD5]">
                <MapPin className="w-3.5 h-3.5 text-[#A66A46]" />
                {location}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2C2621] leading-tight">
                {fullName}
              </h1>
              <p className="text-lg sm:text-xl font-bold text-[#587B54]">
                {headline}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {professions.map((prof, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-[#F2EFE9] border border-[#E5DFD5] text-[#2C2621] text-xs sm:text-sm font-semibold hover:bg-[#DCE6D8]/60 transition"
                >
                  {prof}
                </span>
              ))}
            </div>

            <p className="text-[#665E57] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {about}
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="px-7 py-3.5 rounded-2xl bg-[#587B54] hover:bg-[#466343] text-[#FFFFFF] font-bold text-sm sm:text-base shadow-[0_4px_14px_rgba(44,38,33,0.08)] flex items-center gap-2 transition transform hover:-translate-y-0.5"
              >
                <span>Lihat Profil</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#F3E5DC] border-[1.5px] border-[#A66A46] text-[#A66A46] font-bold text-sm sm:text-base flex items-center gap-2 transition transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-[#A66A46]" />
                <span>Hubungi Saya</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
