import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HeroSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between bg-[#ECECE8] overflow-hidden"
    >
      {/* Full-Bleed Studio Photography Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-optical-module.jpg"
          alt="JAHE Precision Optical Sensor & Quartz Prism"
          className={`w-full h-full object-cover object-[72%_52%] sm:object-[62%_50%] scale-[1.01] ${
            isRtl ? '-scale-x-100' : ''
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, rgba(244,244,241,0.94) 0%, rgba(244,244,241,0.78) 42%, rgba(244,244,241,0.14) 70%, rgba(244,244,241,0.0) 100%)'
              : 'linear-gradient(90deg, rgba(244,244,241,0.94) 0%, rgba(244,244,241,0.78) 42%, rgba(244,244,241,0.14) 70%, rgba(244,244,241,0.0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'linear-gradient(180deg, rgba(244,244,241,0) 0%, rgba(244,244,241,0.9) 72%, rgba(246,246,244,1) 100%)',
          }}
        />
      </div>

      {/* Main Executive Typographic Stage */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pt-36 sm:pt-44 pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#525252]">
            {t.hero.eyebrow}
          </div>

          <h1
            className="mt-6 font-medium tracking-[-0.03em] leading-[1.15] text-[#0D0D0F] text-balance"
            style={{ fontSize: 'clamp(32px, 4.1vw, 56px)' }}
          >
            <span className="block md:whitespace-nowrap">{t.hero.headlineLine1}</span>
            <span className="block md:whitespace-nowrap">{t.hero.headlineLine2}</span>
          </h1>

          <p className="mt-7 text-[15.5px] sm:text-[17px] leading-[1.8] text-[#3F3F46] max-w-xl font-normal">
            {t.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#stages"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D0D0F] hover:bg-[#1E40AF] text-white text-[13.5px] font-medium tracking-wide transition-colors"
            >
              {t.hero.ctaPrimary}
              <ArrowUpRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/80 backdrop-blur-md hover:bg-white text-[#0D0D0F] text-[13.5px] font-medium tracking-wide border border-black/[0.14] transition-colors"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Integrated Executive Outcomes Strip */}
      <div className="relative z-10 border-t border-black/[0.1] bg-[#F6F6F4]/85 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.09]">
            {t.hero.metrics.map((m) => (
              <div key={m.label} className="py-6 sm:py-7 lg:px-6 first:lg:ps-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#0D0D0F] tabular">
                    {m.value}
                  </span>
                  <span className="text-[12px] font-medium text-[#1E40AF]">
                    {m.unit}
                  </span>
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[#27272A]">
                  {m.label}
                </div>
              </div>
            ))}

            <a
              href="#stages"
              className="hidden lg:flex items-center justify-end gap-3 ps-6 text-[#525252] hover:text-[#0D0D0F] transition-colors group"
            >
              <span className="text-[12px] tracking-wider">
                {t.hero.scrollCue}
              </span>
              <ArrowDown className="w-4 h-4 stroke-[1.5] group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
