import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import JaheMark from './JaheMark';

export default function BenchmarkSection() {
  const { t } = useLanguage();
  const tabs = t.benchmarks.tabs;
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const current = tabs.find((item) => item.id === activeTab) || tabs[0];
  const matrix = t.benchmarks.comparisonMatrix;

  return (
    <section
      id="benchmarks"
      className="py-24 sm:py-32 bg-[#07080B] text-[#F5F5F4] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#60A5FA] font-medium">
              {t.benchmarks.eyebrow}
            </div>
            <h2 className="mt-4 text-[30px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.12] text-white">
              {t.benchmarks.title}
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#A1A1AA]">
              {t.benchmarks.subtitle}
            </p>

            <div className="mt-8 space-y-2">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-start py-3.5 px-4 rounded-2xl flex items-center justify-between transition-all duration-200 cursor-pointer relative ${
                      isActive
                        ? 'bg-white/[0.09] text-white border border-white/[0.14] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.8)]'
                        : 'text-[#A1A1AA] border border-transparent hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-[13.5px] font-medium">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? 'bg-[#38BDF8]' : 'bg-white/20'
                        }`}
                      />
                      {tab.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? 'text-[#60A5FA]' : 'text-[#52525B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Animated Instrument Chart Panel */}
          <div
            key={current.id}
            className="animate-panel-in lg:col-span-8 rounded-3xl dark-card p-7 sm:p-10 relative overflow-hidden"
          >
            <div
              className="absolute -top-28 -end-28 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)',
              }}
            />

            <div className="relative flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/[0.09]">
              <div>
                <h3 className="text-[20px] font-semibold text-white">
                  {current.label}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#A1A1AA]">
                  {current.subtitle}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/25 font-mono text-[10.5px] tracking-widest text-[#93C5FD]">
                {t.benchmarks.badge}
              </span>
            </div>

            {/* Bars with Scale Gridlines */}
            <div className="relative mt-8">
              <div
                className="pointer-events-none absolute inset-0 grid grid-cols-4 border-x border-white/[0.04]"
                aria-hidden="true"
              >
                <div className="border-e border-white/[0.04]" />
                <div className="border-e border-white/[0.04]" />
                <div className="border-e border-white/[0.04]" />
                <div />
              </div>

              <div className="relative space-y-6 py-1">
                {current.items.map((item, i) => (
                  <div key={item.name}>
                    <div className="flex items-baseline justify-between gap-4 mb-2.5">
                      <span
                        className={`text-[14px] flex items-center gap-2 ${
                          item.highlight ? 'text-white font-semibold' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {item.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                        )}
                        {item.name}
                      </span>
                      <span
                        className={`font-mono text-[13.5px] shrink-0 tabular ${
                          item.highlight ? 'text-[#93C5FD] font-semibold' : 'text-[#71717A]'
                        }`}
                      >
                        {item.display}
                      </span>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-white/[0.06] relative overflow-hidden">
                      <div
                        className={`animate-bar-grow h-full rounded-full ${
                          item.highlight
                            ? 'bg-gradient-to-r from-[#1D4ED8] via-[#3B82F6] to-[#38BDF8] shadow-[0_0_16px_rgba(59,130,246,0.55)]'
                            : 'bg-white/[0.24]'
                        }`}
                        style={{
                          width: `${Math.max(item.value, 2)}%`,
                          animationDelay: `${i * 70}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-7 pt-4 border-t border-white/[0.08] flex justify-between font-mono text-[10.5px] text-[#71717A]"
              dir="ltr"
            >
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>

            <p className="mt-6 text-[13.5px] leading-[1.75] text-[#D4D4D8] rounded-2xl bg-white/[0.035] border border-white/[0.08] p-4 sm:p-5">
              {current.footnote}
            </p>
            {t.benchmarks.methodNote && (
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#71717A]">
                {t.benchmarks.methodNote}
              </p>
            )}
          </div>
        </div>

        {/* 4-Way Architecture Comparison Matrix (Traditional Blur vs C2PA vs Hardware TEEs vs Our Protocol) */}
        {matrix && (
          <div className="mt-20 pt-16 border-t border-white/[0.08]">
            <div className="max-w-3xl pb-10">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#60A5FA] font-medium">
                {matrix.eyebrow}
              </div>
              <h3 className="mt-3 text-[26px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                {matrix.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#A1A1AA]">
                {matrix.subtitle}
              </p>
            </div>

            <div className="rounded-3xl dark-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse min-w-[780px]">
                  <thead>
                    <tr className="border-b border-white/[0.1] bg-white/[0.025]">
                      <th className="py-4 px-5 text-start font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] w-[24%]">
                        {matrix.columns[0]}
                      </th>
                      <th className="py-4 px-4 text-start font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] w-[17%]">
                        {matrix.columns[1]}
                      </th>
                      <th className="py-4 px-4 text-start font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] w-[17%]">
                        {matrix.columns[2]}
                      </th>
                      <th className="py-4 px-4 text-start font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] w-[18%]">
                        {matrix.columns[3]}
                      </th>
                      <th className="py-4 px-5 text-start font-mono text-[11px] uppercase tracking-[0.12em] text-[#93C5FD] bg-[#1D4ED8]/[0.16] border-s border-[#3B82F6]/30 w-[24%]">
                        <span className="inline-flex items-center gap-2">
                          <JaheMark className="w-5 h-3.5 text-white shrink-0" />
                          <span>{matrix.columns[4]}</span>
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07] text-[13px]">
                    {matrix.rows.map((row) => (
                      <tr key={row.dim} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 px-5 font-medium text-white">
                          {row.dim}
                        </td>
                        <td className="py-4 px-4 text-[#A1A1AA]">
                          {row.blur}
                        </td>
                        <td className="py-4 px-4 text-[#A1A1AA]">
                          {row.c2pa}
                        </td>
                        <td className="py-4 px-4 text-[#A1A1AA]">
                          {row.tee}
                        </td>
                        <td className="py-4 px-5 font-medium text-white bg-[#1D4ED8]/[0.09] border-s border-[#3B82F6]/25">
                          <span className="inline-flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                            <span>{row.ours}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
