import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import JaheMark from './JaheMark';

export default function Navbar() {
  const { lang, setLang, t, languages } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F6F6F4]/90 backdrop-blur-xl border-b border-black/[0.08] py-0'
          : 'bg-transparent border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 h-16 flex items-center justify-between gap-4">
        {/* Minimalist Wordmark + Founder Monogram */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <JaheMark className="w-7 h-6 text-[#0D0D0F] group-hover:text-[#1E40AF] transition-colors" />
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-[13.5px] font-semibold tracking-[0.2em] text-[#0D0D0F]">
              {t.brandDisplay}
            </span>
            <span className="hidden xl:inline text-black/20">/</span>
            <span className="hidden xl:inline text-[12.5px] font-medium tracking-wider text-[#525252] group-hover:text-[#0D0D0F] transition-colors">
              {t.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12.5px] font-medium tracking-wide text-[#404040] hover:text-[#0D0D0F] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: UN Language Switcher + CTA */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* UN Official Languages Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-label="Select UN Official Language"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/75 backdrop-blur-md hover:bg-white border border-black/[0.12] text-[12px] font-mono font-medium text-[#0D0D0F] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 stroke-[1.75] text-[#525252]" />
              <span>{currentLangObj.short}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#525252] transition-transform ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div className="absolute end-0 mt-2 w-44 bg-white border border-black/[0.12] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)] py-1.5 z-50">
                <div className="px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#737373] border-b border-black/[0.06]">
                  UN Languages (6)
                </div>
                {languages.map((item) => {
                  const active = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-start text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F6F6F4] text-[#0D0D0F] font-medium'
                          : 'text-[#525252] hover:bg-[#F6F6F4]/70 hover:text-[#0D0D0F]'
                      }`}
                    >
                      <span>{item.nativeName}</span>
                      <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#737373]">
                        {active && <Check className="w-3.5 h-3.5 text-[#1E40AF]" />}
                        {item.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-[12.5px] font-medium tracking-wide text-white bg-[#0D0D0F] hover:bg-[#1E40AF] px-4 py-2 transition-colors whitespace-nowrap"
          >
            {t.bookDemo}
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[#0D0D0F]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F6F6F4] border-b border-black/[0.1] px-6 py-6 space-y-4">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-[15px] font-medium text-[#0D0D0F]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center text-[13px] font-medium text-white bg-[#0D0D0F] py-3"
          >
            {t.bookDemo}
          </a>
        </div>
      )}
      {/* Precision 1.5px Scroll Progress Hairline */}
      <div
        className="absolute bottom-0 start-0 h-[1.5px] bg-[#0D0D0F]/75 transition-[width] duration-150 ease-out pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
}
