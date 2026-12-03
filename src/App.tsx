import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  Headset,
  MonitorSmartphone,
  Play,
  Send,
  ShieldCheck,
  Star,
  Tv,
  Zap,
} from 'lucide-react';
import { Navbar, ModalType } from './components/Navbar';
import { InteractiveModal } from './components/Modals';
import {
  buildWhatsAppUrl,
  FAQ_ITEMS,
  Lang,
  PRICING_BY_CONNECTIONS,
  REVIEWS,
  TELEGRAM_URL,
} from './data/tiviData';
import {
  CURRENCY_STORAGE_KEY,
  CurrencyCode,
  formatPrice,
  getInitialCurrency,
} from './data/currencies';
import {
  detectBrowserLanguage,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from './data/translations';

import HERO_IMG from './assets/images/hero_iptv_cinema_1796182114066.jpg';
import DEVICES_IMG from './assets/images/devices_streaming_suite_1796182114980.jpg';
import VOD_IMG from './assets/images/sports_vod_showcase_1796182114883.jpg';

const LANG_STORAGE_KEY = 'iptv_pro_lang';

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
  }
  return detectBrowserLanguage();
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [currency, setCurrency] = useState<CurrencyCode>(getInitialCurrency);
  const [connections, setConnections] = useState<1 | 2>(1);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [devicesImgFailed, setDevicesImgFailed] = useState(false);
  const [vodImgFailed, setVodImgFailed] = useState(false);
  const [legalNotice, setLegalNotice] = useState<string | null>(null);

  useEffect(() => {
    const meta = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
    document.documentElement.dir = meta?.dir ?? 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLanguageChange = (nextLang: Lang) => {
    setLang(nextLang);
    setLegalNotice(null);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    }
  };

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, nextCurrency);
    }
  };

  const t = TRANSLATIONS[lang];
  const activePlans = PRICING_BY_CONNECTIONS[connections];

  const freeTrialUrl = buildWhatsAppUrl(t.whatsappMessages.freeTrial);
  const whatsappSupportUrl = buildWhatsAppUrl(t.whatsappMessages.support);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#080C14] text-[#F8FAFC]">
      <Navbar
        lang={lang}
        currency={currency}
        onChangeLang={handleLanguageChange}
        onChangeCurrency={handleCurrencyChange}
        onOpenModal={setActiveModal}
      />

      <main>
        {/* 1. HERO SECTION */}
        <section
          className="relative overflow-hidden border-b border-white/[0.06]"
          style={{
            background:
              'radial-gradient(900px 480px at 12% 0%, rgba(37,99,235,0.22), transparent 60%), radial-gradient(760px 440px at 90% 18%, rgba(20,184,166,0.14), transparent 55%), #080C14',
          }}
        >
          <div className="mx-auto max-w-[1200px] px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Hero Left Copy */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                  {t.hero.kicker}
                </p>

                <h1
                  className="mt-4 font-display font-extrabold tracking-tight text-white"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                    lineHeight: 1.08,
                    textWrap: 'balance',
                  }}
                >
                  {t.hero.titlePrefix}
                  <span className="tivi-gradient-text">{t.hero.titleHighlight}</span>
                  {t.hero.titleSuffix}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pricing')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg tivi-gradient-bg px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
                  >
                    <span>{t.hero.choosePlan}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={freeTrialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#3B82F6] hover:text-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <Play className="h-4 w-4" />
                    <span>{t.hero.freeTrial}</span>
                  </a>

                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0088CC] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.hero.telegramChat}</span>
                  </a>
                </div>
              </div>

              {/* Hero Right 16:9 Visual */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101622]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMG}
                      alt="4K live football match streaming on a frameless OLED Smart TV powered by IPTV PRO"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#101622] to-[#0B1F24] p-8 text-center">
                      <Tv className="h-12 w-12 text-[#3B82F6]" />
                      <p className="mt-3 font-display text-lg font-semibold text-white">
                        4K UHD Live Sports & Cinema
                      </p>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C14]/80 via-transparent to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-[#CBD5E1]">
                    <span className="font-medium">{t.hero.broadcastLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Stats Row below hero split */}
            <div className="mt-12 grid grid-cols-2 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0F1521] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {[
                { value: '28,000+', label: t.stats.channels },
                { value: '100,000+', label: t.stats.vod },
                { value: '9,000+', label: t.stats.users },
                { value: '99.9%', label: t.stats.uptime },
              ].map((stat) => (
                <div key={stat.label} className="px-6 py-6 text-center">
                  <div className="font-display text-2xl font-extrabold tivi-gradient-text tabular-nums sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. HOW IT WORKS (Editorial 3-Step Flow) */}
        <section
          id="how-it-works"
          className="border-b border-white/[0.06] bg-[#0B101A] py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                {t.howItWorks.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.howItWorks.titlePrefix}
                <span className="tivi-gradient-text">{t.howItWorks.titleHighlight}</span>
              </h2>
              <p className="mt-3 text-base text-[#94A3B8]">{t.howItWorks.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-10 md:grid-cols-3">
              {[
                {
                  num: '01.',
                  title: t.howItWorks.step1Title,
                  desc: t.howItWorks.step1Desc.replace(
                    /(\$15|15 \$)/g,
                    formatPrice(15, currency)
                  ),
                  type: 'button' as const,
                  action: t.howItWorks.step1Action,
                  onClick: () => scrollToSection('pricing'),
                },
                {
                  num: '02.',
                  title: t.howItWorks.step2Title,
                  desc: t.howItWorks.step2Desc,
                  type: 'link' as const,
                  action: t.howItWorks.step2Action,
                  href: freeTrialUrl,
                },
                {
                  num: '03.',
                  title: t.howItWorks.step3Title,
                  desc: t.howItWorks.step3Desc,
                  type: 'none' as const,
                },
              ].map((step) => (
                <div key={step.num} className="flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-sm font-bold text-[#3B82F6] tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {step.desc}
                    </p>
                  </div>
                  {step.type === 'link' ? (
                    <a
                      href={step.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14B8A6] transition-colors hover:text-white"
                    >
                      <span>{step.action}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : step.type === 'button' ? (
                    <button
                      type="button"
                      onClick={step.onClick}
                      className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14B8A6] transition-colors hover:text-white"
                    >
                      <span>{step.action}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PRICING MATRIX SECTION (1 & 2 Connections only) */}
        <section id="pricing" className="border-b border-white/[0.06] bg-[#080C14] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                {t.pricing.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.pricing.titlePrefix}
                <span className="tivi-gradient-text">{t.pricing.titleHighlight}</span>
                {t.pricing.titleSuffix}
              </h2>
              <p className="mt-3 text-base text-[#94A3B8]">{t.pricing.subtitle}</p>

              {/* Segmented Connections Selector (1 & 2 Connections only) */}
              <div
                role="tablist"
                aria-label="Simultaneous connections"
                className="mt-8 inline-flex flex-wrap justify-center gap-1 rounded-xl border border-white/[0.08] bg-[#101622] p-1.5"
              >
                {([1, 2] as const).map((count) => {
                  const active = connections === count;
                  return (
                    <button
                      key={count}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setConnections(count)}
                      className={`cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 tabular-nums sm:text-sm ${
                        active
                          ? 'tivi-gradient-bg text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {count === 1
                        ? `1 ${t.pricing.connectionSingular}`
                        : `2 ${t.pricing.connectionPlural}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Column Pricing Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {activePlans.map((plan) => {
                const periodInfo = t.pricing.periods[plan.durationMonths];
                const savingsLabel =
                  plan.durationMonths === 1
                    ? `${connections} ${
                        connections === 1
                          ? t.pricing.activeScreenSingular
                          : t.pricing.activeScreenPlural
                      }`
                    : connections === 1
                    ? t.pricing.periods[plan.durationMonths].savings1
                    : t.pricing.periods[plan.durationMonths].savings2;

                const displayPrice = formatPrice(plan.price, currency);

                const orderUrl = buildWhatsAppUrl(
                  t.whatsappMessages.orderTemplate(
                    periodInfo.label,
                    connections,
                    displayPrice
                  )
                );

                const cardTrialUrl = buildWhatsAppUrl(
                  t.whatsappMessages.cardTrialTemplate(periodInfo.label, connections)
                );

                return (
                  <div
                    key={plan.id}
                    className={`flex flex-col rounded-2xl border p-6 transition-transform duration-150 hover:-translate-y-1 ${
                      plan.popular
                        ? 'border-[#3B82F6] bg-[#111A2E]'
                        : 'border-white/[0.08] bg-[#101622]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#94A3B8]">
                        {periodInfo.label}
                      </span>
                      {plan.popular && (
                        <span className="text-xs font-semibold text-[#14B8A6]">
                          {t.pricing.mostPopular}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="font-display text-4xl font-extrabold text-white tabular-nums sm:text-5xl">
                        {displayPrice}
                      </span>
                      <span className="text-sm text-[#64748B]">{periodInfo.unit}</span>
                    </div>

                    <p className="mt-1.5 min-h-[18px] text-xs font-medium text-[#14B8A6]">
                      {savingsLabel}
                    </p>

                    <div className="my-5 h-px bg-white/[0.07]" />

                    <ul className="mb-7 flex-1 space-y-2.5 text-sm text-[#CBD5E1]">
                      {t.pricing.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col gap-2.5">
                      <a
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full rounded-lg py-3 text-center text-sm font-semibold whitespace-nowrap transition-opacity duration-150 ${
                          plan.popular
                            ? 'tivi-gradient-bg text-white hover:opacity-90'
                            : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                        }`}
                      >
                        {t.pricing.getStarted}
                      </a>

                      <a
                        href={cardTrialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full rounded-lg border border-white/[0.14] bg-[#0B101A] py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] whitespace-nowrap transition-colors duration-150 hover:border-[#14B8A6] hover:text-white"
                      >
                        {t.pricing.freeTrial}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. WHY IPTV PRO — ASYMMETRIC BENTO GRID */}
        <section className="border-b border-white/[0.06] bg-[#0B101A] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                {t.why.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.why.titlePrefix}
                <span className="tivi-gradient-text">{t.why.titleHighlight}</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {/* Marquee Bento Card (col-span-2) */}
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101622] lg:col-span-2">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {!vodImgFailed ? (
                    <img
                      src={VOD_IMG}
                      alt="IPTV PRO 4K live motorsport sports and cinema on-demand library showcase"
                      referrerPolicy="no-referrer"
                      onError={() => setVodImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#141C2B]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/55 to-transparent" />
                </div>

                <div className="relative z-10 -mt-24 p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
                    {t.why.marqueeKicker}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {t.why.marqueeTitle}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
                    {t.why.marqueeDesc}
                  </p>
                </div>
              </div>

              {/* Stacked Secondary Capabilities (col-span-1) */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101622] p-6">
                  <div>
                    <Zap className="h-6 w-6 text-[#3B82F6]" />
                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {t.why.card1Title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {t.why.card1Desc}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#14B8A6] tabular-nums">
                    {t.why.card1Meta}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101622] p-6">
                  <div>
                    <Headset className="h-6 w-6 text-[#14B8A6]" />
                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {t.why.card2Title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {t.why.card2Desc}
                    </p>
                  </div>
                  <a
                    href={whatsappSupportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-[#3B82F6]"
                  >
                    <span>{t.why.card2Action}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. DEVICE COMPATIBILITY SPLIT */}
        <section id="devices" className="border-b border-white/[0.06] bg-[#080C14] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101622]">
                  {!devicesImgFailed ? (
                    <img
                      src={DEVICES_IMG}
                      alt="IPTV PRO running across Smart TV, smartphone, tablet, and streaming stick"
                      referrerPolicy="no-referrer"
                      onError={() => setDevicesImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] items-center justify-center p-8 text-[#94A3B8]">
                      <MonitorSmartphone className="h-12 w-12" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                  {t.devices.kicker}
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.devices.titlePrefix}
                  <span className="tivi-gradient-text">{t.devices.titleHighlight}</span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                  {t.devices.subtitle}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  {[
                    'Samsung & LG Smart TV , SMART TV',
                    'Amazon Firestick / Fire TV',
                    'Android TV & Nvidia Shield',
                    'Apple TV, iPhone & iPad',
                    'Windows, macOS & Web',
                    'MAG Box & Enigma2',
                  ].map((device) => (
                    <div
                      key={device}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#CBD5E1]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                      <span>{device}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setActiveModal('installation')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.16] bg-[#101622] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#3B82F6]"
                  >
                    <span>{t.devices.guideBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CUSTOMER REVIEWS */}
        <section className="border-b border-white/[0.06] bg-[#0B101A] py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                {t.reviews.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.reviews.titlePrefix}
                <span className="tivi-gradient-text">{t.reviews.titleHighlight}</span>
              </h2>
              <p className="mt-3 text-base text-[#94A3B8]">{t.reviews.subtitle}</p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101622] p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#F59E0B]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                      “{review.quote[lang]}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full tivi-gradient-bg font-display text-sm font-bold text-white">
                      {review.initial}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white">
                        {review.name}
                      </div>
                      <div className="truncate text-xs text-[#94A3B8]">
                        {review.location} · {review.device}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ ACCORDION */}
        <section id="faq" className="border-b border-white/[0.06] bg-[#080C14] py-20">
          <div className="mx-auto max-w-[900px] px-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
                {t.faq.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.faq.titlePrefix}
                <span className="tivi-gradient-text">{t.faq.titleHighlight}</span>
              </h2>
            </div>

            <div className="mt-10 space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q.en}
                    className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#101622]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-white transition-colors hover:text-[#3B82F6] sm:text-base"
                    >
                      <span>{item.q[lang]}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#3B82F6]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/[0.06] bg-[#0C121D] px-5 py-4 text-sm leading-relaxed text-[#94A3B8]">
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. FREE TRIAL FINAL CTA */}
        <section
          className="relative py-20"
          style={{
            background:
              'radial-gradient(820px 420px at 50% 50%, rgba(37,99,235,0.16), transparent 65%), #080C14',
          }}
        >
          <div className="tivi-hairline-gradient mx-auto mb-16 h-px max-w-[900px]" />
          <div className="mx-auto max-w-[820px] px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6]">
              {t.cta.kicker}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {t.cta.titlePrefix}
              <span className="tivi-gradient-text">{t.cta.titleHighlight}</span>
              {t.cta.titleSuffix}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#94A3B8]">
              {t.cta.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={freeTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg tivi-gradient-bg px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90"
              >
                {t.cta.startTrial}
              </a>
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#05200F] whitespace-nowrap transition-opacity hover:opacity-90"
              >
                {t.cta.whatsappSupport}
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#0088CC] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90"
              >
                {t.cta.telegram}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="relative border-t border-white/[0.08] bg-[#060910] pt-16 pb-10">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="inline-flex items-center gap-2 font-display text-xl font-bold text-white"
              >
                <span>
                  IPTV <span className="text-[#3B82F6]">PRO</span>
                </span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                {t.footer.about}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.explore}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('pricing')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.subscriptions}
                  </button>
                </li>
                <li>
                  <a
                    href={freeTrialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {t.footer.freeTrial}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('devices')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.supportedDevices}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.help}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('installation')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.installationGuide}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('faq')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.faq}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('support')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.contactUs}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.legalLang}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalNotice(t.footer.privacyText)}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalNotice(t.footer.refundText)}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.refund}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalNotice(t.footer.termsText)}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.footer.terms}
                  </button>
                </li>
                <li className="pt-2">
                  <label
                    htmlFor="footer-lang-select"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#14B8A6]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{t.footer.languageLabel}</span>
                  </label>
                  <select
                    id="footer-lang-select"
                    value={lang}
                    onChange={(e) => handleLanguageChange(e.target.value as Lang)}
                    className="w-full cursor-pointer rounded-lg border border-white/[0.12] bg-[#101622] px-3 py-2 text-xs font-medium text-white focus:border-[#3B82F6] focus:outline-none"
                  >
                    {SUPPORTED_LANGUAGES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </li>
              </ul>
            </div>
          </div>

          {legalNotice && (
            <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#101622] px-5 py-3.5 text-xs text-[#CBD5E1]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>{legalNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setLegalNotice(null)}
                className="cursor-pointer font-semibold text-[#94A3B8] hover:text-white"
              >
                {t.footer.dismiss}
              </button>
            </div>
          )}

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#64748B] sm:flex-row">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-5">
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <InteractiveModal
        activeModal={activeModal}
        lang={lang}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
