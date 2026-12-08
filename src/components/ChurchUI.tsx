import React, { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  FileText,
  Home,
  LayoutGrid,
  MapPin,
  X,
} from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { MasaLiturgi, MediaAsset, PublicTab } from '../types/church';
import { MasaStyle, formatBibleRef, getSabdaUrl, MASA_CONFIG } from '../utils/liturgy';
import { SacredReveal } from './MotionPrimitives';
import { PWAInstallButton } from './PWAInstallButton';

export const PilMasa: React.FC<{ masa: MasaLiturgi }> = ({ masa }) => {
  const cfg = MASA_CONFIG[masa];
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 pl-2.5 border border-[#D3C9B6] rounded-full text-[13px] font-medium text-[#1C1A17] bg-[#FBF8F2]/60 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full shrink-0"
        style={{ backgroundColor: cfg.liturgicalColor }}
      />
      <span>{cfg.label}</span>
    </div>
  );
};

export const MediaArch: React.FC<{
  asset?: MediaAsset;
  heightClass?: string;
  radiusStyle?: string;
  fallbackLabel?: string;
  fallbackImageSrc?: string;
  bgTone?: string;
}> = ({
  asset,
  heightClass = 'h-[230px]',
  radiusStyle = '110px 110px 8px 8px',
  fallbackLabel = 'FOTO KEGIATAN',
  fallbackImageSrc,
  bgTone = '#D9CFBB',
}) => {
  const patternId = useId();
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [asset?.dataUrl]);
  const hasRealPhoto = asset && !asset.isPlaceholder && asset.dataUrl && !imgError;

  return (
    <div
      className={`relative w-full overflow-hidden ${heightClass}`}
      style={{ borderRadius: radiusStyle, backgroundColor: bgTone }}
    >
      {hasRealPhoto ? (
        <>
          <img
            src={asset.dataUrl}
            alt={asset.caption || asset.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover sepia-[0.18] contrast-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1C1A17]/60 to-transparent"
          />
          {asset.credit && (
            <span className="absolute left-4 bottom-3 text-[11px] tracking-[0.12em] font-semibold text-[#FBF8F2]/90">
              {asset.credit.toUpperCase()}
            </span>
          )}
        </>
      ) : fallbackImageSrc ? (
        <>
          <img
            src={fallbackImageSrc}
            alt={asset?.caption || fallbackLabel}
            className="w-full h-full object-cover sepia-[0.12] contrast-[1.04] transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#171512]/70 via-[#171512]/15 to-transparent"
          />
          <span className="absolute left-4 bottom-3 text-[11px] tracking-[0.14em] font-semibold text-[#FBF8F2]/90">
            {asset?.slotLabel || fallbackLabel}
          </span>
        </>
      ) : (
        <>
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
                <path
                  d="M0 0.5H72M0 36.5H72M0.5 0V36M36.5 36V72"
                  fill="none"
                  stroke="#1C1A17"
                  strokeOpacity="0.10"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
          <span className="absolute left-1/2 bottom-3.5 -translate-x-1/2 text-[12px] tracking-[0.14em] font-semibold bg-[#FBF8F2] text-[#1C1A17] px-3 py-1 rounded-full whitespace-nowrap">
            {asset?.slotLabel || fallbackLabel}
          </span>
        </>
      )}
    </div>
  );
};

