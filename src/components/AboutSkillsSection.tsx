'use client';

import React from 'react';
import { BookOpen, FileSpreadsheet, Palette, Code2 } from 'lucide-react';
import { SkillItem } from '@/types/portfolio';

interface AboutSkillsSectionProps {
  skills: SkillItem[];
}

export function AboutSkillsSection({ skills }: AboutSkillsSectionProps) {
  const renderSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'office':
        return <FileSpreadsheet className="w-6 h-6 text-[#587B54]" />;
      case 'design':
        return <Palette className="w-6 h-6 text-[#A66A46]" />;
      case 'webdev':
      default:
        return <Code2 className="w-6 h-6 text-[#587B54]" />;
    }
  };

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      {/* Header Card */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(44,38,33,0.05)] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A66A46]">
            <BookOpen className="w-4 h-4" />
            <span>01 • Tentang Saya &amp; Kompetensi</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C2621] tracking-tight">
            Keahlian Utama &amp; Penguasaan Teknologi
          </h2>
          <p className="text-[#665E57] font-normal max-w-2xl text-sm sm:text-base leading-relaxed">
            Kombinasi sinergis antara keahlian produktivitas perkantoran, kreativitas desain visual,
            dan rekayasa perangkat lunak modern berbasis kecerdasan artifisial.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="bg-[#F2EFE9] border border-[#E5DFD5] rounded-2xl px-4 py-3 text-center">
            <span className="block text-xl sm:text-2xl font-black text-[#587B54]">90%</span>
            <span className="text-[11px] text-[#665E57] font-semibold">Office</span>
          </div>
          <div className="bg-[#F2EFE9] border border-[#E5DFD5] rounded-2xl px-4 py-3 text-center">
            <span className="block text-xl sm:text-2xl font-black text-[#A66A46]">85%</span>
            <span className="text-[11px] text-[#665E57] font-semibold">Desain</span>
          </div>
          <div className="bg-[#F2EFE9] border border-[#E5DFD5] rounded-2xl px-4 py-3 text-center">
            <span className="block text-xl sm:text-2xl font-black text-[#587B54]">75%</span>
            <span className="text-[11px] text-[#665E57] font-semibold">Web &amp; AI</span>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skills.map((skill) => {
          const isDesign = skill.iconName === 'design';
          return (
            <div
              key={skill.id}
              className="group relative rounded-3xl bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#D5CEC2] p-6 sm:p-8 shadow-[0_4px_20px_rgba(44,38,33,0.05)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isDesign ? 'bg-[#F3E5DC]' : 'bg-[#DCE6D8]'
                    }`}
                  >
                    {renderSkillIcon(skill.iconName)}
                  </div>
                  <div className="text-right">
                    <span className="text-3xl sm:text-4xl font-black text-[#2C2621] tracking-tight">
                      {skill.percentage}%
                    </span>
                    <span className="block text-[11px] uppercase tracking-wider text-[#665E57] font-bold">
                      Tingkat Kemahiran
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-[#2C2621]">{skill.shortName}</h3>
                  <p className="text-sm text-[#665E57] leading-relaxed font-normal">
                    {skill.description}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-xs font-semibold text-[#665E57]">
                    <span>Penguasaan Materi &amp; Praktik</span>
                    <span className="text-[#2C2621] font-bold">{skill.percentage}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#EAE5DC] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${skill.color} transition-all duration-1000`}
                      style={{
                        width: `${skill.percentage}%`
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5DFD5] space-y-2">
                <span className="block text-xs font-bold text-[#665E57] uppercase tracking-wider">
                  Alat &amp; Teknologi Pendukung:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${skill.badgeBg}`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
