import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, RotateCcw } from 'lucide-react';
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
          subject: `[Inquiry] ${formState.type} — ${formState.org}`,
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

  return (
    <section id="contact" className="py-24 sm:py-36 bg-[#F6F6F4]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Executive Framing — Zero Exposed Personal Email */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#737373]">
              {t.contact.eyebrow}
            </div>
            <h2 className="mt-4 text-[30px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.15] text-[#0D0D0F] text-balance">
              {t.contact.titleLine1}
              <br />
              {t.contact.titleLine2}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#404040]">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 pt-8 border-t border-black/[0.1] space-y-4 text-[13.5px]">
              {siteConfig.officialDomainEmail && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[#737373]">{t.contact.emailLabel}</span>
                  <a
                    href={`mailto:${siteConfig.officialDomainEmail}`}
                    className="font-mono text-[#0D0D0F] hover:text-[#1E40AF] transition-colors font-medium"
                    dir="ltr"
                  >
                    {siteConfig.officialDomainEmail}
                  </a>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#737373]">{t.contact.locationLabel}</span>
                <span className="text-[#0D0D0F]">{t.location}</span>
              </div>
            </div>
          </div>

          {/* Right One-Way Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-black/[0.1] p-8 sm:p-11">
            {status === 'success' ? (
              <div className="py-10">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E40AF]">
                  {t.contact.success.tag}
                </div>
                <h3 className="mt-3 text-[24px] font-medium text-[#0D0D0F]">
                  {t.contact.success.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#525252] max-w-lg">
                  {t.contact.success.body1} {formState.name}. {t.contact.success.body3}{' '}
                  <span className="font-mono text-[#0D0D0F]">
                    {currentChannel.label}: {formState.handle}
                  </span>
                  .
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2.5 border border-black/[0.2] text-[13px] font-medium text-[#0D0D0F] hover:bg-[#F6F6F4] transition-colors cursor-pointer"
                  >
                    {t.contact.success.reset}
                  </button>
                </div>
              </div>
            ) : status === 'fallback' ? (
              <div className="py-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E40AF]">
                  {t.contact.fallback.tag}
                </div>
                <h3 className="mt-3 text-[22px] font-medium text-[#0D0D0F]">
                  {t.contact.fallback.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#525252]">
                  {t.contact.fallback.body}
                </p>

                <pre
                  dir="ltr"
                  className="mt-5 p-4 bg-[#F6F6F4] border border-black/[0.08] font-mono text-[12px] leading-relaxed text-[#262626] whitespace-pre-wrap"
                >
                  {formatPlainOrder()}
                </pre>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D0D0F] hover:bg-[#1E40AF] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {t.contact.fallback.retry}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center gap-1.5 px-5 py-3 border border-black/[0.2] text-[13px] font-medium text-[#0D0D0F] hover:bg-[#F6F6F4] transition-colors cursor-pointer"
                  >
                    {copiedOrder ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E40AF]" />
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
                    className="px-4 py-3 text-[13px] text-[#737373] hover:text-[#0D0D0F] transition-colors cursor-pointer"
                  >
                    {t.contact.fallback.back}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[12px] font-medium text-[#525252] mb-2">
                      {t.contact.fields.name}
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={t.contact.fields.namePh}
                      className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#525252] mb-2">
                      {t.contact.fields.org}
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.org}
                      onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                      placeholder={t.contact.fields.orgPh}
                      className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                </div>

                {/* Preferred Contact Channel + Account / Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[12px] font-medium text-[#525252] mb-2">
                      {chPack.channelLabel}
                    </label>
                    <select
                      value={formState.channel}
                      onChange={(e) => setFormState({ ...formState, channel: e.target.value })}
                      className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] focus:outline-none focus:border-[#1E40AF]"
                    >
                      {chPack.channels.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#525252] mb-2">
                      {chPack.handleLabel}
                    </label>
                    <input
                      type={formState.channel === 'email' ? 'email' : 'text'}
                      required
                      value={formState.handle}
                      onChange={(e) => setFormState({ ...formState, handle: e.target.value })}
                      placeholder={currentChannel.placeholder}
                      className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#525252] mb-2">
                    {t.contact.fields.type}
                  </label>
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                    className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] focus:outline-none focus:border-[#1E40AF]"
                  >
                    {t.contact.inquiryTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#525252] mb-2">
                    {t.contact.fields.message}
                  </label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={t.contact.fields.messagePh}
                    className="w-full pb-2.5 bg-transparent border-b border-black/[0.2] text-[14.5px] text-[#0D0D0F] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#1E40AF] resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D0D0F] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-[13.5px] font-medium tracking-wide transition-colors cursor-pointer"
                  >
                    {status === 'submitting' ? t.contact.submitting : t.contact.submit}
                    <ArrowUpRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
