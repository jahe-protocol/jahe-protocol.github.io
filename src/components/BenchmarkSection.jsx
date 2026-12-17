import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function BenchmarkSection() {
  const { t } = useLanguage();
  const tabs = t.benchmarks.tabs;
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const current = tabs.find((item) => item.id === activeTab) || tabs[0];

  return (
    <section
      id="benchmarks"
      className="py-24 sm:py-32 bg-[#09090B] text-[#F5F5F4] border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {t.benchmarks.eyebrow}
            </div>
            <h2 className="mt-4 text-[30px] sm:text-[38px] font-semibold tracking-[-0.035em] leading-[1.15] text-white">
              {t.benchmarks.title}
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.75] text-[#A1A1AA]">
              {t.benchmarks.subtitle}
            </p>

            <div className="mt-8 border-t border-white/[0.1]">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-start py-4 px-3 border-b border-white/[0.1] flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white bg-white/[0.05]'
                        : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    <span className="text-[13.5px] font-medium">{tab.label}</span>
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

          <div className="lg:col-span-8 border border-white/[0.12] bg-[#111114] p-7 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-white/[0.1]">
              <div>
                <h3 className="text-[18px] font-medium text-white">
                  {current.label}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#A1A1AA]">
                  {current.subtitle}
                </p>
              </div>
              <span className="font-mono text-[10.5px] tracking-widest text-[#60A5FA]">
                {t.benchmarks.badge}
              </span>
            </div>

            <div className="mt-8 space-y-6">
              {current.items.map((item) => (
                <div key={item.name}>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <span
                      className={`text-[14px] ${
                        item.highlight ? 'text-white font-medium' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {item.name}
                    </span>
                    <span
                      className={`font-mono text-[13.5px] shrink-0 tabular ${
                        item.highlight ? 'text-[#60A5FA] font-medium' : 'text-[#71717A]'
                      }`}
                    >
                      {item.display}
                    </span>
                  </div>

                  <div className="w-full h-[6px] bg-white/[0.08] relative overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        item.highlight ? 'bg-[#3B82F6]' : 'bg-white/[0.28]'
                      }`}
                      style={{ width: `${Math.max(item.value, 1.5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.08] flex justify-between font-mono text-[10px] text-[#52525B]" dir="ltr">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>

            <p className="mt-6 text-[13.5px] leading-relaxed text-[#D4D4D8] bg-white/[0.03] border border-white/[0.08] p-4">
              {current.footnote}
            </p>
            {t.benchmarks.methodNote && (
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#71717A]">
                {t.benchmarks.methodNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
