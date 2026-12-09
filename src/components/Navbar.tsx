'use client';

import React, { useState } from 'react';
import { Mail } from 'lucide-react';

interface NavbarProps {
  fullName: string;
  onNavigate: (id: string) => void;
}

export function Navbar({ fullName, onNavigate }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Beranda' },
    { id: 'skills', label: 'Tentang & Keahlian' },
    { id: 'timeline', label: 'Pengalaman & Pendidikan' },
    { id: 'contact', label: 'Kontak' }
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/90 backdrop-blur-md shadow-[0_4px_20px_rgba(44,38,33,0.03)] transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand / Logo Personal */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E5DFD5] p-0.5 shadow-sm group-hover:border-[#587B54] transition-all duration-300 shrink-0">
            <div className="w-full h-full bg-[#FFFFFF] rounded-[10px] flex items-center justify-center overflow-hidden">
              {!logoError ? (
                <img
                  src="/logo.webp"
                  alt="Logo"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain p-0.5 rounded-[9px]"
                />
              ) : (
                <span className="font-mono font-black text-xs text-[#2C2621] tracking-tighter">
                  &lt;/&gt;
                </span>
              )}
            </div>
          </div>

          <div>
            <span className="block text-sm font-extrabold tracking-tight text-[#2C2621] group-hover:text-[#587B54] transition">
              {fullName}
            </span>
            <span className="block text-[11px] text-[#A66A46] font-semibold tracking-wide">
              Portfolio &amp; Curriculum Vitae
            </span>
          </div>
        </button>

        {/* Menu Navigasi Single Page */}
        <nav className="hidden md:flex items-center gap-1 bg-[#F2EFE9] border border-[#E5DFD5] rounded-xl p-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#665E57] hover:text-[#2C2621] hover:bg-[#FFFFFF]/80 transition"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Tombol CTA Cepat ke Kontak */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 rounded-xl bg-[#587B54] hover:bg-[#466343] text-xs font-bold text-[#FFFFFF] shadow-sm flex items-center gap-1.5 transition"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Hubungi Saya</span>
          </button>
        </div>
      </div>
    </header>
  );
}
