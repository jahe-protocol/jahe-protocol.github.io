import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function StageSelectorSection() {
  const { t } = useLanguage();
  const sel = t.stageSelector;
  const [activeId, setActiveId] = useState(sel.stages[0].id);
  const current = sel.stages.find((s) => s.id === activeId) || sel.stages[0];

  return (
    <section id="stages" className="py-24 sm:py-32 bg-[#F6F6F4]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Export Privacy Risk Callout Strip */}
        {sel.exportCalloutTitle && (
          <Reveal>
            <div className="mb-14 p-7 sm:p-9 bg-white border border-black/[0.1] border-s-[3px] border-s-[#1E40AF] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <h3 className="text-[20px] sm:text-[23px] font-medium tracking-[-0.02em] leading-snug text-[#0D0D0F] text-balance">
                  {sel.exportCalloutTitle}
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[14.5px] leading-[1.8] text-[#525252]">
                  {sel.exportCalloutBody}
                </p>
              </div>
            </div>
          </Reveal>
        )}

        {/* Clean Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#737373]">
                {sel.eyebrow}
              </div>
              <h2 className="mt-4 text-[30px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.15] text-[#0D0D0F] text-balance">
                {sel.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.75] text-[#525252]">
                {sel.subtitle}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Balanced Horizontal 5-Tab Architectural Selector (4 Stages + Bespoke) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-black/[0.12] bg-white">
          {sel.stages.map((stage) => {
            const active = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`text-start px-5 py-5 border-b lg:border-b-0 border-e last:border-e-0 border-black/[0.09] transition-all cursor-pointer relative ${
                  active
                    ? 'bg-[#0D0D0F] text-white'
                    : 'bg-white text-[#525252] hover:bg-[#F6F6F4] hover:text-[#0D0D0F]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={active ? 'text-[#60A5FA]' : 'text-[#A3A3A3]'}>
                    {stage.step}
                  </span>
                  {stage.id === 'stage-custom' && (
                    <span
                      className={`text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 ${
                        active
                          ? 'bg-white/15 text-white'
                          : 'bg-[#1E40AF]/10 text-[#1E40AF]'
                      }`}
                    >
                      CUSTOM
                    </span>
                  )}
                </div>
                <div
                  className={`mt-2.5 text-[14.5px] font-semibold leading-snug ${
                    active ? 'text-white' : 'text-[#0D0D0F]'
                  }`}
                >
                  {stage.shortName || stage.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Wide Balanced Two-Column Detail Canvas */}
        <div className="border-x border-b border-black/[0.12] bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Left 8 Cols: Structured Overview */}
          <div className="lg:col-span-8 p-7 sm:p-11 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#1E40AF] px-2.5 py-1 bg-[#1E40AF]/[0.07]">
                  {current.modules}
                </span>
                <span className="text-[12.5px] text-[#737373]">
                  {current.audience}
                </span>
              </div>

              <h3 className="mt-5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#0D0D0F] leading-snug">
                {current.name}
              </h3>

              {/* Side-by-Side Challenge vs Solution (clean visual balance, no wall of text) */}
              <div className="mt-8 pt-7 border-t border-black/[0.08] grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#737373]">
                    {sel.bottleneckLabel}
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.8] text-[#525252]">
                    {current.bottleneck}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#1E40AF]">
                    {sel.moduleLabel}
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.8] text-[#0D0D0F]">
                    {current.solution}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.08] flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13.5px]">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#737373]">
                {sel.independenceLabel}:
              </span>
              <span className="text-[#262626]">{current.independence}</span>
            </div>
          </div>

          {/* Right 4 Cols: Precision Metrics & Direct CTA */}
          <div className="lg:col-span-4 bg-[#FAFAF8] border-t lg:border-t-0 lg:border-s border-black/[0.1] p-7 sm:p-10 flex flex-col justify-between">
            <div className="divide-y divide-black/[0.08]">
              {current.outcomes.map((o) => (
                <div key={o.k} className="py-5 first:pt-0 last:pb-0">
                  <div className="font-mono text-[30px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#0D0D0F] tabular">
                    {o.v}
                  </div>
                  <div className="mt-1 text-[12.5px] text-[#737373]">{o.k}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.08]">
              <a
                href="#contact"
                className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0D0D0F] hover:bg-[#1E40AF] text-white text-[13.5px] font-medium tracking-wide transition-colors"
              >
                {sel.ctaStage}
                <ArrowUpRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Foundation Strip */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-black/[0.12]">
          {sel.whyPoints.map((pt, idx) => (
            <Reveal
              key={pt.k}
              delay={idx * 70}
              className="pt-8 md:pe-8 last:md:pe-0"
            >
              <div className="font-mono text-[11px] text-[#1E40AF]">
                0{idx + 1}
              </div>
              <h3 className="mt-2.5 text-[17px] font-semibold tracking-tight text-[#0D0D0F]">
                {pt.k}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-[#525252]">
                {pt.v}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
