import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HeroSection() {
  const { t, isRtl } = useLanguage();
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#ECECE8] overflow-hidden"
    >
      {/* Full-Bleed Studio Photography Backdrop with Subtle Depth */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-optical-module.jpg"
          alt="Precision Optical Sensor & Quartz Prism"
          className={`w-full h-full object-cover object-[72%_52%] sm:object-[62%_50%] transition-transform duration-700 ease-out will-change-transform ${
            isRtl ? '-scale-x-100' : ''
          }`}
          style={{
            transform: `${isRtl ? 'scaleX(-1) ' : ''}scale(1.03) translate3d(${(pointer.x - 50) * -0.18}px, ${(pointer.y - 50) * -0.12}px, 0)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, rgba(245,245,242,0.95) 0%, rgba(245,245,242,0.82) 40%, rgba(245,245,242,0.18) 68%, rgba(245,245,242,0.02) 100%)'
              : 'linear-gradient(90deg, rgba(245,245,242,0.95) 0%, rgba(245,245,242,0.82) 40%, rgba(245,245,242,0.18) 68%, rgba(245,245,242,0.02) 100%)',
          }}
        />
        {/* Subtle cursor-following optical sheen */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(59,130,246,0.09), transparent 65%)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,245,242,0) 0%, rgba(245,245,242,0.88) 70%, rgba(245,245,242,1) 100%)',
          }}
        />
      </div>

      {/* Main Executive Typographic Stage */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pt-36 sm:pt-44 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-black/[0.08] shadow-[0_2px_10px_-4px_rgba(11,13,18,0.12)]">
            <span className="w-2 h-2 rounded-full bg-[#1D4ED8] animate-scan-pulse" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#3F3F46] font-medium">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1
            className="mt-7 font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12] text-balance"
            style={{ fontSize: 'clamp(28px, 4.4vw, 60px)' }}
          >
            <span className="block md:whitespace-nowrap">{t.hero.headlineLine1}</span>
            <span className="block md:whitespace-nowrap text-[#0B0D12]/85">
              {t.hero.headlineLine2}
            </span>
          </h1>

          <p className="mt-7 text-[15.5px] sm:text-[17.5px] leading-[1.8] text-[#3F3F46] max-w-xl font-normal">
            {t.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href="#stages"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white text-[13.5px] font-medium tracking-wide shadow-[0_14px_30px_-12px_rgba(11,13,18,0.55)] hover:shadow-[0_16px_34px_-12px_rgba(29,78,216,0.6)] transition-all duration-200"
            >
              {t.hero.ctaPrimary}
              <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/85 backdrop-blur-md hover:bg-white text-[#0B0D12] text-[13.5px] font-medium tracking-wide border border-black/[0.1] shadow-[0_4px_14px_-6px_rgba(11,13,18,0.12)] hover:border-black/[0.2] transition-all duration-200"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Floating Frosted-Glass Executive Outcomes Dock */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-12 pb-6 sm:pb-8">
        <div className="rounded-3xl bg-white/78 backdrop-blur-2xl border border-black/[0.08] shadow-[0_24px_60px_-28px_rgba(11,13,18,0.22)] p-2">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
            {t.hero.metrics.map((m) => (
              <div
                key={m.label}
                className="min-w-0 rounded-2xl px-3.5 sm:px-5 py-4 sm:py-5 hover:bg-white/95 transition-all duration-200 border border-transparent hover:border-black/[0.06]"
              >
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="font-mono text-[20px] sm:text-[29px] font-semibold tracking-[-0.03em] text-[#0B0D12] tabular">
                    {m.value}
                  </span>
                  <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#1D4ED8]">
                    {m.unit}
                  </span>
                </div>
                <div className="mt-1 text-[11.5px] sm:text-[12px] font-medium text-[#52525B] leading-snug">
                  {m.label}
                </div>
              </div>
            ))}

            <a
              href="#stages"
              className="hidden lg:flex items-center justify-end gap-2.5 px-5 rounded-2xl text-[#52525B] hover:text-[#0B0D12] hover:bg-black/[0.03] transition-all group"
            >
              <span className="text-[12px] font-medium tracking-wide">
                {t.hero.scrollCue}
              </span>
              <span className="w-8 h-8 rounded-full border border-black/[0.1] bg-white flex items-center justify-center group-hover:bg-[#0B0D12] group-hover:text-white group-hover:border-[#0B0D12] transition-all">
                <ArrowDown className="w-3.5 h-3.5 stroke-[2] group-hover:translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
