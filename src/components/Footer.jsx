import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import JaheMark from './JaheMark';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#09090B] text-[#F5F5F4] border-t border-white/[0.1] pt-16 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-14 border-b border-white/[0.1]">
          <div>
            <div className="text-[13px] font-medium text-white">
              {t.brandDisplay} · {t.brandSub}
            </div>
            <p className="mt-2 text-[13.5px] text-[#A1A1AA] max-w-md">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-[13px] text-[#A1A1AA]">
            {t.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Monumental Architectural Wordmark + Monogram */}
        <div className="py-12 sm:py-16 select-none flex items-center justify-center gap-6 sm:gap-10" dir="ltr">
          <JaheMark className="w-16 h-14 sm:w-28 sm:h-24 text-white/[0.92] shrink-0" />
          <div
            className="font-mono font-medium tracking-[0.22em] ps-[0.12em] leading-[0.88] text-white/[0.92]"
            style={{ fontSize: 'clamp(52px, 12vw, 172px)' }}
          >
            JAHE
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
