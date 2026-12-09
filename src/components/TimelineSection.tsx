'use client';

import React, { useState } from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { ExperienceItem, EducationItem } from '@/types/portfolio';

interface TimelineSectionProps {
  experiences: ExperienceItem[];
  educations: EducationItem[];
}

export function TimelineSection({ experiences, educations }: TimelineSectionProps) {
  const [timelineFilter, setTimelineFilter] = useState<'all' | 'experience' | 'education'>('all');

  return (
    <section id="timeline" className="scroll-mt-24 space-y-8">
      {/* Filter Header */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(44,38,33,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A66A46]">
            <Award className="w-4 h-4" />
            <span>02 • Rekam Jejak Karir &amp; Akademik</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C2621] tracking-tight">
            Pengalaman Kerja &amp; Riwayat Pendidikan
          </h2>
        </div>

        <div className="inline-flex bg-[#F2EFE9] border border-[#E5DFD5] rounded-2xl p-1.5 self-start sm:self-auto">
          {[
            { key: 'all' as const, label: 'Semua' },
            { key: 'experience' as const, label: 'Pengalaman' },
            { key: 'education' as const, label: 'Pendidikan' }
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setTimelineFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                timelineFilter === tab.key
                  ? 'bg-[#587B54] text-[#FFFFFF]'
                  : 'text-[#665E57] hover:text-[#2C2621] hover:bg-[#FFFFFF]/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          timelineFilter === 'all' ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'
        } gap-8`}
      >
        {/* Kolom Pengalaman Kerja */}
        {(timelineFilter === 'all' || timelineFilter === 'experience') && (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E5DFD5] p-6 sm:p-8 shadow-[0_4px_20px_rgba(44,38,33,0.05)]">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#E5DFD5]">
              <div className="w-11 h-11 rounded-2xl bg-[#DCE6D8] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-[#587B54]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#2C2621]">Pengalaman Kerja</h3>
                <p className="text-xs text-[#665E57] font-medium">
                  Dedikasi profesional di bidang edukasi, web, dan desain
                </p>
              </div>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DDD6CA] space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#587B54] border-[3px] border-[#FFFFFF]" />

                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD5] group-hover:border-[#587B54]/50 p-5 transition space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#DCE6D8] text-[#3F5B3C]">
                        {exp.period}
                      </span>
                      <span className="text-xs font-semibold text-[#665E57]">
                        {exp.organization}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-extrabold text-[#2C2621]">{exp.role}</h4>

                    <p className="text-xs sm:text-sm text-[#665E57] leading-relaxed font-normal">
                      {exp.highlight}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Kolom Riwayat Pendidikan */}
        {(timelineFilter === 'all' || timelineFilter === 'education') && (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E5DFD5] p-6 sm:p-8 shadow-[0_4px_20px_rgba(44,38,33,0.05)]">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#E5DFD5]">
              <div className="w-11 h-11 rounded-2xl bg-[#F3E5DC] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#A66A46]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#2C2621]">Riwayat Pendidikan</h3>
                <p className="text-xs text-[#665E57] font-medium">
                  Kualifikasi akademik &amp; sertifikasi pendidik profesional
                </p>
              </div>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DDD6CA] space-y-6">
              {educations.map((edu) => (
                <div key={edu.id} className="relative group">
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#A66A46] border-[3px] border-[#FFFFFF]" />

                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD5] group-hover:border-[#A66A46]/50 p-4 sm:p-5 transition space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#F3E5DC] text-[#8C5636]">
                        {edu.year}
                      </span>
                      <span className="text-[11px] font-semibold text-[#665E57]">
                        {edu.badge}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-extrabold text-[#2C2621]">{edu.degree}</h4>

                    <p className="text-xs sm:text-sm text-[#A66A46] font-bold">
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
