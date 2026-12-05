import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  MediaArch,
  PetunjukArahModal,
  PilMasa,
  TataIbadahModal,
} from '../components/ChurchUI';
import { SacredInView, SacredReveal } from '../components/MotionPrimitives';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useChurchData } from '../context/ChurchDataContext';
import { LainnyaView, PostItem, PublicTab } from '../types/church';
import {
  formatBibleRef,
  formatIndonesianDate,
  getPostActivityImage,
  getRelativeDayLabel,
  getSabdaUrl,
  getTodayISO,
  MASA_CONFIG,
} from '../utils/liturgy';

interface BerandaPageProps {
  onNavigateTab: (tab: PublicTab) => void;
  onNavigateLainnya: (view: LainnyaView) => void;
  onOpenPost: (post: PostItem) => void;
  onOpenAdmin: () => void;
}

export const BerandaPage: React.FC<BerandaPageProps> = ({
  onNavigateTab,
  onNavigateLainnya,
  onOpenPost,
  onOpenAdmin,
}) => {
  const {
    activeMasa,
    settings,
    occurrences,
    serviceRules,
    devotionals,
    posts,
    people,
    media,
  } = useChurchData();

  const [showTataModal, setShowTataModal] = useState(false);
  const [showPetaModal, setShowPetaModal] = useState(false);

  const masaStyle = MASA_CONFIG[activeMasa];
  const todayISO = getTodayISO();

  // Nearest Sunday / Main Service for Hero
  const heroOccurrence = useMemo(() => {
    return (
      occurrences.find((o) => o.category === 'raya' && !o.isCancelled && o.dateISO >= todayISO) ||
      occurrences.find((o) => o.category === 'raya' && !o.isCancelled) ||
      occurrences[0]
    );
  }, [occurrences, todayISO]);

  const heroDateInfo = formatIndonesianDate(heroOccurrence?.dateISO || todayISO);
  const heroRelLabel = heroOccurrence
    ? getRelativeDayLabel(heroOccurrence.dateISO, todayISO)
    : 'Besok';

  // Today's devotional (published)
  const todayDevotional = useMemo(() => {
    const published = devotionals.filter((d) => d.status === 'published');
    return (
      published.find((d) => d.dateISO === todayISO) ||
      published[published.length - 1] ||
      devotionals[0]
    );
  }, [devotionals, todayISO]);

  // Carousel "Pekan ini"
  const weeklyWidths = ['236px', '176px', '168px', '188px', '172px', '212px', '176px', '168px'];
  const weeklyCards = serviceRules.map((rule, idx) => ({
    ...rule,
    w: weeklyWidths[idx % weeklyWidths.length],
    isHighlighted: rule.category === 'raya',
  }));

  // Published posts
  const publishedPosts = useMemo(
    () => posts.filter((p) => p.status === 'published'),
    [posts]
  );
  const featuredPost = publishedPosts[0];
  const secondaryPosts = publishedPosts.slice(1, 4);
  const featuredMedia = featuredPost?.imageId
    ? media.find((m) => m.id === featuredPost.imageId)
    : undefined;
  const heroBgAsset = media.find((m) => m.id === 'media-hero' && !m.isPlaceholder && m.dataUrl);
  const heroBgUrl = heroBgAsset?.dataUrl || '/images/hero-sanctuary.jpg';
  const historyBgAsset = media.find((m) => m.id === 'media-history-1' && !m.isPlaceholder && m.dataUrl);
  const historyBgUrl = historyBgAsset?.dataUrl || '/images/history-stone.jpg';

  // Active servants preview (non-historical)
  const activeServants = useMemo(
    () => people.filter((p) => !p.isHistorical).slice(0, 6),
    [people]
  );

  return (
    <div className="pb-28 md:pb-16">
      {/* FULL-BLEED MODERN SACRED HERO (EDGE-TO-EDGE MOBILE + DESKTOP) */}
      <section className="relative overflow-hidden bg-[#171512] text-[#FBF8F2] min-h-[82svh] md:min-h-0 flex flex-col justify-between">
        <motion.img
          src={heroBgUrl}
          alt="Ruang Ibadah GPIB Jemaat Nehemia Cibogo Bogor"
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(23,21,18,0.72) 0%, rgba(23,21,18,0.34) 38%, rgba(23,21,18,0.92) 84%, rgba(23,21,18,0.98) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(23,21,18,0.88) 0%, rgba(23,21,18,0.62) 52%, rgba(23,21,18,0.88) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/3 w-[420px] h-[420px] rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ backgroundColor: masaStyle.glow }}
        />

        {/* MOBILE OVERLAY HEADER ON TOP OF FULL-BLEED PHOTO */}
        <header className="relative z-20 md:hidden px-5 pt-5 pb-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo-icon.png"
                alt=""
                className="w-8 h-8 rounded-lg shadow-sm shrink-0"
              />
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-display text-[22px] font-semibold tracking-[-0.01em] text-[#FBF8F2]">
                  Nehemia
                </span>
                <span className="text-[11px] tracking-[0.16em] text-[#F3E2B3] font-semibold">
                  GPIB
                </span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#FBF8F2]/25 bg-[#171512]/55 backdrop-blur-md text-[12px] font-medium text-[#FBF8F2] whitespace-nowrap shrink-0">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: masaStyle.liturgicalColor }}
              />
              <span>{masaStyle.label}</span>
            </div>
          </div>
        </header>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-6 pt-16 pb-9 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SacredReveal delay={0.05}>
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#FBF8F2]/20 bg-[#171512]/50 backdrop-blur-sm text-[10px] sm:text-[12px] tracking-[0.10em] sm:tracking-[0.18em] font-semibold text-[#F3E2B3] whitespace-nowrap max-w-full">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: masaStyle.glow }}
                />
                <span className="truncate">
                  {settings.churchName.toUpperCase()} · {settings.city.replace(',', ' ·').toUpperCase()}
                </span>
              </div>
            </SacredReveal>

            <SacredReveal delay={0.12}>
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[56px] font-light leading-[1.06] tracking-[-0.02em] text-balance">
                Ruang teduh untuk{' '}
                <span className="italic font-normal" style={{ color: masaStyle.glow }}>
                  firman, ibadah,
                </span>{' '}
                dan persekutuan.
              </h1>
            </SacredReveal>

            <SacredReveal delay={0.2}>
              <p className="text-[17px] text-[#D9CFBB] max-w-xl leading-relaxed">
                {heroOccurrence?.name || 'Ibadah Raya'} berikutnya pada{' '}
                <strong className="text-[#FBF8F2] font-semibold">
                  {heroDateInfo.dayName}, {heroDateInfo.dayNum} {heroDateInfo.monthName}
                </strong>{' '}
                pukul <span className="tabular-nums">{heroOccurrence?.time || '08.00'} WIB</span> di{' '}
                {heroOccurrence?.place || 'Gedung Gereja'}.
              </p>
            </SacredReveal>

            <SacredReveal delay={0.26}>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowTataModal(true)}
                  className="min-h-[48px] px-6 rounded-xl font-semibold text-[16px] inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer shadow-lg"
                  style={{ backgroundColor: masaStyle.glow, color: '#171512' }}
                >
                  Tata Ibadah
                </button>
                <button
                  type="button"
                  onClick={() => setShowPetaModal(true)}
                  className="min-h-[48px] px-6 rounded-xl border border-[#FBF8F2]/35 bg-[#FBF8F2]/10 backdrop-blur-sm font-semibold text-[16px] text-[#FBF8F2] hover:bg-[#FBF8F2]/20 transition-colors inline-flex items-center justify-center cursor-pointer"
                >
                  Petunjuk Arah
                </button>
              </div>
            </SacredReveal>
          </div>

          {/* Signature Liturgical Arch Card */}
          <SacredReveal delay={0.18} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className="w-full max-w-[340px] px-7 pt-10 pb-7 text-center backdrop-blur-md shadow-2xl"
              style={{
                borderRadius: '170px 170px 16px 16px',
                border: `1px solid ${masaStyle.border}`,
                background: `linear-gradient(180deg, rgba(23,21,18,0.68) 0%, ${masaStyle.deep}f2 100%)`,
                color: '#FBF8F2',
              }}
            >
              <span className="text-[11px] tracking-[0.22em] font-semibold uppercase opacity-90">
                MINGGU INI · {heroRelLabel.toUpperCase()}
              </span>
              <div className="font-display text-[108px] sm:text-[120px] leading-[0.95] font-light tracking-[-0.04em] mt-2 tabular-nums">
                {heroDateInfo.dayNum}
              </div>
              <div className="font-display text-[24px] font-medium mt-1">
                {heroDateInfo.monthName}
              </div>
              <div className="inline-flex items-center justify-center gap-2 font-display italic text-[18px] mt-1 opacity-95">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/30"
                  style={{ backgroundColor: masaStyle.liturgicalColor }}
                />
                <span>{masaStyle.heroLabel}</span>
              </div>
              <div className="mt-5 pt-4 border-t border-white/20 text-[14px] tabular-nums opacity-95">
                {heroOccurrence?.name || 'Ibadah Raya'} · {heroOccurrence?.time || '08.00'} WIB
              </div>
            </div>
          </SacredReveal>
        </div>
      </section>

      {/* RENUNGAN HARI INI + JADWAL SINGKAT */}
      <div className="max-w-6xl mx-auto md:px-6 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch">
        <section className="lg:col-span-12 flex">
          <div
            className="relative overflow-hidden w-full px-6 py-9 sm:px-8 sm:py-10 md:rounded-2xl flex flex-col justify-between shadow-lg text-[#FBF8F2]"
            style={{
              background: `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 68%)`,
              border: `1px solid ${masaStyle.border}`,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-[320px] h-[320px] rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: masaStyle.glow }}
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: masaStyle.glow }}
                    aria-hidden="true"
                  />
                  <span className="text-[12px] tracking-[0.2em] font-semibold text-[#F3E2B3]">
                    RENUNGAN HARI INI
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('renungan')}
                  aria-label="Buka pengaturan ukuran huruf dan mode baca renungan"
                  className="text-[13px] font-semibold rounded-md px-2.5 py-1 min-h-[36px] min-w-[40px] border border-[#FBF8F2]/35 text-[#FBF8F2] cursor-pointer transition-opacity hover:opacity-100 opacity-90"
                >
                  Aa
                </button>
              </div>
              <div className="text-[14px] mt-1.5 text-[#D9CFBB]">{todayDevotional.dateLabel}</div>

              <p className="font-display italic font-normal text-[26px] sm:text-[29px] leading-[1.25] mt-7 tracking-[-0.005em]">
                {todayDevotional.keyQuote}
              </p>

              {todayDevotional.readings[0] && (
                <div className="mt-4 text-[15px] font-semibold tracking-[0.03em]">
                  <span>{formatBibleRef(todayDevotional.readings[0])}</span>
                  <span aria-hidden="true"> · </span>
                  <a
                    href={getSabdaUrl(todayDevotional.readings[0])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 py-2"
                  >
                    <span>Baca di SABDA</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}

              <div className="h-px my-6 bg-[#FBF8F2]/20" />

              <h2 className="font-display text-[22px] font-medium leading-snug">
                {todayDevotional.title}
              </h2>
              <p className="text-[15px] mt-1.5 opacity-90 leading-relaxed">
                {todayDevotional.excerpt}
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigateTab('renungan')}
                className="min-h-[48px] px-5 inline-flex items-center gap-2.5 rounded-lg font-semibold text-[16px] transition-transform active:scale-[0.99] cursor-pointer"
                style={{ backgroundColor: masaStyle.glow, color: '#171512' }}
              >
                <span>Baca renungan</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* PEKAN INI CAROUSEL */}
      <section className="pt-11 max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between px-5 md:px-6">
          <h2 className="font-display text-[30px] font-medium tracking-[-0.01em] text-[#1C1A17]">
            Pekan ini
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('ibadah')}
            className="min-h-[44px] inline-flex items-center text-[15px] font-semibold underline underline-offset-4 cursor-pointer text-[#1C1A17]"
          >
            Semua jadwal
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto px-5 md:px-6 pt-4 pb-2 items-stretch no-scrollbar">
          {weeklyCards.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onNavigateTab('ibadah')}
              className="flex-none text-left rounded-lg p-4 min-h-[176px] flex flex-col justify-between border transition-transform active:scale-[0.98] cursor-pointer"
              style={{
                width: c.w,
                borderColor: c.isHighlighted ? masaStyle.border : '#DDD5C6',
                background: c.isHighlighted
                  ? `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 72%)`
                  : '#FBF8F2',
                color: c.isHighlighted ? '#FBF8F2' : '#1C1A17',
              }}
            >
              <div className="text-[12px] tracking-[0.16em] font-semibold">{c.dayLabel}</div>
              <div>
                <div className="font-display text-[25px] font-semibold leading-[1.1]">
                  {c.name}
                </div>
                <div className="text-[14px] mt-1 opacity-85">{c.fullName}</div>
              </div>
              <div className="text-[20px] font-semibold mt-3 tabular-nums">{c.time}</div>
            </button>
          ))}
        </div>
      </section>

      {/* WARTA & BERITA + PARA PELAYAN */}
      <div className="max-w-6xl mx-auto md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* WARTA & BERITA */}
        <section className="pt-12 px-5 md:px-0 lg:col-span-7">
          <h2 className="font-display text-[30px] font-medium tracking-[-0.01em] text-[#1C1A17]">
            Warta &amp; Berita
          </h2>

          {featuredPost && (
            <button
              type="button"
              onClick={() => onOpenPost(featuredPost)}
              className="block w-full text-left mt-4 group cursor-pointer"
            >
              <MediaArch
                asset={featuredMedia}
                heightClass="h-[230px] sm:h-[260px]"
                radiusStyle="110px 110px 8px 8px"
                fallbackLabel="FOTO KEGIATAN"
                fallbackImageSrc={getPostActivityImage(featuredPost)}
              />
              <div className="mt-4 text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
                {featuredPost.categoryTag} · {featuredPost.dayNum} {featuredPost.monthShort}
              </div>
              <h3 className="font-display text-[26px] sm:text-[28px] font-medium leading-[1.15] mt-1.5 tracking-[-0.01em] text-[#1C1A17] group-hover:underline underline-offset-4">
                {featuredPost.title}
              </h3>
            </button>
          )}

          <div className="mt-6 border-t border-[#CFC5B1]">
            {secondaryPosts.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => onOpenPost(n)}
                className="w-full text-left flex gap-4 py-4.5 border-b border-[#CFC5B1] items-start hover:bg-[#FBF8F2]/60 transition-colors cursor-pointer"
              >
                <div className="w-[52px] shrink-0 text-center">
                  <div className="font-display text-[44px] font-light leading-none tabular-nums text-[#1C1A17]">
                    {n.dayNum}
                  </div>
                  <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50] mt-1">
                    {n.monthShort}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                    {n.categoryTag}
                  </div>
                  <div className="font-display text-[20px] font-medium leading-[1.2] mt-1 text-[#1C1A17]">
                    {n.title}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('warta')}
            className="mt-4 min-h-[48px] inline-flex items-center font-semibold underline underline-offset-4 text-[#1C1A17] cursor-pointer"
          >
            Lihat semua berita dan artikel
          </button>
        </section>

        {/* PARA PELAYAN */}
        <section className="pt-4 lg:pt-12 lg:col-span-5">
          <div className="px-5 md:px-0">
            <h2 className="font-display text-[30px] font-medium tracking-[-0.01em] text-[#1C1A17]">
              Para Pelayan
            </h2>
            <p className="mt-1.5 text-[#615A50] text-[15px]">
              Presbiter dan pengurus Pelkat serta Komisi periode {settings.activePeriodLabel}.
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-2 gap-3.5 overflow-x-auto lg:overflow-visible px-5 md:px-0 pt-5 pb-2 no-scrollbar">
            {activeServants.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onNavigateTab('lainnya');
                  onNavigateLainnya('pelayan');
                }}
                className="flex-none w-[132px] lg:w-full text-left group cursor-pointer"
              >
                <div
                  className="w-[132px] lg:w-full h-[168px] flex items-center justify-center font-display text-[36px] font-light text-[#1C1A17] transition-transform group-hover:scale-[1.01]"
                  style={{
                    borderRadius: '66px 66px 6px 6px',
                    backgroundColor: p.tone,
                  }}
                >
                  {p.mono}
                </div>
                <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50] mt-2.5">
                  {p.roleLabel}
                </div>
                <div className="font-display text-[18px] font-medium leading-[1.2] text-[#1C1A17] truncate">
                  {p.name}
                </div>
              </button>
            ))}
          </div>

          <div className="px-5 md:px-0 mt-3">
            <button
              type="button"
              onClick={() => {
                onNavigateTab('lainnya');
                onNavigateLainnya('pelayan');
              }}
              className="min-h-[48px] inline-flex items-center font-semibold underline underline-offset-4 text-[#1C1A17] cursor-pointer"
            >
              Lihat seluruh Presbiter, Pelkat &amp; Komisi
            </button>
          </div>
        </section>
      </div>

      {/* KISAH KITA (FULL-BLEED ATMOSPHERIC BACKGROUND) */}
      <section className="relative mt-12 overflow-hidden bg-[#171512] text-[#F3EEE4] py-14 px-5 md:px-6">
        <img
          src={historyBgUrl}
          alt="Dinding batu jemaat Nehemia"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(23,21,18,0.92) 0%, rgba(23,21,18,0.75) 55%, rgba(23,21,18,0.88) 100%)',
          }}
        />
        <SacredInView className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-[12px] tracking-[0.2em] font-semibold text-[#D9CFBB]">
              KISAH KITA
            </span>
            <h2 className="mt-2.5 font-display text-[34px] sm:text-[36px] font-light leading-[1.1] tracking-[-0.01em] text-balance">
              Batu demi batu, sampai hari ini.
            </h2>
            <p className="mt-5 text-[17px] text-[#D9CFBB] max-w-xl">
              Dari satu persekutuan kecil sejak {settings.foundingYear}, menjadi {settings.familyCount} kepala keluarga yang saling membangun di {settings.city}. Telusuri perjalanannya dekade demi dekade.
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigateTab('lainnya');
                onNavigateLainnya('sejarah');
              }}
              className="mt-6 min-h-[48px] px-5 inline-flex items-center gap-2.5 rounded-lg bg-[#F3EEE4] text-[#1C1A17] font-semibold text-[16px] hover:bg-[#FBF8F2] transition-colors cursor-pointer"
            >
              <span>Baca sejarah</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>

          {/* Stone Wall Motif */}
          <div aria-hidden="true" className="lg:col-span-6 flex flex-col gap-1">
            <div className="flex gap-1 px-14">
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#4A443B]/85 backdrop-blur-xs" />
              <div className="flex-[2] h-[26px] rounded-[3px] border border-dashed border-[#8A8173]" />
            </div>
            <div className="flex gap-1">
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#6F685D]/85" />
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#4A443B]/85" />
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#6F685D]/85" />
            </div>
            <div className="flex gap-1 px-7">
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#8A8173]/85" />
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#6F685D]/85" />
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#4A443B]/85" />
            </div>
            <div className="flex gap-1">
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#8A8173]/85" />
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#A89F8F]/85" />
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#6F685D]/85" />
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#8A8173]/85" />
            </div>
            <div className="flex gap-1">
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#A89F8F]/85" />
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#C9BFAC]/90" />
              <div className="flex-[2] h-[26px] rounded-[3px] bg-[#A89F8F]/85" />
              <div className="flex-[3] h-[26px] rounded-[3px] bg-[#8A8173]/85" />
            </div>
          </div>
        </SacredInView>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-5 md:px-6 pt-9 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <div className="font-display italic text-[22px] text-[#1C1A17]">Nehemia 2:18</div>
          <div className="mt-3 text-[#615A50] text-[15px] leading-relaxed">
            {settings.churchName}
            <br />
            {settings.address}
            <br />
            Sekretariat: {settings.secretariatHours}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PWAInstallButton variant="compact" />
          <button
            type="button"
            onClick={onOpenAdmin}
            className="min-h-[44px] px-4 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[14px] font-semibold text-[#1C1A17] hover:border-[#1C1A17] transition-colors cursor-pointer"
          >
            Masuk Dasbor Admin
          </button>
        </div>
      </footer>

      {showTataModal && <TataIbadahModal onClose={() => setShowTataModal(false)} />}
      {showPetaModal && <PetunjukArahModal onClose={() => setShowPetaModal(false)} />}
    </div>
  );
};
