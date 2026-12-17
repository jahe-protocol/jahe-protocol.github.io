import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PatentMatrixSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [expandedCode, setExpandedCode] = useState(null);

  const visiblePatents =
    filter === 'all'
      ? t.patents.list
      : t.patents.list.filter((p) => p.layer === filter);

  return (
    <section id="patents" className="py-24 sm:py-36 bg-[#F6F6F4]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-black/[0.12]">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#737373]">
              {t.patents.eyebrow}
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0D0D0F]">
              {t.patents.title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#525252]">
              {t.patents.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {t.patents.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setExpandedCode(null);
                  }}
                  className={`pb-2 text-[13px] font-medium transition-colors border-b-2 cursor-pointer ${
                    active
                      ? 'text-[#0D0D0F] border-[#0D0D0F]'
                      : 'text-[#737373] border-transparent hover:text-[#0D0D0F]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-12 gap-4 py-3.5 border-b border-black/[0.08] font-mono text-[11px] text-[#737373]">
          <div className="col-span-2">{t.patents.headers.code}</div>
          <div className="col-span-2">{t.patents.headers.stage}</div>
          <div className="col-span-6">{t.patents.headers.value}</div>
          <div className="col-span-2 text-end">{t.patents.headers.action}</div>
        </div>

        <div className="divide-y divide-black/[0.1] border-b border-black/[0.1]">
          {visiblePatents.map((patent) => {
            const isOpen = expandedCode === patent.code;
            return (
              <div key={patent.code} className={isOpen ? 'bg-white' : 'bg-transparent'}>
                <button
                  type="button"
                  onClick={() => setExpandedCode(isOpen ? null : patent.code)}
                  className="w-full text-start py-6 px-3 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center hover:bg-white/75 transition-colors cursor-pointer"
                >
                  <div className="md:col-span-2">
                    <div className="font-mono text-[12px] text-[#1E40AF] font-medium">
                      {patent.officialAppNo || patent.code}
                    </div>
                    <div className="mt-1 inline-block font-mono text-[10px] tracking-wide px-1.5 py-0.5 bg-[#0D0D0F]/[0.06] text-[#525252]">
                      {t.patents.statusLabel || 'Patent Pending (Filed Dec 2026)'}
                    </div>
                  </div>
                  <div className="md:col-span-2 text-[13px] text-[#525252]">
                    {patent.layerLabel}
                  </div>
                  <div className="md:col-span-6">
                    <div className="text-[16.5px] font-semibold text-[#0D0D0F] leading-snug">
                      {patent.execTitle}
                    </div>
                    <div className="mt-1 text-[13px] text-[#525252] leading-relaxed">
                      {patent.execSummary}
                    </div>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end items-center gap-2 text-[12px] font-medium text-[#525252]">
                    <span>{isOpen ? t.patents.collapse : t.patents.expand}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.75]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.75]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-8 pt-2 border-t border-black/[0.06] bg-white">
                    <div className="pt-4 pb-5 border-b border-black/[0.06] flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-[13.5px] text-[#525252]">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#737373] me-2">
                          {t.patents.officialTitleLabel}
                        </span>
                        <span className="font-medium text-[#0D0D0F]">{patent.title}</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#737373]">
                        {t.patents.claimsBadge}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
                      <div className="lg:col-span-7 space-y-5">
                        <div>
                          <div className="text-[12px] font-semibold text-[#737373]">
                            {t.patents.mechLabel}
                          </div>
                          <ul className="mt-3 space-y-2.5">
                            {patent.mechanisms.map((m, i) => (
                              <li
                                key={m}
                                className="flex items-start gap-3 text-[13.5px] leading-[1.7] text-[#111111]"
                              >
                                <span className="font-mono text-[11px] text-[#1E40AF] mt-0.5 shrink-0">
                                  0{i + 1}
                                </span>
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between bg-[#F6F6F4] border border-black/[0.08] p-6">
                        <div>
                          <div className="text-[12px] font-semibold text-[#737373]">
                            {t.patents.metricsLabel}
                          </div>
                          <div className="mt-4 divide-y divide-black/[0.07]">
                            {patent.metrics.map((m) => (
                              <div
                                key={m.k}
                                className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                              >
                                <span className="text-[12.5px] text-[#525252]">
                                  {m.k}
                                </span>
                                <span className="font-mono text-[13px] font-medium text-[#0D0D0F] text-end tabular">
                                  {m.v}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-black/[0.08] flex items-center justify-end">
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1E40AF] hover:underline"
                          >
                            {t.patents.inquireCta}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
