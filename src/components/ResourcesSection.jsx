import React, { useState } from 'react';
import { Download, ExternalLink, Copy, Check, Terminal, Code2, FileText } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function ResourcesSection() {
  const { t, lang } = useLanguage();
  const res = t.resources;
  const [profileId, setProfileId] = useState(lang === 'zh' ? 'cn' : 'eu');
  const [copiedCmd, setCopiedCmd] = useState(false);

  React.useEffect(() => {
    setProfileId(lang === 'zh' ? 'cn' : 'eu');
  }, [lang]);

  const currentProfile =
    res.audit.profiles.find((p) => p.id === profileId) || res.audit.profiles[0];

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText(currentProfile.cmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="resources"
      className="py-24 sm:py-32 bg-[#07080B] text-[#F5F5F4] instrument-grid border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl pb-14">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#60A5FA] font-medium">
              {res.eyebrow}
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.12] text-white">
              {res.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#A1A1AA]">
              {res.subtitle}
            </p>
          </div>
        </Reveal>

        {/* PART 1: Whitepaper Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-6 rounded-3xl dark-card p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -top-24 -end-24 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)',
              }}
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/25 font-mono text-[10.5px] tracking-[0.14em] text-[#93C5FD]">
                <FileText className="w-3.5 h-3.5" />
                {res.wp.badge}
              </span>
              <h3 className="mt-5 text-[24px] sm:text-[28px] font-semibold tracking-tight text-white leading-snug">
                {res.wp.title}
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.8] text-[#D4D4D8]">
                {res.wp.desc}
              </p>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-3">
                <a
                  href="/downloads/Multimodal_Compliance_Whitepaper_2027_EN.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white hover:bg-[#3B82F6] text-[#07080B] hover:text-white text-[13px] font-semibold transition-all duration-200 shadow-sm"
                >
                  <Download className="w-4 h-4 stroke-[2]" />
                  {res.wp.btnEnPdf}
                </a>
                <a
                  href="/downloads/Multimodal_Compliance_Whitepaper_2027_ZH.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white/[0.07] hover:bg-white/[0.15] text-white border border-white/[0.14] text-[13px] font-medium transition-all duration-200"
                >
                  <Download className="w-4 h-4 stroke-[1.75]" />
                  {res.wp.btnZhPdf}
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-5 text-[12.5px]">
                <a
                  href="/downloads/whitepaper_2027_en.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {res.wp.btnReadEn}
                </a>
                <a
                  href="/downloads/whitepaper_2027_zh.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {res.wp.btnReadZh}
                </a>
              </div>
            </div>
          </div>

          {/* 3 Global Regulatory Inflections Card */}
          <div className="lg:col-span-6 rounded-3xl dark-card overflow-hidden flex flex-col">
            <div className="px-7 py-4 border-b border-white/[0.08] font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A1A1AA] bg-white/[0.02]">
              {res.wp.inflectionsTitle}
            </div>
            <div className="divide-y divide-white/[0.07] flex-1">
              {res.wp.inflections.map((item, idx) => (
                <div
                  key={item.region}
                  className="p-6 sm:px-7 hover:bg-white/[0.025] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15.5px] font-semibold text-white">
                      {item.region}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#3B82F6]/15 font-mono text-[10.5px] text-[#93C5FD]">
                      0{idx + 1}
                    </span>
                  </div>
                  {item.points ? (
                    <ul className="mt-2.5 space-y-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-[13px] leading-[1.7] text-[#D4D4D8]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[13.5px] leading-[1.72] text-[#A1A1AA]">
                      {item.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PART 2: Open-Source Toolkit + Interactive Terminal Window */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] font-mono text-[10.5px] tracking-[0.14em] text-[#93C5FD]">
              <Code2 className="w-3.5 h-3.5" />
              {res.audit.badge}
            </span>
            <h3 className="mt-4 text-[24px] sm:text-[28px] font-semibold tracking-tight text-white leading-snug">
              {res.audit.title}
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#D4D4D8]">
              {res.audit.desc}
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.githubAuditRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 bg-[#2563EB] hover:bg-[#3B82F6] text-white text-[13.5px] font-semibold shadow-[0_12px_28px_-12px_rgba(37,99,235,0.75)] transition-all"
                >
                  <Code2 className="w-4 h-4 stroke-[2]" />
                  {res.audit.btnGithub || 'Inspect Source on GitHub (Apache-2.0)'}
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
                <a
                  href="/downloads/vis-sov-audit-v1.0.zip"
                  download
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-[12.5px] text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {res.audit.btnDownloadZip}
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href="/downloads/sample_report_eu.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.12] text-[12.5px] text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#60A5FA]" />
                  {res.audit.btnSampleEu}
                </a>
                <a
                  href="/downloads/sample_report_cn.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.12] text-[12.5px] text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#60A5FA]" />
                  {res.audit.btnSampleCn}
                </a>
              </div>
            </div>

            <p className="mt-6 text-[12px] leading-relaxed text-[#71717A]">
              {res.audit.scopeNote}
            </p>
          </div>

          {/* Right: Sleek Terminal Instrument Window */}
          <div className="lg:col-span-7 rounded-3xl border border-white/[0.12] bg-[#0B0D12] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.85)] overflow-hidden">
            {/* Window Chrome Bar */}
            <div className="px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.025] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" dir="ltr">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]/80" />
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {res.audit.profilesTitle}
                </span>
              </div>
              <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#3B82F6]/15 text-[#93C5FD]">
                PYTHON 3.10+ · FFMPEG
              </span>
            </div>

            {/* Jurisdiction Pill Selector */}
            <div className="p-2 border-b border-white/[0.07] bg-white/[0.015] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {res.audit.profiles.map((p) => {
                const active = p.id === profileId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProfileId(p.id)}
                    className={`px-3 py-2 rounded-xl text-center text-[12.5px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-white/[0.12] text-white shadow-sm ring-1 ring-white/[0.14]'
                        : 'text-[#71717A] hover:text-[#D4D4D8] hover:bg-white/[0.04]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            {/* Animated Profile Details & Command Output */}
            <div key={currentProfile.id} className="animate-panel-in p-6 sm:p-7 space-y-5">
              <div>
                <div className="font-mono text-[11.5px] text-[#60A5FA] font-medium">
                  {currentProfile.statutes}
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.72] text-[#D4D4D8]">
                  {currentProfile.focus}
                </p>
              </div>

              <div className="rounded-2xl bg-[#050608] border border-white/[0.09] overflow-hidden" dir="ltr">
                <div className="px-4 py-2.5 border-b border-white/[0.07] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] text-[#71717A]">
                    <Terminal className="w-3.5 h-3.5 text-[#60A5FA]" />
                    DYNAMIC MULTI-JURISDICTION CLI
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCmd}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] font-mono text-[11px] text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                        {res.audit.copiedCmd}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {res.audit.copyCmd}
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-[12.5px] leading-[1.75] text-[#E4E4E7]">
                  <code>{currentProfile.cmd}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
