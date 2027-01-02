import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown, ShieldCheck, Cpu } from 'lucide-react';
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
              ? 'linear-gradient(270deg, rgba(245,245,242,0.96) 0%, rgba(245,245,242,0.84) 44%, rgba(245,245,242,0.18) 70%, rgba(245,245,242,0.02) 100%)'
              : 'linear-gradient(90deg, rgba(245,245,242,0.96) 0%, rgba(245,245,242,0.84) 44%, rgba(245,245,242,0.18) 70%, rgba(245,245,242,0.02) 100%)',
          }}
        />
        <div
          className="hidden md:block absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(59,130,246,0.09), transparent 65%)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-60"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,245,242,0) 0%, rgba(245,245,242,0.9) 70%, rgba(245,245,242,1) 100%)',
          }}
        />
      </div>

      {/* Main Executive Typographic Stage */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pt-32 sm:pt-40 pb-10 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] shadow-[0_2px_10px_-4px_rgba(11,13,18,0.12)]">
            <span className="w-2 h-2 rounded-full bg-[#1D4ED8] animate-scan-pulse shrink-0" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#3F3F46] font-medium">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1
            className="mt-6 font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12] text-balance"
            style={{ fontSize: 'clamp(30px, 4.3vw, 58px)' }}
          >
            <span className="block md:whitespace-nowrap">{t.hero.headlineLine1}</span>
            <span className="block md:whitespace-nowrap text-[#0B0D12]/80">
              {t.hero.headlineLine2}
            </span>
          </h1>

          <p className="mt-6 text-[15.5px] sm:text-[17px] leading-[1.82] text-[#3F3F46] max-w-2xl font-normal">
            {t.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white text-[13.5px] font-medium tracking-wide shadow-[0_14px_30px_-12px_rgba(11,13,18,0.55)] hover:shadow-[0_16px_34px_-12px_rgba(29,78,216,0.6)] transition-all duration-200"
            >
              {t.hero.ctaPrimary}
              <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#resources"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/85 backdrop-blur-md hover:bg-white text-[#0B0D12] text-[13.5px] font-medium tracking-wide border border-black/[0.1] shadow-[0_4px_14px_-6px_rgba(11,13,18,0.12)] hover:border-black/[0.2] transition-all duration-200"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Executive Proof Strip (3 Pillars: Safety, ROI, Safe Harbor) + Global Trust Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-12 pb-6 sm:pb-8 space-y-3">
        {/* 3-Card Proof Dock */}
        <div className="rounded-3xl bg-white/82 backdrop-blur-2xl border border-black/[0.08] shadow-[0_24px_60px_-28px_rgba(11,13,18,0.22)] p-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-10 gap-2 items-center">
            {t.hero.metrics.map((m) => (
              <div
                key={m.label}
                className="lg:col-span-3 min-w-0 rounded-2xl px-4 sm:px-5 py-4 hover:bg-white/95 transition-all duration-200 border border-transparent hover:border-black/[0.06]"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-mono text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] text-[#0B0D12] tabular">
                    {m.value}
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#1D4ED8]">
                    {m.unit}
                  </span>
                </div>
                <div className="mt-1 text-[12px] font-medium text-[#52525B] leading-snug">
                  {m.label}
                </div>
              </div>
            ))}

            <a
              href="#stages"
              className="hidden lg:flex lg:col-span-1 items-center justify-end px-3 h-full rounded-2xl text-[#52525B] hover:text-[#0B0D12] hover:bg-black/[0.03] transition-all group"
              title={t.hero.scrollCue}
              aria-label={t.hero.scrollCue}
            >
              <span className="w-10 h-10 rounded-full border border-black/[0.12] bg-white flex items-center justify-center group-hover:bg-[#0B0D12] group-hover:text-white group-hover:border-[#0B0D12] transition-all">
                <ArrowDown className="w-4 h-4 stroke-[2] group-hover:translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>

        {/* Institutional Trust Bar: China AI Law Draft + EU AI Act + US BIPA + Zero TEE Lock-In */}
        {t.hero.trustBar && (
          <div className="rounded-2xl bg-[#0B0D12]/[0.92] backdrop-blur-xl text-white border border-white/[0.1] px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-[12px]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#93C5FD] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t.hero.trustBar.regulatoryLabel}:
              </span>
              {t.hero.trustBar.regulatoryItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2 text-white/90 font-medium">
                  {idx > 0 && <span className="text-white/25">·</span>}
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 lg:border-s lg:border-white/[0.14] lg:ps-5 shrink-0">
              <Cpu className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span className="font-mono text-[11px] text-[#93C5FD] font-semibold">
                {t.hero.trustBar.siliconLabel}
              </span>
              <span className="text-white/30">·</span>
              <span className="text-white/85">{t.hero.trustBar.siliconValue}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
