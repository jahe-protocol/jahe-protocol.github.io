import React, { useState } from 'react';
import { ArrowUpRight, ShieldAlert, Cpu, Gauge, ShieldCheck, Layers, TrendingUp } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

const cardIcons = [Gauge, Cpu, ShieldCheck, TrendingUp];

export default function StageSelectorSection() {
  const { t } = useLanguage();
  const sel = t.stageSelector;
  const [activeId, setActiveId] = useState(sel.stages[0].id);
  const current = sel.stages.find((s) => s.id === activeId) || sel.stages[0];

  return (
    <section id="stages" className="py-24 sm:py-32 bg-[#F5F5F2] light-grid">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* PART A: 4 Executive Stakeholder Value Cards (CTO / Hardware Ops / CISO & Legal / CFO) */}
        {sel.decisionCards && (
          <div className="pb-20 mb-20 border-b border-black/[0.09]">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
                <div className="lg:col-span-7">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
                    {sel.valueEyebrow}
                  </div>
                  <h2 className="mt-4 text-[30px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12] text-balance">
                    {sel.valueTitle}
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.8] text-[#52525B]">
                    {sel.valueSubtitle}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sel.decisionCards.map((card, idx) => {
                const Icon = cardIcons[idx % cardIcons.length] || Layers;
                return (
                  <Reveal
                    key={card.title}
                    delay={idx * 60}
                    className="rounded-3xl surface-card surface-card-hover p-7 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#1D4ED8] font-semibold">
                          <span className="w-7 h-7 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8]/15 flex items-center justify-center text-[#1D4ED8]">
                            <Icon className="w-3.5 h-3.5 stroke-[2]" />
                          </span>
                          {card.role}
                        </span>
                        <span className="font-mono text-[11px] text-[#A1A1AA]">0{idx + 1}</span>
                      </div>

                      <h3 className="mt-5 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#0B0D12] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.82] text-[#52525B]">
                        {card.body}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/[0.07] font-mono text-[12px] font-semibold text-[#0B0D12]">
                      {card.stat}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {/* Dual-Engine Callout Card */}
        {sel.exportCalloutTitle && (
          <Reveal>
            <div className="mb-14 rounded-3xl surface-card p-7 sm:p-9 relative overflow-hidden">
              <div className="absolute inset-y-0 start-0 w-1.5 bg-gradient-to-b from-[#1D4ED8] via-[#3B82F6] to-[#38BDF8]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 flex items-start gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-2xl bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center mt-0.5">
                    <ShieldAlert className="w-5 h-5 stroke-[1.75]" />
                  </span>
                  <h3 className="text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] leading-snug text-[#0B0D12] text-balance">
                    {sel.exportCalloutTitle}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[14.5px] leading-[1.85] text-[#52525B]">
                    {sel.exportCalloutBody}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* PART B: 4 + 1 Modular Product Stage Selector */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
            <div className="lg:col-span-7">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
                {sel.eyebrow}
              </div>
              <h2 className="mt-3 text-[28px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#0B0D12] text-balance">
                {sel.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[14.5px] leading-[1.8] text-[#52525B]">
                {sel.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Segmented Architectural Pill Tabs */}
        <div className="p-1.5 rounded-2xl sm:rounded-3xl bg-black/[0.045] border border-black/[0.06] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
          {sel.stages.map((stage) => {
            const active = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`text-start px-4 sm:px-5 py-4 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer relative ${
                  active
                    ? 'bg-[#0B0D12] text-white shadow-[0_14px_30px_-14px_rgba(11,13,18,0.6)]'
                    : 'bg-transparent text-[#52525B] hover:bg-white/75 hover:text-[#0B0D12]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className={active ? 'text-[#60A5FA] font-semibold' : 'text-[#A1A1AA]'}>
                    {stage.step}
                  </span>
                  {stage.id === 'stage-custom' && (
                    <span
                      className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-medium ${
                        active
                          ? 'bg-[#3B82F6]/25 text-[#93C5FD]'
                          : 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                      }`}
                    >
                      CUSTOM
                    </span>
                  )}
                </div>
                <div
                  className={`mt-2 text-[14px] font-semibold leading-snug ${
                    active ? 'text-white' : 'text-[#18181B]'
                  }`}
                >
                  {stage.shortName || stage.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Animated Bento Detail Stage */}
        <div
          key={current.id}
          className="animate-panel-in mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          <div className="lg:col-span-8 rounded-3xl surface-card p-7 sm:p-11 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#1D4ED8] px-3 py-1 rounded-full bg-[#1D4ED8]/[0.08] border border-[#1D4ED8]/15">
                  <Cpu className="w-3.5 h-3.5" />
                  {current.modules}
                </span>
                <span className="text-[12.5px] font-medium text-[#71717A]">
                  {current.audience}
                </span>
              </div>

              <h3 className="mt-6 text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#0B0D12] leading-snug">
                {current.name}
              </h3>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F5F5F2] border border-black/[0.06] p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA]" />
                    {sel.bottleneckLabel}
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#52525B]">
                    {current.bottleneck}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#EFF6FF]/65 border border-[#1D4ED8]/15 p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#1D4ED8] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]" />
                    {sel.moduleLabel}
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#0B0D12]">
                    {current.solution}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-black/[0.07] flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13.5px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                {sel.independenceLabel}:
              </span>
              <span className="text-[#27272A] font-medium">{current.independence}</span>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl dark-card text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -top-24 -end-24 w-56 h-56 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 70%)',
              }}
            />

            <div className="relative divide-y divide-white/[0.09]">
              {current.outcomes.map((o) => (
                <div key={o.k} className="py-5 first:pt-0 last:pb-0">
                  <div className="font-mono text-[30px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white tabular">
                    {o.v}
                  </div>
                  <div className="mt-1 text-[12.5px] text-[#A1A1AA]">{o.k}</div>
                </div>
              ))}
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/[0.1]">
              <a
                href="#contact"
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 bg-white hover:bg-[#3B82F6] text-[#0B0D12] hover:text-white text-[13.5px] font-semibold tracking-wide transition-all duration-200 shadow-[0_12px_28px_-12px_rgba(255,255,255,0.25)]"
              >
                {sel.ctaStage}
                <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
