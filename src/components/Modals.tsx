import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageSquare, Send, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INSTALL_PLATFORMS,
  Lang,
  TELEGRAM_URL,
} from '../data/tiviData';
import { TRANSLATIONS } from '../data/translations';
import { ModalType } from './Navbar';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  title,
  subtitle,
  onClose,
  maxWidth = 'max-w-3xl',
  children,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0F1521] p-6 sm:p-8 text-[#F8FAFC] shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-[#94A3B8]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#161F30] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

interface InteractiveModalProps {
  activeModal: ModalType;
  lang: Lang;
  onClose: () => void;
}

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  activeModal,
  lang,
  onClose,
}) => {
  const [installTab, setInstallTab] = useState(INSTALL_PLATFORMS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!activeModal) return null;

  const t = TRANSLATIONS[lang];

  if (activeModal === 'installation') {
    const currentPlatform =
      INSTALL_PLATFORMS.find((p) => p.id === installTab) || INSTALL_PLATFORMS[0];

    const handleCopy = (code: string) => {
      navigator.clipboard?.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    };

    return (
      <ModalShell
        title={t.modals.installTitle}
        subtitle={t.modals.installSubtitle}
        onClose={onClose}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6">
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#080C14] p-1">
            {INSTALL_PLATFORMS.map((plat) => (
              <button
                key={plat.id}
                type="button"
                onClick={() => setInstallTab(plat.id)}
                className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  installTab === plat.id
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {plat.name.split(' & ')[0]}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#131B2A] p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {currentPlatform.name}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {currentPlatform.subtitle} ·{' '}
                  {currentPlatform.recommendedApps.join(', ')}
                </p>
              </div>

              {currentPlatform.downloaderCode && (
                <button
                  type="button"
                  onClick={() => handleCopy(currentPlatform.downloaderCode!)}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-lg border border-[#3B82F6]/30 bg-[#2563EB]/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]/25"
                >
                  <span className="text-[#CBD5E1]">{t.modals.downloaderCode}</span>
                  <span className="font-mono text-base font-bold text-white tabular-nums">
                    {currentPlatform.downloaderCode}
                  </span>
                  {copiedCode ? (
                    <Check className="h-4 w-4 text-[#14B8A6]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#94A3B8]" />
                  )}
                </button>
              )}
            </div>

            <ol className="mt-5 space-y-3.5">
              {currentPlatform.steps[lang].map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 text-sm leading-relaxed text-[#CBD5E1]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.06] font-mono text-xs font-bold text-[#3B82F6] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </ModalShell>
    );
  }

  const whatsappSupportUrl = buildWhatsAppUrl(t.whatsappMessages.support);

  return (
    <ModalShell
      title={t.modals.supportTitle}
      subtitle={t.modals.supportSubtitle}
      onClose={onClose}
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <a
          href={whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-[#25D366]/35 bg-[#25D366]/10 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#25D366]/20"
        >
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-[#25D366]" />
            <div>
              <div className="text-[#25D366]">{t.cta.whatsappSupport}</div>
              <div className="text-xs font-normal text-[#CBD5E1]">
                {t.modals.whatsappDesc}
              </div>
            </div>
          </div>
          <span className="font-mono text-xs text-[#25D366]">+212 710 392 629</span>
        </a>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-[#38BDF8]/35 bg-[#0088CC]/15 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#0088CC]/25"
        >
          <div className="flex items-center gap-3">
            <Send className="h-5 w-5 text-[#38BDF8]" />
            <div>
              <div className="text-[#38BDF8]">{t.hero.telegramChat}</div>
              <div className="text-xs font-normal text-[#CBD5E1]">
                {t.modals.telegramDesc}
              </div>
            </div>
          </div>
          <span className="font-mono text-xs text-[#38BDF8]">@iptvservr</span>
        </a>
      </div>
    </ModalShell>
  );
};
