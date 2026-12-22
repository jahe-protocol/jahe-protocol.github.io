import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function SolutionsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="solutions"
      className="py-24 sm:py-32 bg-white border-y border-black/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <Reveal>
          <div className="max-w-2xl pb-14">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
              {t.solutions.eyebrow}
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12]">
              {t.solutions.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#52525B]">
              {t.solutions.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.solutions.list.map((sol, idx) => (
            <Reveal
              key={sol.id}
              delay={idx * 70}
              className="rounded-3xl bg-[#F5F5F2]/75 hover:bg-white border border-black/[0.07] hover:border-[#1D4ED8]/25 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 shadow-[0_2px_12px_-8px_rgba(11,13,18,0.08)] hover:shadow-[0_22px_50px_-24px_rgba(11,13,18,0.2)] group"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.07] font-semibold text-[#0B0D12]">
                    <span className="font-mono text-[#1D4ED8]">0{idx + 1}</span>
                    <span className="text-black/20">|</span>
                    <span>{sol.badge}</span>
                  </span>
                  <span className="font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] font-medium">
                    {t.solutions.patentComboPrefix}: {sol.patents.join(' / ')}
                  </span>
                </div>

                <h3 className="mt-6 text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-snug text-[#0B0D12]">
                  {sol.title}
                </h3>

                <p className="mt-3 text-[14px] leading-[1.8] text-[#52525B]">
                  {sol.desc}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-black/[0.07] pt-5">
                  {sol.deliverables.map((d) => (
                    <li
                      key={d}
                      className="text-[13.5px] leading-relaxed text-[#27272A] flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]/70 mt-2 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-black/[0.08] flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                  {sol.outcomes.map((o) => (
                    <div
                      key={o.label}
                      className="rounded-xl bg-white border border-black/[0.06] px-3.5 py-2"
                    >
                      <div className="font-mono text-[18px] font-semibold text-[#0B0D12] tabular leading-tight">
                        {o.metric}
                      </div>
                      <div className="text-[11px] text-[#71717A] mt-0.5">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B0D12] group-hover:bg-[#1D4ED8] text-white text-[12.5px] font-medium transition-colors"
                >
                  {t.solutions.cta}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
