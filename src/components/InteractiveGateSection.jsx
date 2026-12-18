import React, { useState } from 'react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function InteractiveGateSection() {
  const { t } = useLanguage();
  const [split, setSplit] = useState(50);
  const [activeIdx, setActiveIdx] = useState(0);
  const scenarios = t.simulator.scenarios;
  const current = scenarios[activeIdx] || scenarios[0];

  return (
    <section
      id="simulator"
      className="py-24 sm:py-36 bg-white border-y border-black/[0.09]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#737373]">
                {t.simulator.eyebrow}
              </div>
              <h2 className="mt-4 text-[32px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0D0D0F]">
                {t.simulator.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.75] text-[#525252]">
                {t.simulator.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Scenario Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.1] bg-[#F6F6F4]">
          {scenarios.map((sc, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-start px-6 py-4.5 border-b md:border-b-0 md:border-e last:border-e-0 border-black/[0.09] transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0D0D0F]'
                    : 'text-[#737373] hover:text-[#0D0D0F] hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={active ? 'text-[#1E40AF] font-semibold' : ''}>
                    {sc.code}
                  </span>
                  <span className="text-[10.5px] opacity-75">
                    {t.simulator.patentPrefix} {sc.patents}
                  </span>
                </div>
                <div className="mt-1.5 text-[14.5px] font-medium">{sc.name}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Comparator (always LTR geometry for predictable dragging) */}
        <div
          dir="ltr"
          className="mt-6 relative w-full h-[420px] sm:h-[500px] overflow-hidden border border-black/[0.12] bg-[#ECECE8] select-none"
        >
          {/* RIGHT LAYER: Verified Crisp Optical State */}
          <div className="absolute inset-0">
            <img
              src="/images/prism-orthogonal.jpg"
              alt="Verified Optical Gate"
              className="w-full h-full object-cover object-center brightness-[1.04] contrast-[1.04]"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(270deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.22) 48%, rgba(30,64,175,0.04) 100%)',
              }}
            />
            {/* Subtle Precision Blue Optical Reticle (Right Side) */}
            <div className="hidden sm:block absolute bottom-16 right-10 pointer-events-none">
              <div className="border border-[#1E40AF]/35 bg-white/80 backdrop-blur-sm px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#1E40AF]">
                OPTICAL GATE // PASS · ZERO RAW RETENTION
              </div>
            </div>
            <div className="absolute top-6 right-6 sm:top-8 sm:right-8 text-right max-w-[270px] sm:max-w-[330px]">
              <div className="inline-block text-[11.5px] font-medium tracking-wide px-3 py-1 bg-[#0D0D0F] text-white">
                {current.rightLabel}
              </div>
              <div className="mt-3.5 space-y-2.5 bg-white/94 backdrop-blur-md border border-black/[0.1] p-4 sm:p-5 text-left">
                {current.rightMetrics.map((m) => (
                  <div
                    key={m.k}
                    className="flex items-baseline justify-between gap-3 border-b border-black/[0.06] last:border-0 pb-2 last:pb-0"
                  >
                    <span className="text-[12px] text-[#525252]">{m.k}</span>
                    <span className="font-mono text-[12.5px] font-semibold text-[#1E40AF] text-right tabular">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LEFT LAYER: Legacy High-Contrast Failure State (Darkened, Blurred, Scanline Artifact & Leak Reticle) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img
              src="/images/prism-orthogonal.jpg"
              alt="Legacy Limitations"
              className="w-full h-full object-cover object-center grayscale contrast-150 brightness-[0.42] blur-[7px] scale-[1.04]"
              draggable={false}
            />
            {/* Scanline & Macroblock Noise Pattern */}
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 4px), linear-gradient(90deg, rgba(12,12,16,0.92) 0%, rgba(12,12,16,0.58) 65%, rgba(12,12,16,0.38) 100%)',
              }}
            />
            {/* Subtle Warning Reticle (Left Side) */}
            <div className="hidden sm:block absolute bottom-16 left-10 pointer-events-none">
              <div className="border border-rose-400/50 bg-black/75 backdrop-blur-sm px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-rose-300">
                ALERT // LEGACY BOUNDARY COMPROMISED
              </div>
            </div>
            <div className="absolute top-6 left-6 sm:top-8 sm:left-8 max-w-[270px] sm:max-w-[330px]">
              <div className="inline-block text-[11.5px] font-medium tracking-wide px-3 py-1 bg-rose-500/20 backdrop-blur-md text-rose-200 border border-rose-400/40">
                {current.leftLabel}
              </div>
              <div className="mt-3.5 space-y-2.5 bg-black/80 backdrop-blur-md border border-white/15 p-4 sm:p-5 text-white">
                {current.leftMetrics.map((m) => (
                  <div
                    key={m.k}
                    className="flex items-baseline justify-between gap-3 border-b border-white/10 last:border-0 pb-2 last:pb-0"
                  >
                    <span className="text-[12px] text-white/70">{m.k}</span>
                    <span className="font-mono text-[12.5px] font-medium text-rose-300 text-right tabular">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Divider Handle */}
          <div
            className="absolute top-0 bottom-0 w-[1.5px] bg-[#0D0D0F] pointer-events-none z-20"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#0D0D0F] text-white flex items-center justify-center font-mono text-[10px] tracking-tighter shadow-lg border border-white/20">
              ◄►
            </div>
          </div>

          <input
            type="range"
            min={14}
            max={86}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label={t.simulator.dragHint}
            className="optical-slider absolute inset-0 w-full h-full z-30 m-0"
          />

          <div className="absolute bottom-4 inset-x-6 z-20 flex items-center justify-between pointer-events-none text-[11px]">
            <span className="px-2.5 py-0.5 bg-black/65 text-white/90">
              {t.simulator.legacyTag}
            </span>
            <span className="hidden sm:inline font-mono px-2.5 py-0.5 bg-white/90 text-[#0D0D0F] border border-black/10">
              {t.simulator.dragHint} · {split}%
            </span>
            <span className="px-2.5 py-0.5 bg-white/92 text-[#0D0D0F] border border-black/10 font-medium">
              {t.simulator.verifiedTag}
            </span>
          </div>
        </div>

        {/* 3-Column Executive Summary */}
        <div
          id="challenges"
          className="mt-16 pt-12 border-t border-black/[0.1] grid grid-cols-1 lg:grid-cols-3 gap-10"
        >
          {t.simulator.challenges.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <div className="text-[12px] font-medium text-[#737373]">
                {item.tag}
              </div>
              <h3 className="mt-2.5 text-[19px] font-semibold tracking-tight text-[#0D0D0F] leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.75] text-[#525252]">
                {item.breakthrough}
              </p>
              <div className="mt-4 pt-3 border-t border-black/[0.07] font-mono text-[12px] font-medium text-[#1E40AF]">
                {item.stat}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
