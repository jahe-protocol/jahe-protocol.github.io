import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BrandMark from './JaheMark';

export default function Navbar() {
  const { lang, setLang, t, languages } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);

      // Lightweight scroll-spy across nav anchors
      const ids = t.nav.map((item) => item.href.replace('#', '')).filter(Boolean);
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveHref(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [t.nav]);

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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? 'px-4 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] relative ${
          scrolled
            ? 'max-w-[1320px] rounded-full bg-white/82 backdrop-blur-2xl border border-black/[0.08] shadow-[0_12px_40px_-16px_rgba(11,13,18,0.22)] px-4 sm:px-6 h-14'
            : 'max-w-[1440px] px-6 sm:px-12 h-20 border border-transparent bg-transparent'
        } flex items-center justify-between gap-4`}
      >
        {/* Geometric Monogram + Brand Wordmark */}
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <span
            className={`inline-flex items-center justify-center rounded-lg transition-all duration-300 ${
              scrolled ? 'w-8 h-7 bg-[#0B0D12] text-white group-hover:bg-[#1D4ED8]' : 'w-9 h-7 text-[#0B0D12] group-hover:text-[#1D4ED8]'
            }`}
          >
            <BrandMark className={scrolled ? 'w-5 h-3.5' : 'w-8 h-6'} />
          </span>
          <span className="flex items-center gap-2.5">
            <span className="font-semibold tracking-[0.04em] text-[14px] text-[#0B0D12] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
              {t.brandDisplay || 'JAHE Protocol'}
            </span>
            <span className="hidden xl:inline text-[11.5px] font-medium tracking-wide text-[#71717A] border-s border-black/15 ps-2.5 whitespace-nowrap">
              {t.brandSub}
            </span>
          </span>
        </a>

        {/* Desktop Nav with Active Indicator */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-black/[0.03] border border-black/[0.04]">
          {t.nav.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium tracking-wide transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#0B0D12] shadow-[0_1px_3px_rgba(11,13,18,0.12)]'
                    : 'text-[#52525B] hover:text-[#0B0D12] hover:bg-white/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-label="Select UN Official Language"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md hover:bg-white border border-black/[0.1] text-[11.5px] font-mono font-medium text-[#0B0D12] shadow-[0_1px_2px_rgba(11,13,18,0.04)] transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 stroke-[1.75] text-[#52525B]" />
              <span>{currentLangObj.short}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#71717A] transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div className="animate-panel-in absolute end-0 mt-2.5 w-48 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-[0_20px_50px_-14px_rgba(11,13,18,0.22)] p-1.5 z-50">
                <div className="px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#71717A]">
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
                      className={`w-full px-3 py-2 rounded-xl text-start text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B0D12] text-white font-medium'
                          : 'text-[#3F3F46] hover:bg-[#F5F5F2] hover:text-[#0B0D12]'
                      }`}
                    >
                      <span>{item.nativeName}</span>
                      <span
                        className={`flex items-center gap-1.5 font-mono text-[10px] ${
                          active ? 'text-[#93C5FD]' : 'text-[#71717A]'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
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
            className="hidden md:inline-flex items-center gap-1.5 rounded-full text-[12.5px] font-medium tracking-wide text-white bg-[#0B0D12] hover:bg-[#1D4ED8] px-4 py-2 shadow-[0_8px_20px_-8px_rgba(11,13,18,0.5)] hover:shadow-[0_10px_24px_-8px_rgba(29,78,216,0.55)] transition-all duration-200 whitespace-nowrap group"
          >
            {t.bookDemo}
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-full bg-white/70 border border-black/[0.08] text-[#0B0D12]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4 stroke-[1.75]" /> : <Menu className="w-4 h-4 stroke-[1.75]" />}
          </button>
        </div>

        {/* Hairline Scroll Progress inside pill */}
        {scrolled && (
          <div className="absolute bottom-0 inset-x-6 h-[2px] rounded-full overflow-hidden pointer-events-none">
            <div
              className="h-full bg-gradient-to-r from-[#1D4ED8] via-[#3B82F6] to-[#38BDF8] transition-[width] duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-panel-in lg:hidden mx-4 mt-2 rounded-2xl bg-white/95 backdrop-blur-2xl border border-black/[0.1] shadow-[0_24px_60px_-20px_rgba(11,13,18,0.28)] p-4 space-y-1">
          {t.nav.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-[14.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0B0D12] text-white'
                    : 'text-[#27272A] hover:bg-[#F5F5F2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl text-[13.5px] font-medium text-white bg-[#1D4ED8] py-3"
            >
              {t.bookDemo}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
