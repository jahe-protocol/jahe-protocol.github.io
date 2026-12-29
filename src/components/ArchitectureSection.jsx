import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function ArchitectureSection() {
  const { t } = useLanguage();
  const layers = t.architecture.layers;
  const [activeId, setActiveId] = useState(layers[0].id);
  const current = layers.find((l) => l.id === activeId) || layers[0];
  const regLabel = t.architecture.regulatoryAlignmentLabel || 'REGULATORY ALIGNMENT';

  return (
    <section
      id="architecture"
      className="bg-[#07080B] text-[#F5F5F4] instrument-grid relative overflow-hidden"
    >
      {/* Full-Bleed Dark Hardware Showcase Banner */}
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden border-b border-white/[0.07]">
        <img
          src="/images/hardware-edge-gateway.jpg"
          alt="Edge Computing Hardware"
          className="w-full h-full object-cover object-center opacity-85 scale-[1.01]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,8,11,0.4) 0%, rgba(7,8,11,0.22) 42%, rgba(7,8,11,0.98) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 85%, rgba(29,78,216,0.18), transparent 70%)',
          }}
        />
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-6 sm:px-12 flex flex-col justify-end pb-12 sm:pb-16">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12] font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#93C5FD]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
              {t.architecture.eyebrow}
            </div>
            <h2
              className="mt-4 font-semibold tracking-[-0.035em] leading-[1.08] text-white max-w-3xl"
              style={{ fontSize: 'clamp(30px, 4.2vw, 56px)' }}
            >
              {t.architecture.headlineLine1}
              <br />
              <span className="text-white/80">{t.architecture.headlineLine2}</span>
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Interactive Layer Specification Matrix */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-20 sm:py-28">
        <div className="p-1.5 rounded-2xl sm:rounded-3xl bg-white/[0.035] border border-white/[0.09] grid grid-cols-1 md:grid-cols-3 gap-1.5">
          {layers.map((layer) => {
            const isActive = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`text-start py-6 px-6 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? 'bg-white/[0.08] border border-white/[0.14] shadow-[0_14px_36px_-16px_rgba(0,0,0,0.8)]'
                    : 'border border-transparent hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 inset-x-4 h-[2px] rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#3B82F6] to-[#38BDF8]" />
                )}
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className={isActive ? 'text-[#60A5FA] font-semibold' : 'text-[#71717A]'}>
                      {layer.index}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.05] text-[#A1A1AA] text-[10px]">
                      {layer.patents.join(' · ')}
                    </span>
                  </div>
                  <div
                    className={`mt-3 text-[18px] font-semibold tracking-tight ${
                      isActive ? 'text-white' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {layer.name}
                  </div>
                  <div className="mt-1.5 text-[13px] text-[#71717A] leading-relaxed">
                    {layer.subtitle}
                  </div>
                </div>

                {/* Highlighted Regulatory Alignment Preview Tags */}
                {layer.regulatoryTags && layer.regulatoryTags.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {layer.regulatoryTags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10.5px] px-2 py-0.5 rounded-full border ${
                          isActive
                            ? 'bg-[#3B82F6]/15 border-[#3B82F6]/30 text-[#BFDBFE]'
                            : 'bg-white/[0.03] border-white/[0.08] text-[#A1A1AA]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div
          key={current.id}
          className="animate-panel-in mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Summary & KPI Card */}
          <div className="lg:col-span-5 rounded-3xl dark-card p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/25 text-[11.5px] font-mono font-medium text-[#93C5FD]">
                {t.architecture.coreCapPrefix}: {current.patents.join(' · ')}
              </span>
              <p className="mt-6 text-[15.5px] leading-[1.85] text-[#D4D4D8]">
                {current.summary}
              </p>

              {/* Prominent Regulatory Alignment Strip */}
              {current.regulatoryTags && current.regulatoryTags.length > 0 && (
                <div className="mt-7 rounded-2xl bg-[#1D4ED8]/[0.12] border border-[#3B82F6]/30 p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD] font-semibold">
                    <Scale className="w-3.5 h-3.5" />
                    {regLabel}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {current.regulatoryTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] font-medium px-2.5 py-1 rounded-lg bg-[#0B0D12]/70 border border-[#60A5FA]/25 text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-white/[0.09] grid grid-cols-2 gap-4">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4"
                >
                  <div className="font-mono text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-white tabular">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[12px] text-[#A1A1AA]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2x2 Capability Bento Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {current.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="rounded-3xl dark-card p-7 hover:border-[#3B82F6]/35 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.08] font-mono text-[11px] text-[#93C5FD] group-hover:bg-[#3B82F6]/20 transition-colors">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 text-[16.5px] font-semibold text-white leading-snug">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.78] text-[#A1A1AA]">
                    {cap.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
