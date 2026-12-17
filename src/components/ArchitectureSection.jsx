import React, { useState } from 'react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function ArchitectureSection() {
  const { t } = useLanguage();
  const layers = t.architecture.layers;
  const [activeId, setActiveId] = useState(layers[0].id);
  const current = layers.find((l) => l.id === activeId) || layers[0];

  return (
    <section
      id="architecture"
      className="bg-[#09090B] text-[#F5F5F4] instrument-grid"
    >
      {/* Full-Bleed Dark Hardware Showcase Banner */}
      <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] overflow-hidden border-b border-white/[0.08]">
        <img
          src="/images/hardware-edge-gateway.jpg"
          alt="JAHE Edge Computing Hardware"
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.35) 0%, rgba(9,9,11,0.22) 45%, rgba(9,9,11,0.97) 100%)',
          }}
        />
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-6 sm:px-12 flex flex-col justify-end pb-12 sm:pb-16">
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              {t.architecture.eyebrow}
            </div>
            <h2
              className="mt-3 font-semibold tracking-[-0.035em] leading-[1.08] text-white max-w-3xl"
              style={{ fontSize: 'clamp(30px, 4.2vw, 56px)' }}
            >
              {t.architecture.headlineLine1}
              <br />
              {t.architecture.headlineLine2}
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Interactive Layer Specification Matrix */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-white/[0.12]">
          {layers.map((layer) => {
            const isActive = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`text-start py-7 px-7 border-b md:border-b-0 md:border-e last:border-e-0 border-white/[0.1] transition-colors cursor-pointer relative ${
                  isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.025]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 inset-x-0 h-[2px] bg-[#3B82F6]" />
                )}
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={isActive ? 'text-[#60A5FA]' : 'text-[#71717A]'}>
                    {layer.index}
                  </span>
                  <span className="text-[#71717A]">
                    {layer.patents.join(' · ')}
                  </span>
                </div>
                <div
                  className={`mt-3 text-[18px] font-medium tracking-tight ${
                    isActive ? 'text-white' : 'text-[#A1A1AA]'
                  }`}
                >
                  {layer.name}
                </div>
                <div className="mt-1.5 text-[13px] text-[#71717A] leading-relaxed">
                  {layer.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="text-[12px] font-medium text-[#60A5FA] tracking-wide">
                {t.architecture.coreCapPrefix}: {current.patents.join(' · ')}
              </div>
              <p className="mt-5 text-[16px] leading-[1.8] text-[#D4D4D8]">
                {current.summary}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/[0.1] grid grid-cols-2 gap-x-6 gap-y-8">
              {current.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-white tabular">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[12.5px] text-[#A1A1AA]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-s border-white/[0.12]">
            {current.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="p-7 sm:p-8 border-e border-b border-white/[0.12] bg-[#0D0D10]"
              >
                <div className="font-mono text-[11px] text-[#71717A]">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 text-[16.5px] font-medium text-white leading-snug">
                  {cap.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.75] text-[#A1A1AA]">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
