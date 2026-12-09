'use client';

import React, { useState } from 'react';
import { Mail, Check, Copy, ArrowUpRight } from 'lucide-react';
import { ContactsInfo } from '@/types/portfolio';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './icons/BrandIcons';

interface ContactSectionProps {
  contacts: ContactsInfo;
  fullName: string;
}

export function ContactSection({ contacts, fullName }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const copyToClipboard = (text: string, keyLabel: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedKey(keyLabel);
      showToast(`${keyLabel} berhasil disalin!`);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      showToast('Gagal menyalin teks.');
    }
  };

  const contactItems = [
    {
      key: 'Email',
      label: 'Email Resmi',
      value: contacts.email,
      Icon: Mail,
      iconBg: 'bg-[#DCE6D8]',
      iconColor: 'text-[#587B54]',
      borderHover: 'hover:border-[#587B54]'
    },
    {
      key: 'LinkedIn',
      label: 'LinkedIn',
      value: contacts.linkedin,
      Icon: LinkedinIcon,
      iconBg: 'bg-[#F3E5DC]',
      iconColor: 'text-[#A66A46]',
      borderHover: 'hover:border-[#A66A46]'
    },
    {
      key: 'GitHub',
      label: 'GitHub',
      value: contacts.github,
      Icon: GithubIcon,
      iconBg: 'bg-[#DCE6D8]',
      iconColor: 'text-[#587B54]',
      borderHover: 'hover:border-[#587B54]'
    },
    {
      key: 'Instagram',
      label: 'Instagram',
      value: contacts.instagram,
      Icon: InstagramIcon,
      iconBg: 'bg-[#F3E5DC]',
      iconColor: 'text-[#A66A46]',
      borderHover: 'hover:border-[#A66A46]'
    }
  ];

  return (
    <>
      {/* Toast Notification Mengambang */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#587B54] text-[#2C2621] shadow-[0_4px_20px_rgba(44,38,33,0.1)] font-bold animate-fade-in">
          <Check className="w-5 h-5 text-[#587B54] shrink-0" />
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      <footer id="contact" className="scroll-mt-24 pt-4 pb-12">
        <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E5DFD5] p-6 sm:p-10 lg:p-12 shadow-[0_4px_20px_rgba(44,38,33,0.05)] overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F3E5DC] text-[#A66A46] border border-[#E8D2C3]">
              03 • Mari Berkolaborasi
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C2621] tracking-tight">
              Hubungi Saya &amp; Jejaring Sosial
            </h2>
            <p className="text-[#665E57] text-sm sm:text-base font-normal leading-relaxed">
              Terbuka untuk kolaborasi pengembangan web, pelatihan koding &amp; kecerdasan artifisial,
              maupun proyek desain kreatif. Klik kartu di bawah untuk menyalin kontak.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactItems.map((item) => {
              const IconComponent = item.Icon;
              return (
                <div
                  key={item.key}
                  className={`group rounded-2xl bg-[#FAF8F5] border border-[#E5DFD5] ${item.borderHover} p-5 transition flex flex-col justify-between gap-4 hover:shadow-[0_4px_20px_rgba(44,38,33,0.05)]`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.value, item.key)}
                      className="p-2 rounded-lg bg-[#FFFFFF] hover:bg-[#DCE6D8] text-[#2C2621] transition border border-[#E5DFD5]"
                      title={`Salin ${item.key}`}
                    >
                      {copiedKey === item.key ? (
                        <Check className="w-4 h-4 text-[#587B54]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#665E57]">
                      {item.label}
                    </span>
                    <p className="text-sm font-bold text-[#2C2621] truncate mt-0.5" title={item.value}>
                      {item.value}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E5DFD5] flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.value, item.key)}
                      className="text-[#587B54] hover:text-[#466343] font-bold flex items-center gap-1"
                    >
                      <span>Salin Kontak</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5DFD5] flex items-center justify-center text-center text-xs text-[#665E57]">
            <p className="font-normal">
              © {new Date().getFullYear()}{' '}
              <span className="text-[#2C2621] font-bold">{fullName}</span> • Guru Koding &amp; AI | Front-End Developer | Desainer Grafis
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
