import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, RotateCcw, Loader2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const chPack = t.contactChannels;

  const [formState, setFormState] = useState({
    name: '',
    org: '',
    channel: chPack.channels[0].id,
    handle: '',
    type: t.contact.inquiryTypes[0],
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | fallback
  const [copiedOrder, setCopiedOrder] = useState(false);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      channel: chPack.channels.some((c) => c.id === prev.channel)
        ? prev.channel
        : chPack.channels[0].id,
      type: t.contact.inquiryTypes[0],
    }));
  }, [lang]);

  const currentChannel =
    chPack.channels.find((c) => c.id === formState.channel) || chPack.channels[0];

  const formatPlainOrder = () =>
    [
      `Name: ${formState.name}`,
      `Organization: ${formState.org}`,
      `Channel: ${currentChannel.label}`,
      `Account: ${formState.handle}`,
      `Topic: ${formState.type}`,
      `Message: ${formState.message || 'N/A'}`,
    ].join('\n');

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(formatPlainOrder());
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `[JAHE Protocol] ${formState.type} — ${formState.org}`,
          from_name: formState.name,
          language: lang.toUpperCase(),
          name: formState.name,
          organization: formState.org,
          contact_channel: currentChannel.label,
          contact_account: formState.handle,
          inquiry_topic: formState.type,
          message: formState.message || 'N/A',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success === true) {
        setStatus('success');
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setFormState({
      name: '',
      org: '',
      channel: chPack.channels[0].id,
      handle: '',
      type: t.contact.inquiryTypes[0],
      message: '',
    });
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[#F5F5F2]/80 border border-black/[0.08] text-[14px] text-[#0B0D12] placeholder:text-[#A1A1AA] focus:outline-none focus:bg-white focus:border-[#1D4ED8] focus:ring-4 focus:ring-[#1D4ED8]/10 transition-all';

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F5F5F2] light-grid">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Executive Framing */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#1D4ED8] font-medium">
              {t.contact.eyebrow}
            </div>
            <h2 className="mt-4 text-[30px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.14] text-[#0B0D12] text-balance">
              {t.contact.titleLine1}
              <br />
              {t.contact.titleLine2}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.82] text-[#52525B]">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 rounded-2xl bg-white/80 border border-black/[0.07] p-5 space-y-3.5 text-[13.5px]">
              {siteConfig.officialDomainEmail && (
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-black/[0.06]">
                  <span className="text-[#71717A]">{t.contact.emailLabel}</span>
                  <a
                    href={`mailto:${siteConfig.officialDomainEmail}`}
                    className="font-mono text-[#0B0D12] hover:text-[#1D4ED8] transition-colors font-medium"
                    dir="ltr"
                  >
                    {siteConfig.officialDomainEmail}
                  </a>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#71717A]">{t.contact.locationLabel}</span>
                <span className="font-medium text-[#0B0D12]">{t.location}</span>
              </div>
              <div className="pt-3 border-t border-black/[0.06] flex items-center gap-2 text-[12px] text-[#52525B]">
                <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span>HTTPS · Encrypted One-Way Dispatch</span>
              </div>
            </div>
          </div>

          {/* Right Elevated Interactive Form Card */}
          <div className="lg:col-span-7 rounded-3xl surface-card p-7 sm:p-11">
            {status === 'success' ? (
              <div className="animate-panel-in py-10 text-center sm:text-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#1D4ED8]/20 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
                  <Check className="w-3.5 h-3.5" />
                  {t.contact.success.tag}
                </div>
                <h3 className="mt-4 text-[26px] font-semibold text-[#0B0D12]">
                  {t.contact.success.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#52525B] max-w-lg">
                  {t.contact.success.body1} {formState.name}. {t.contact.success.body3}{' '}
                  <span className="font-mono font-medium text-[#0B0D12]">
                    {currentChannel.label}: {formState.handle}
                  </span>
                  .
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full px-6 py-2.5 border border-black/[0.15] text-[13px] font-medium text-[#0B0D12] hover:bg-[#F5F5F2] transition-colors cursor-pointer"
                  >
                    {t.contact.success.reset}
                  </button>
                </div>
              </div>
            ) : status === 'fallback' ? (
              <div className="animate-panel-in py-6">
                <div className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-800">
                  {t.contact.fallback.tag}
                </div>
                <h3 className="mt-3 text-[22px] font-semibold text-[#0B0D12]">
                  {t.contact.fallback.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#52525B]">
                  {t.contact.fallback.body}
                </p>

                <pre
                  dir="ltr"
                  className="mt-5 p-4 rounded-2xl bg-[#F5F5F2] border border-black/[0.08] font-mono text-[12px] leading-relaxed text-[#27272A] whitespace-pre-wrap"
                >
                  {formatPlainOrder()}
                </pre>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-[#0B0D12] hover:bg-[#1D4ED8] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {t.contact.fallback.retry}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center gap-1.5 rounded-full px-5 py-3 border border-black/[0.15] text-[13px] font-medium text-[#0B0D12] hover:bg-[#F5F5F2] transition-colors cursor-pointer"
                  >
                    {copiedOrder ? (
                      <>
                        <Check className="w-4 h-4 text-[#1D4ED8]" />
                        {chPack.copiedOrder}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        {chPack.copyOrder}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-4 py-3 text-[13px] text-[#71717A] hover:text-[#0B0D12] transition-colors cursor-pointer"
                  >
                    {t.contact.fallback.back}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2">
                      {t.contact.fields.name}
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={t.contact.fields.namePh}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2">
                      {t.contact.fields.org}
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.org}
                      onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                      placeholder={t.contact.fields.orgPh}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Tactile Channel Pill Selector */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2.5">
                    {chPack.channelLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {chPack.channels.map((ch) => {
                      const active = formState.channel === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setFormState({ ...formState, channel: ch.id })}
                          className={`px-3.5 py-2 rounded-full text-[12.5px] font-medium transition-all cursor-pointer border ${
                            active
                              ? 'bg-[#0B0D12] text-white border-[#0B0D12] shadow-sm'
                              : 'bg-[#F5F5F2]/80 text-[#52525B] border-black/[0.06] hover:bg-white hover:text-[#0B0D12]'
                          }`}
                        >
                          {ch.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2">
                      {chPack.handleLabel}
                    </label>
                    <input
                      type={formState.channel === 'email' ? 'email' : 'text'}
                      required
                      value={formState.handle}
                      onChange={(e) => setFormState({ ...formState, handle: e.target.value })}
                      placeholder={currentChannel.placeholder}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2">
                      {t.contact.fields.type}
                    </label>
                    <select
                      value={formState.type}
                      onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                      className={inputClass}
                    >
                      {t.contact.inquiryTypes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#3F3F46] mb-2">
                    {t.contact.fields.message}
                  </label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={t.contact.fields.messagePh}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 bg-[#0B0D12] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[13.5px] font-semibold tracking-wide shadow-[0_14px_30px_-12px_rgba(11,13,18,0.55)] hover:shadow-[0_16px_34px_-12px_rgba(29,78,216,0.6)] transition-all cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {t.contact.submitting}
                      </>
                    ) : (
                      <>
                        {t.contact.submit}
                        <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
