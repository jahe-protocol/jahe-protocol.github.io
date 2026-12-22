import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PatentMatrixSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [expandedCode, setExpandedCode] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);

  const visiblePatents =
    filter === 'all'
      ? t.patents.list
      : t.patents.list.filter((p) => p.layer === filter);

  const countFor = (id) =>
    id === 'all'
      ? t.patents.list.length
      : t.patents.list.filter((p) => p.layer === id).length;

  const handleCopy = async (e, code) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="patents" className="py-24 sm:py-32 bg-[#F5F5F2] light-grid">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
              {t.patents.eyebrow}
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0D12]">
              {t.patents.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#52525B]">
              {t.patents.subtitle}
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-black/[0.045] border border-black/[0.06] self-start lg:self-end">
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
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[12.5px] font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0B0D12] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#0B0D12] hover:bg-white/75'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/15 text-[#93C5FD]'
                        : 'bg-black/[0.06] text-[#71717A]'
                    }`}
                  >
                    {countFor(f.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Elevated Accordion Cards */}
        <div className="space-y-3">
          {visiblePatents.map((patent) => {
            const isOpen = expandedCode === patent.code;
            const appNo = patent.officialAppNo || patent.code;
            const isCopied = copiedCode === appNo;

            return (
              <div
                key={patent.code}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#1D4ED8]/25 shadow-[0_20px_50px_-24px_rgba(11,13,18,0.22)]'
                    : 'bg-white/90 border-black/[0.08] hover:border-black/[0.16] hover:bg-white shadow-[0_2px_10px_-6px_rgba(11,13,18,0.08)]'
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpandedCode(isOpen ? null : patent.code)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedCode(isOpen ? null : patent.code);
                    }
                  }}
                  className="w-full text-start p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer select-none"
                >
                  <div className="md:col-span-3 flex flex-col items-start gap-2">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="font-mono text-[12.5px] text-[#1D4ED8] font-semibold tracking-tight">
                        {appNo}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, appNo)}
                        title="Copy"
                        aria-label={`Copy ${appNo}`}
                        className="p-1 rounded-md text-[#71717A] hover:text-[#1D4ED8] hover:bg-[#1D4ED8]/10 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[10px] tracking-wide px-2 py-0.5 rounded-full bg-[#F5F5F2] border border-black/[0.06] text-[#52525B]">
                        {patent.layerLabel}
                      </span>
                      <span className="font-mono text-[10px] tracking-wide px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
                        {t.patents.statusLabel || 'Patent Pending (Filed Dec 2026)'}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <div className="text-[16.5px] font-semibold text-[#0B0D12] leading-snug">
                      {patent.execTitle}
                    </div>
                    <div className="mt-1 text-[13.5px] text-[#52525B] leading-relaxed">
                      {patent.execSummary}
                    </div>
                  </div>

                  <div className="md:col-span-2 flex md:justify-end items-center gap-2">
                    <span className="text-[12px] font-medium text-[#52525B]">
                      {isOpen ? t.patents.collapse : t.patents.expand}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#0B0D12] text-white'
                          : 'bg-[#F5F5F2] text-[#0B0D12] border border-black/[0.06]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 stroke-[2]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[2]" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Smooth Grid-Rows Accordion Body */}
                <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="px-5 sm:px-7 pb-7 pt-2 border-t border-black/[0.06] bg-[#FAFAF8]/60">
                      <div className="pt-4 pb-5 border-b border-black/[0.06] flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-[13.5px] text-[#52525B]">
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#71717A] me-2">
                            {t.patents.officialTitleLabel}
                          </span>
                          <span className="font-semibold text-[#0B0D12]">{patent.title}</span>
                        </div>
                        <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-white border border-black/[0.07] text-[#52525B]">
                          {t.patents.claimsBadge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
                        <div className="lg:col-span-7">
                          <div className="text-[12px] font-semibold text-[#71717A]">
                            {t.patents.mechLabel}
                          </div>
                          <ul className="mt-3 space-y-3">
                            {patent.mechanisms.map((m, i) => (
                              <li
                                key={m}
                                className="flex items-start gap-3 text-[13.5px] leading-[1.72] text-[#18181B]"
                              >
                                <span className="shrink-0 w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] font-mono text-[10.5px] font-semibold flex items-center justify-center mt-0.5">
                                  0{i + 1}
                                </span>
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-5 rounded-2xl bg-white border border-black/[0.07] p-5 sm:p-6 flex flex-col justify-between shadow-sm">
                          <div>
                            <div className="text-[12px] font-semibold text-[#71717A]">
                              {t.patents.metricsLabel}
                            </div>
                            <div className="mt-4 divide-y divide-black/[0.06]">
                              {patent.metrics.map((m) => (
                                <div
                                  key={m.k}
                                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                                >
                                  <span className="text-[12.5px] text-[#52525B]">
                                    {m.k}
                                  </span>
                                  <span className="font-mono text-[13px] font-semibold text-[#0B0D12] text-end tabular">
                                    {m.v}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5 pt-4 border-t border-black/[0.07] flex items-center justify-end">
                            <a
                              href="#contact"
                              className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1D4ED8] hover:text-[#0B0D12] transition-colors"
                            >
                              {t.patents.inquireCta}
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
