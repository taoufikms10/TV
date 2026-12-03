import React, { useState } from 'react';
import { Coins, Globe, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, Lang } from '../data/tiviData';
import { CurrencyCode, SUPPORTED_CURRENCIES } from '../data/currencies';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/translations';

export type ModalType = null | 'installation' | 'support';

interface NavbarProps {
  lang: Lang;
  currency: CurrencyCode;
  onChangeLang: (lang: Lang) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currency,
  onChangeLang,
  onChangeCurrency,
  onOpenModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];
  const trialUrl = buildWhatsAppUrl(t.whatsappMessages.freeTrial);

  const handleNavScroll = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalNav = (modal: ModalType) => {
    setMobileOpen(false);
    onOpenModal(modal);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080C14]/90 backdrop-blur-md">
      <div
        dir="ltr"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6 shrink-0"
            viewBox="0 0 28 28"
            fill="none"
          >
            <rect width="28" height="28" rx="6" fill="#2563EB" />
            <path d="M10.5 8.5L20 14L10.5 19.5V8.5Z" fill="#FFFFFF" />
            <rect x="7" y="8.5" width="2" height="11" rx="1" fill="#14B8A6" />
          </svg>
          <span>
            IPTV <span className="text-[#3B82F6]">PRO</span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleNavScroll('how-it-works');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNavScroll('pricing');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
          >
            {t.nav.pricing}
          </a>
          <a
            href="#devices"
            onClick={(e) => {
              e.preventDefault();
              handleNavScroll('devices');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
          >
            {t.nav.devices}
          </a>
          <button
            type="button"
            onClick={() => handleModalNav('installation')}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
          >
            {t.nav.installation}
          </button>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              handleNavScroll('faq');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
          >
            {t.nav.faq}
          </a>
        </nav>

        {/* Zone 3: Currency Switcher + Language Switcher + Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="relative flex items-center rounded-lg border border-white/[0.12] bg-[#101622] px-1.5 sm:px-2.5 h-9 transition-colors hover:border-[#3B82F6]/50">
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#3B82F6] pointer-events-none" />
            <select
              id="header-currency-select"
              aria-label="Currency"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              className="cursor-pointer bg-transparent ps-1 pe-0.5 text-xs font-semibold text-white focus:outline-none"
            >
              {SUPPORTED_CURRENCIES.map((item) => (
                <option
                  key={item.code}
                  value={item.code}
                  className="bg-[#101622] text-white"
                >
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="relative flex items-center rounded-lg border border-white/[0.12] bg-[#101622] px-1.5 sm:px-2.5 h-9 transition-colors hover:border-[#3B82F6]/50">
            <Globe className="h-3.5 w-3.5 shrink-0 text-[#14B8A6] pointer-events-none" />
            <select
              id="header-lang-select"
              aria-label={t.footer.languageLabel}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as Lang)}
              className="max-w-[74px] sm:max-w-none cursor-pointer bg-transparent ps-1 pe-0.5 text-xs font-medium text-white focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option
                  key={item.code}
                  value={item.code}
                  className="bg-[#101622] text-white"
                >
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center whitespace-nowrap shrink-0 rounded-lg bg-[#2563EB] px-4 h-9 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
          >
            {t.nav.freeTrial}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101622] text-white transition-colors hover:border-[#3B82F6]/50 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B101A] px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-[#CBD5E1]">
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                handleNavScroll('how-it-works');
              }}
              className="flex min-h-[44px] items-center hover:text-[#3B82F6]"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                handleNavScroll('pricing');
              }}
              className="flex min-h-[44px] items-center hover:text-[#3B82F6]"
            >
              {t.nav.pricing}
            </a>
            <a
              href="#devices"
              onClick={(e) => {
                e.preventDefault();
                handleNavScroll('devices');
              }}
              className="flex min-h-[44px] items-center hover:text-[#3B82F6]"
            >
              {t.nav.devices}
            </a>
            <button
              type="button"
              onClick={() => handleModalNav('installation')}
              className="flex min-h-[44px] items-center text-start hover:text-[#3B82F6] cursor-pointer"
            >
              {t.nav.installation}
            </button>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                handleNavScroll('faq');
              }}
              className="flex min-h-[44px] items-center hover:text-[#3B82F6]"
            >
              {t.nav.faq}
            </a>
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] sm:hidden"
            >
              {t.nav.freeTrial}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
