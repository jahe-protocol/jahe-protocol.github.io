import React, { useState } from 'react';
import { Download, ExternalLink, Copy, Check, Terminal, Code2 } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export default function ResourcesSection() {
  const { t } = useLanguage();
  const res = t.resources;
  const [profileId, setProfileId] = useState('eu');
  const [copiedCmd, setCopiedCmd] = useState(false);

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
      className="py-24 sm:py-36 bg-[#09090B] text-[#F5F5F4] instrument-grid border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl pb-14 border-b border-white/[0.1]">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {res.eyebrow}
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.12] text-white">
              {res.title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#A1A1AA]">
              {res.subtitle}
            </p>
          </div>
        </Reveal>

        {/* PART 1: 2027 Whitepaper Block */}
        <div className="py-14 border-b border-white/[0.1] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#60A5FA]">
              {res.wp.badge}
            </div>
            <h3 className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-tight text-white leading-snug">
              {res.wp.title}
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#D4D4D8]">
              {res.wp.desc}
            </p>

            {/* Download & Online Read Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/downloads/Multimodal_Compliance_Whitepaper_2027_EN.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#3B82F6] text-[#09090B] hover:text-white text-[13px] font-medium transition-colors"
              >
                <Download className="w-4 h-4 stroke-[1.75]" />
                {res.wp.btnEnPdf}
              </a>
              <a
                href="/downloads/Multimodal_Compliance_Whitepaper_2027_ZH.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/[0.16] text-[13px] font-medium transition-colors"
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

          {/* Right: 3 Global Regulatory Inflections */}
          <div className="lg:col-span-6 border border-white/[0.12] bg-[#111114]">
            <div className="px-6 py-4 border-b border-white/[0.1] font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              {res.wp.inflectionsTitle}
            </div>
            <div className="divide-y divide-white/[0.08]">
              {res.wp.inflections.map((item, idx) => (
                <div key={item.region} className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-medium text-white">
                      {item.region}
                    </span>
                    <span className="font-mono text-[11px] text-[#60A5FA]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.7] text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PART 2: Open-Source Audit Package (vis-sov-audit) */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#60A5FA]">
              {res.audit.badge}
            </div>
            <h3 className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-tight text-white leading-snug">
              {res.audit.title}
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#D4D4D8]">
              {res.audit.desc}
            </p>

            {/* Primary GitHub Source Inspection + Live Sample Reports + Secondary Offline Zip */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.githubAuditRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-[13.5px] font-medium transition-colors"
                >
                  <Code2 className="w-4 h-4 stroke-[1.75]" />
                  {res.audit.btnGithub || 'Inspect Source on GitHub (Apache-2.0)'}
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
                <a
                  href="/downloads/vis-sov-audit-v1.0.zip"
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 text-[12.5px] text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {res.audit.btnDownloadZip}
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/downloads/sample_report_eu.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-[12.5px] text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#60A5FA]" />
                  {res.audit.btnSampleEu}
                </a>
                <a
                  href="/downloads/sample_report_cn.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-[12.5px] text-white transition-colors"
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

          {/* Right: Interactive Jurisdiction CLI & Statutory Mapping */}
          <div className="lg:col-span-7 border border-white/[0.12] bg-[#111114]">
            <div className="px-6 py-4 border-b border-white/[0.1] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                {res.audit.profilesTitle}
              </span>
              <span className="font-mono text-[11px] text-[#60A5FA]">
                PYTHON 3.10+ · FFMPEG
              </span>
            </div>

            {/* Jurisdiction Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/[0.1]">
              {res.audit.profiles.map((p) => {
                const active = p.id === profileId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProfileId(p.id)}
                    className={`px-4 py-3.5 text-start text-[12.5px] font-medium border-e last:border-e-0 border-white/[0.08] transition-colors cursor-pointer ${
                      active
                        ? 'bg-white/[0.08] text-white'
                        : 'text-[#71717A] hover:text-[#D4D4D8] hover:bg-white/[0.03]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            {/* Profile Detail + 3-Line Command Block */}
            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <div className="font-mono text-[11.5px] text-[#60A5FA]">
                  {currentProfile.statutes}
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#D4D4D8]">
                  {currentProfile.focus}
                </p>
              </div>

              <div className="bg-[#09090B] border border-white/[0.12]" dir="ltr">
                <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#71717A]">
                    <Terminal className="w-3.5 h-3.5" />
                    3-LINE QUICK START
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCmd}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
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
                <pre className="p-4 overflow-x-auto font-mono text-[12px] leading-[1.7] text-[#E4E4E7]">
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
