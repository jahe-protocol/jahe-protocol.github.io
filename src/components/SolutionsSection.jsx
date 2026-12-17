import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SolutionsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="solutions"
      className="py-24 sm:py-36 bg-white border-y border-black/[0.1]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="max-w-2xl pb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#737373]">
            {t.solutions.eyebrow}
          </div>
          <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0D0D0F]">
            {t.solutions.title}
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-[#525252]">
            {t.solutions.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-s border-black/[0.1]">
          {t.solutions.list.map((sol, idx) => (
            <div
              key={sol.id}
              className="p-8 sm:p-10 border-e border-b border-black/[0.1] flex flex-col justify-between bg-white hover:bg-[#F6F6F4]/70 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[12px] text-[#737373]">
                  <span className="font-medium text-[#0D0D0F]">
                    0{idx + 1} · {sol.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#1E40AF]">
                    {t.solutions.patentComboPrefix}: {sol.patents.join(' / ')}
                  </span>
                </div>

                <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] leading-snug text-[#0D0D0F]">
                  {sol.title}
                </h3>

                <p className="mt-3 text-[14px] leading-[1.75] text-[#525252]">
                  {sol.desc}
                </p>

                <ul className="mt-6 space-y-2 border-t border-black/[0.07] pt-5">
                  {sol.deliverables.map((d) => (
                    <li
                      key={d}
                      className="text-[13.5px] leading-relaxed text-[#262626] flex items-start gap-2.5"
                    >
                      <span className="font-mono text-[#737373] select-none">—</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-black/[0.08] flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-wrap gap-6">
                  {sol.outcomes.map((o) => (
                    <div key={o.label}>
                      <div className="font-mono text-[20px] font-medium text-[#0D0D0F] tabular">
                        {o.metric}
                      </div>
                      <div className="text-[11.5px] text-[#737373] mt-0.5">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#0D0D0F] hover:text-[#1E40AF] transition-colors"
                >
                  {t.solutions.cta}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
