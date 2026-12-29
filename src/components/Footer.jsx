import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import BrandMark from './JaheMark';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#07080B] text-[#F5F5F4] border-t border-white/[0.08] pt-16 pb-10 overflow-hidden relative">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[260px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom, rgba(29,78,216,0.16), transparent 72%)',
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 text-[13.5px] font-medium text-white">
              <span className="inline-flex items-center justify-center w-8 h-7 rounded-lg bg-white/[0.08] border border-white/[0.1]">
                <BrandMark className="w-5 h-3.5 text-white" />
              </span>
              <span className="font-semibold tracking-[0.05em] text-white">
                {t.brandDisplay || 'JAHE Protocol'}
              </span>
              <span className="hidden sm:inline text-[12px] text-[#71717A] border-s border-white/15 ps-3">
                {t.brandSub}
              </span>
            </div>
            <p className="mt-3 text-[13.5px] text-[#A1A1AA] max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-[12.5px] text-[#A1A1AA] hover:text-white hover:bg-white/[0.07] transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Monumental Architectural Monogram + Wordmark */}
        <div className="py-12 sm:py-16 select-none flex flex-col items-center justify-center gap-5" dir="ltr">
          <BrandMark className="w-40 h-24 sm:w-56 sm:h-36 text-white/[0.9] shrink-0 drop-shadow-[0_0_40px_rgba(59,130,246,0.18)]" />
          <div className="font-mono text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.55em] text-white/[0.78] ps-[0.55em]">
            JAHE PROTOCOL
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#71717A]">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.bottomRight}</span>
        </div>
      </div>
    </footer>
  );
}