export const PublicDesktopHeader: React.FC<{
  activeTab: PublicTab;
  onSelectTab: (tab: PublicTab) => void;
  onOpenAdmin: () => void;
}> = ({ activeTab, onSelectTab, onOpenAdmin }) => {
  const navItems: { id: PublicTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'ibadah', label: 'Ibadah' },
    { id: 'warta', label: 'Warta' },
    { id: 'renungan', label: 'Renungan' },
    { id: 'lainnya', label: 'Lainnya' },
  ];

  return (
    <div className="hidden md:block sticky top-0 z-30 bg-[#FBF8F2]/85 backdrop-blur-md border-b border-[#DDD5C6]">
      <header className="flex items-center justify-between gap-8 max-w-6xl mx-auto px-6 py-4">
      <button
        type="button"
        onClick={() => onSelectTab('beranda')}
        className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer text-left"
      >
        <img src="/logo-mark.png" alt="" className="w-7 h-7 object-contain shrink-0" />
        <span className="font-display text-[26px] font-semibold tracking-[-0.01em] text-[#1C1A17]">
          Nehemia
        </span>
        <span className="text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">GPIB</span>
      </button>

      <nav aria-label="Navigasi desktop" className="flex items-center gap-6">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative min-h-[44px] px-1 text-[15px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'font-semibold text-[#1C1A17]'
                  : 'font-medium text-[#615A50] hover:text-[#1C1A17]'
              }`}
            >
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="desktop-nav-underline"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute left-0 right-0 bottom-1.5 h-[2px] rounded-full"
                  style={{ backgroundColor: 'var(--aksen-safe-text)' }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenAdmin}
          className="min-h-[44px] px-4 rounded-lg border border-[#1C1A17] text-[14px] font-semibold text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F3EEE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Panel Admin
        </button>
      </div>
    </header>
    </div>
  );
};

export const AtmosphericPageHeader: React.FC<{
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  masaStyle?: MasaStyle;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
  backLabel?: string;
  mobileRightSlot?: React.ReactNode;
}> = ({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  masaStyle,
  rightSlot,
  onBack,
  backLabel = 'Beranda',
  mobileRightSlot,
}) => (
  <section className="relative overflow-hidden bg-[#171512] text-[#FBF8F2]">
    <img
      src={imageSrc}
      alt={imageAlt}
      className="absolute inset-0 w-full h-full object-cover object-center"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(23,21,18,0.78) 0%, rgba(23,21,18,0.56) 40%, rgba(23,21,18,0.92) 100%)',
      }}
    />
    {masaStyle && (
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-[360px] h-[360px] rounded-full blur-3xl opacity-22 pointer-events-none"
        style={{ backgroundColor: masaStyle.glow }}
      />
    )}

    {onBack && (
      <header className="relative z-20 md:hidden flex items-center justify-between px-5 pt-4 pb-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-medium text-[#FBF8F2]/90 hover:text-[#FBF8F2] cursor-pointer"
        >
          <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>{backLabel}</span>
        </button>
        {mobileRightSlot ?? (
          masaStyle ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#FBF8F2]/25 bg-[#171512]/55 backdrop-blur-md text-[12px] font-medium text-[#FBF8F2] whitespace-nowrap">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: masaStyle.liturgicalColor }}
              />
              <span>{masaStyle.label}</span>
            </div>
          ) : null
        )}
      </header>
    )}

    <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-6 pt-5 pb-8 md:py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="max-w-2xl">
        <SacredReveal delay={0.04}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FBF8F2]/20 bg-[#171512]/50 backdrop-blur-sm text-[11px] tracking-[0.18em] font-semibold text-[#F3E2B3]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: masaStyle?.glow || '#E2B478' }}
            />
            <span>{eyebrow}</span>
          </div>
        </SacredReveal>
        <SacredReveal delay={0.1}>
          <h1 className="font-display text-[36px] sm:text-[46px] font-light leading-[1.06] tracking-[-0.02em] mt-3 text-balance">
            {title}
          </h1>
        </SacredReveal>
        {subtitle && (
          <SacredReveal delay={0.16}>
            <p className="mt-2.5 text-[16px] sm:text-[17px] text-[#D9CFBB] leading-relaxed">
              {subtitle}
            </p>
          </SacredReveal>
        )}
      </div>
      {rightSlot && (
        <SacredReveal delay={0.14} className="shrink-0">
          {rightSlot}
        </SacredReveal>
      )}
    </div>
  </section>
);

export const MobileSubpageTopBar: React.FC<{
  onBack: () => void;
  backLabel?: string;
  rightSlot?: React.ReactNode;
}> = ({ onBack, backLabel = 'Beranda', rightSlot }) => {
  const { activeMasa } = useChurchData();
  return (
    <header className="md:hidden flex items-center justify-between px-5 pt-3 pb-1">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[48px] text-[15px] font-medium text-[#615A50] hover:text-[#1C1A17] cursor-pointer"
      >
        <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
        <span>{backLabel}</span>
      </button>
      {rightSlot ?? <PilMasa masa={activeMasa} />}
    </header>
  );
};

export const BottomNav: React.FC<{
  activeTab: PublicTab;
  onSelectTab: (tab: PublicTab) => void;
}> = ({ activeTab, onSelectTab }) => {
  const items: { id: PublicTab; label: string; icon: React.ReactNode }[] = [
    { id: 'beranda', label: 'Beranda', icon: <Home className="w-[21px] h-[21px]" /> },
    { id: 'ibadah', label: 'Ibadah', icon: <Calendar className="w-[21px] h-[21px]" /> },
    { id: 'warta', label: 'Warta', icon: <FileText className="w-[21px] h-[21px]" /> },
    { id: 'renungan', label: 'Renungan', icon: <BookOpen className="w-[21px] h-[21px]" /> },
    { id: 'lainnya', label: 'Lainnya', icon: <LayoutGrid className="w-[21px] h-[21px]" /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-1 pointer-events-none">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto max-w-md mx-auto flex justify-between bg-[#1C1A17] rounded-[20px] p-1.5 shadow-xl"
      >
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={activeTab === item.id ? 'page' : undefined}
              className="relative flex-1 min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-[14px] text-[11px] transition-colors cursor-pointer z-10"
              style={{
                color: isActive ? '#171512' : '#D9CFBB',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-[14px] -z-10"
                  style={{ backgroundColor: 'var(--glow)' }}
                />
              )}
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export const TataIbadahModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useBodyScrollLock(true);
  const { warta, activeMasa } = useChurchData();
  const latestWarta = warta.find((w) => w.status === 'published') || warta[0];
  const cfg = MASA_CONFIG[activeMasa];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tata-ibadah-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] text-[#1C1A17] shadow-2xl overflow-hidden">
        <div
          className="px-6 py-5 flex items-start justify-between gap-4"
          style={{ backgroundColor: cfg.aksen, color: cfg.fg }}
        >
          <div>
            <div className="text-[12px] tracking-[0.2em] font-semibold opacity-90">
              TATA IBADAH RAYA
            </div>
            <h3 id="tata-ibadah-title" className="font-display text-[26px] font-medium mt-1 leading-tight">
              {latestWarta.dateLong}
            </h3>
            <div className="text-[14px] opacity-90 mt-1">
              {latestWarta.liturgicalSunday} · {latestWarta.editionNumber}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tata ibadah"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto overscroll-contain space-y-4">
          <p className="text-[14px] text-[#615A50] pb-3 border-b border-[#CFC5B1]">
            {latestWarta.pelayananInfo}
          </p>

          <ol className="space-y-4">
            {latestWarta.tataIbadah.map((item, idx) => (
              <li key={item.bagian} className="flex gap-3.5 pb-4 border-b border-[#EAE2D2] last:border-b-0">
                <span className="font-display text-[24px] font-light text-[#615A50] tabular-nums w-6 shrink-0 leading-none pt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[16px] leading-snug">{item.bagian}</div>
                  <div className="text-[14px] text-[#615A50] mt-0.5">{item.keterangan}</div>
                  {item.nyanyian && (
                    <div className="text-[14px] font-medium mt-1.5" style={{ color: 'var(--aksen-safe-text)' }}>
                      Nyanyian: {item.nyanyian}
                    </div>
                  )}
                  {item.referensi && (
                    <a
                      href={getSabdaUrl(item.referensi)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 min-h-[36px] text-[14px] font-semibold underline underline-offset-4"
                    >
                      <span>
                        {item.referensi.label}: {formatBibleRef(item.referensi)} (Baca di SABDA)
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="p-4 border-t border-[#DDD5C6] bg-[#F3EEE4] flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[48px] rounded-lg font-semibold text-[15px] cursor-pointer"
            style={{ backgroundColor: 'var(--aksen)', color: 'var(--aksen-fg)' }}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export const PetunjukArahModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useBodyScrollLock(true);
  const { settings } = useChurchData();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${settings.mapsQuery}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="peta-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] p-6 text-[#1C1A17] shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
              LOKASI GEREJA
            </div>
            <h3 id="peta-modal-title" className="font-display text-[26px] font-medium mt-1">
              {settings.churchName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup petunjuk arah"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-[#F3EEE4] border border-[#DDD5C6] space-y-2.5 text-[15px]">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#615A50]" aria-hidden="true" />
            <div>
              <div className="font-semibold">Gedung Gereja Utama</div>
              <div className="text-[#615A50]">{settings.address}</div>
            </div>
          </div>
          <div className="pt-2 border-t border-[#DDD5C6] text-[14px] text-[#615A50]">
            <div>Sekretariat: {settings.secretariatHours}</div>
            <div>Telepon: {settings.secretariatPhone}</div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] rounded-lg flex items-center justify-center gap-2 font-semibold text-[16px]"
            style={{ backgroundColor: 'var(--aksen)', color: 'var(--aksen-fg)' }}
          >
            <span>Buka di Google Maps</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] rounded-lg border border-[#1C1A17] font-semibold text-[15px] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, maxWidthClass = 'max-w-lg', children }) => {
  const titleId = useId();
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1A17]/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-5 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidthClass} bg-[#FBF8F2] border border-[#DDD5C6] rounded-t-2xl sm:rounded-2xl max-h-[90vh] flex flex-col`}
      >
        <div className="px-5 py-4 border-b border-[#DDD5C6] flex items-center justify-between gap-3">
          <h2 id={titleId} className="font-display text-[22px] font-medium">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-10 h-10 rounded-full border border-[#D3C9B6] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
};

export const InstallBannerCard: React.FC = () => {
  return (
    <div className="mt-4">
      <PWAInstallButton variant="card" />
    </div>
  );
};
