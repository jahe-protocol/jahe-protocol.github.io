import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function InteractiveGateSection() {
  const { t } = useLanguage();
  const [split, setSplit] = useState(50);
  const [activeIdx, setActiveIdx] = useState(0);
  const scenarios = t.simulator.scenarios;
  const current = scenarios[activeIdx] || scenarios[0];

  const presets = [25, 50, 75];

  return (
    <section
      id="simulator"
      className="py-24 sm:py-32 bg-white border-y border-black/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
                {t.simulator.eyebrow}
              </div>
              <h2 className="mt-4 text-[32px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12]">
                {t.simulator.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.8] text-[#52525B]">
                {t.simulator.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Scenario Pill Tabs + Quick Split Presets */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex-1 p-1.5 rounded-2xl bg-[#F5F5F2] border border-black/[0.06] grid grid-cols-1 md:grid-cols-3 gap-1.5">
            {scenarios.map((sc, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-start px-5 py-3.5 rounded-xl transition-all duration-250 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0D12] shadow-[0_6px_18px_-8px_rgba(11,13,18,0.2)] ring-1 ring-black/[0.05]'
                      : 'text-[#71717A] hover:text-[#0B0D12] hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className={active ? 'text-[#1D4ED8] font-semibold' : ''}>
                      {sc.code}
                    </span>
                    <span className="text-[10px] opacity-75">
                      {t.simulator.patentPrefix} {sc.patents}
                    </span>
                  </div>
                  <div className="mt-1 text-[14px] font-semibold">{sc.name}</div>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex self-start xl:self-center items-center gap-1 p-1 rounded-full bg-[#F5F5F2] border border-black/[0.06]"
            dir="ltr"
          >
            {presets.map((val) => {
              const active = Math.abs(split - val) <= 2;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSplit(val)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B0D12] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#0B0D12]'
                  }`}
                >
                  {val}%
                </button>
              );
            })}
          </div>
        </div>

        {/* Rounded Optical Comparator Viewport */}
        <div
          dir="ltr"
          className="mt-6 relative w-full h-[440px] sm:h-[520px] rounded-3xl overflow-hidden border border-black/[0.1] bg-[#ECECE8] shadow-[0_30px_70px_-30px_rgba(11,13,18,0.28)] select-none"
        >
          {/* RIGHT LAYER: Verified Crisp Optical State */}
          <div className="absolute inset-0">
            <img
              src="/images/prism-orthogonal.jpg"
              alt="Verified Optical Gate"
              className="w-full h-full object-cover object-center brightness-[1.04] contrast-[1.05]"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(270deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.28) 48%, rgba(29,78,216,0.06) 100%)',
              }}
            />
            {/* Optical Reticle Corner Brackets */}
            <div className="hidden sm:block absolute bottom-16 right-8 pointer-events-none">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/25 bg-white/85 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#1D4ED8] shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] animate-scan-pulse" />
                OPTICAL GATE // PASS · ZERO RAW RETENTION
              </div>
            </div>

            <div className="absolute top-6 right-5 sm:top-8 sm:right-8 text-right max-w-[265px] sm:max-w-[340px]">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide px-3.5 py-1.5 rounded-full bg-[#0B0D12] text-white shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                {current.rightLabel}
              </div>
              <div
                key={`r-${current.id}`}
                className="animate-panel-in mt-3 space-y-2.5 rounded-2xl bg-white/92 backdrop-blur-xl border border-black/[0.08] shadow-[0_16px_40px_-16px_rgba(11,13,18,0.22)] p-4 sm:p-5 text-left"
              >
                {current.rightMetrics.map((m) => (
                  <div
                    key={m.k}
                    className="flex items-baseline justify-between gap-3 border-b border-black/[0.06] last:border-0 pb-2 last:pb-0"
                  >
                    <span className="text-[12px] text-[#52525B]">{m.k}</span>
                    <span className="font-mono text-[12.5px] font-semibold text-[#1D4ED8] text-right tabular">
                      {m.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LEFT LAYER: Legacy Failure State */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img
              src="/images/prism-orthogonal.jpg"
              alt="Legacy Limitations"
              className="w-full h-full object-cover object-center grayscale contrast-150 brightness-[0.4] blur-[8px] scale-[1.04]"
              draggable={false}
            />
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 4px), linear-gradient(90deg, rgba(11,13,18,0.92) 0%, rgba(11,13,18,0.6) 65%, rgba(11,13,18,0.38) 100%)',
              }}
            />
            <div className="hidden sm:block absolute bottom-16 left-8 pointer-events-none">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-black/75 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-rose-300">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-scan-pulse" />
                ALERT // LEGACY BOUNDARY COMPROMISED
              </div>
            </div>

            <div className="absolute top-6 left-5 sm:top-8 sm:left-8 max-w-[265px] sm:max-w-[340px]">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide px-3.5 py-1.5 rounded-full bg-rose-500/20 backdrop-blur-md text-rose-200 border border-rose-400/40">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                {current.leftLabel}
              </div>
              <div
                key={`l-${current.id}`}
                className="animate-panel-in mt-3 space-y-2.5 rounded-2xl bg-[#0B0D12]/80 backdrop-blur-xl border border-white/[0.14] shadow-[0_16px_40px_-16px_rgba(0,0,0,0.65)] p-4 sm:p-5 text-white"
              >
                {current.leftMetrics.map((m) => (
                  <div
                    key={m.k}
                    className="flex items-baseline justify-between gap-3 border-b border-white/[0.09] last:border-0 pb-2 last:pb-0"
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

          {/* Precision Laser Divider Handle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white/95 shadow-[0_0_20px_rgba(59,130,246,0.65)] pointer-events-none z-20"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0B0D12] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] ring-2 ring-white/90">
              <MoveHorizontal className="w-4 h-4 stroke-[2]" />
            </div>
          </div>

          <input
            type="range"
            min={12}
            max={88}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label={t.simulator.dragHint}
            className="optical-slider absolute inset-0 w-full h-full z-30 m-0"
          />

          {/* Bottom Floating Status Bar */}
          <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 z-20 flex items-center justify-between pointer-events-none text-[11px]">
            <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white/90 border border-white/10">
              {t.simulator.legacyTag}
            </span>
            <span className="hidden sm:inline font-mono px-3 py-1 rounded-full bg-white/92 backdrop-blur-md text-[#0B0D12] border border-black/10 shadow-sm tabular">
              {t.simulator.dragHint} · {split}%
            </span>
            <span className="px-3 py-1 rounded-full bg-white/92 backdrop-blur-md text-[#0B0D12] border border-black/10 font-semibold shadow-sm">
              {t.simulator.verifiedTag}
            </span>
          </div>
        </div>

        {/* 3-Column Elevated Executive Takeaways */}
        <div id="challenges" className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {t.simulator.challenges.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 80}
              className="rounded-2xl bg-[#F5F5F2] border border-black/[0.07] p-7 surface-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-black/[0.07] font-mono text-[10.5px] font-medium text-[#52525B]">
                  {item.tag}
                </div>
                <h3 className="mt-4 text-[19px] font-semibold tracking-tight text-[#0B0D12] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-[#52525B]">
                  {item.breakthrough}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/[0.08] font-mono text-[12px] font-semibold text-[#1D4ED8]">
                {item.stat}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
