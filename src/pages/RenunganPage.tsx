import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronRight, Download, Share2 } from 'lucide-react';
import { AtmosphericPageHeader } from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { formatBibleRef, getSabdaUrl, getTodayISO, MASA_CONFIG } from '../utils/liturgy';

interface RenunganPageProps {
  onBack: () => void;
}

const READER_THEMES = {
  terang: {
    bg: '#F3EEE4',
    fg: '#1C1A17',
    sub: '#615A50',
    line: '#CFC5B1',
    panel: '#FBF8F2',
    label: 'Terang',
  },
  sepia: {
    bg: '#EADFC8',
    fg: '#3B2F20',
    sub: '#5E4F3B',
    line: '#CDBE9F',
    panel: '#F2E9D5',
    label: 'Sepia',
  },
  malam: {
    bg: '#14130F',
    fg: '#E9E2D3',
    sub: '#B5AC9A',
    line: '#3A352C',
    panel: '#1E1C17',
    label: 'Malam',
  },
} as const;

const SIZE_OPTIONS = {
  s: { px: '17px', lead: '1.55', btnFs: '15px' },
  m: { px: '19px', lead: '1.6', btnFs: '19px' },
  l: { px: '22px', lead: '1.6', btnFs: '24px' },
} as const;

export const RenunganPage: React.FC<RenunganPageProps> = ({ onBack }) => {
  const {
    activeMasa,
    devotionals,
    readerPrefs,
    setReaderPrefs,
    savedOfflineIds,
    saveDevotionalOffline,
  } = useChurchData();

  const publishedList = useMemo(
    () => devotionals.filter((d) => d.status === 'published'),
    [devotionals]
  );

  const [selectedId, setSelectedId] = useState<string>(() => {
    const todayMatch = publishedList.find((d) => d.dateISO === getTodayISO());
    return todayMatch?.id || publishedList[0]?.id || '';
  });
  const [panelOpen, setPanelOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const currentIndex = Math.max(
    0,
    publishedList.findIndex((d) => d.id === selectedId)
  );
  const current = publishedList[currentIndex] || publishedList[0];
  const prevDev = currentIndex > 0 ? publishedList[currentIndex - 1] : null;
  const nextDev =
    currentIndex < publishedList.length - 1 ? publishedList[currentIndex + 1] : null;

  const masaStyle = MASA_CONFIG[activeMasa];
  const theme = READER_THEMES[readerPrefs.theme] || READER_THEMES.terang;
  const sizeSpec = SIZE_OPTIONS[readerPrefs.size] || SIZE_OPTIONS.m;
  const accentText =
    readerPrefs.theme === 'malam'
      ? '#E2A86B'
      : readerPrefs.theme === 'sepia'
      ? '#7A4E1D'
      : masaStyle.safeText;

  const isSavedOffline = current ? savedOfflineIds.includes(current.id) : false;

  const handleSaveOffline = () => {
    if (!current) return;
    saveDevotionalOffline(current);
    setFeedbackMsg('Renungan tersimpan di perangkat untuk dibaca tanpa sinyal.');
  };

  const handleShare = async () => {
    if (!current) return;
    const shareText = `${current.title}\n"${current.keyQuote}"\n— ${current.author} (GPIB Jemaat Nehemia)`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: current.title,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // user cancelled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setFeedbackMsg('Ringkasan renungan disalin ke papan klip.');
    } catch {
      setFeedbackMsg('Siap dibagikan.');
    }
  };

  if (!current) {
    return (
      <div className="p-8 text-center">
        <p>Belum ada renungan yang diterbitkan.</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pb-28 md:pb-16 transition-colors duration-200"
      style={{ backgroundColor: theme.bg, color: theme.fg }}
    >
      {/* Mobile top bar with Aa button */}
      <AtmosphericPageHeader
        imageSrc="/images/renungan-morning.jpg"
        imageAlt="Meja doa dengan Alkitab dan lilin pagi hari"
        eyebrow={`RENUNGAN HARIAN · ${masaStyle.upper}`}
        title="Saat Teduh & Firman"
        subtitle="Bacaan harian jemaat dengan mode baca nyaman (Terang, Sepia, Malam) dan penyimpanan offline."
        masaStyle={masaStyle}
        onBack={onBack}
        mobileRightSlot={
          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-label="Pengaturan bacaan"
            aria-expanded={panelOpen}
            className="min-w-[44px] min-h-[44px] rounded-full border border-[#FBF8F2]/25 bg-[#171512]/55 backdrop-blur-md font-display text-[18px] font-medium px-3 text-[#FBF8F2] cursor-pointer"
          >
            Aa
          </button>
        }
      />

      <div className="max-w-3xl mx-auto px-4 md:px-6 pt-5 md:pt-7">
        {/* Desktop Aa bar */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <span className="text-[12px] tracking-[0.2em] font-semibold" style={{ color: theme.sub }}>
            MODE BACA RENUNGAN
          </span>
          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-expanded={panelOpen}
            className="min-h-[44px] px-4 rounded-full border font-display text-[17px] font-medium inline-flex items-center gap-2 cursor-pointer"
            style={{
              borderColor: theme.line,
              backgroundColor: theme.panel,
              color: theme.fg,
            }}
          >
            <span>Aa</span>
            <span className="font-sans text-[13px] font-semibold">Ukuran &amp; Tema</span>
          </button>
        </div>

        {/* Aa Settings Panel */}
        {panelOpen && (
          <section
            className="mb-4 p-4.5 rounded-[10px] border"
            style={{ borderColor: theme.line, backgroundColor: theme.panel }}
          >
            <div className="text-[12px] tracking-[0.18em] font-semibold" style={{ color: theme.sub }}>
              UKURAN HURUF
            </div>
            <div className="flex gap-2 mt-2.5">
              {(['s', 'm', 'l'] as const).map((k) => {
                const on = readerPrefs.size === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setReaderPrefs({ ...readerPrefs, size: k })}
                    className="flex-1 min-h-[48px] rounded-lg border font-display font-medium cursor-pointer"
                    style={{
                      fontSize: SIZE_OPTIONS[k].btnFs,
                      backgroundColor: on ? theme.fg : 'transparent',
                      color: on ? theme.bg : theme.fg,
                      borderColor: on ? theme.fg : theme.line,
                    }}
                  >
                    A
                  </button>
                );
              })}
            </div>

            <div
              className="text-[12px] tracking-[0.18em] font-semibold mt-4.5"
              style={{ color: theme.sub }}
            >
              TEMA
            </div>
            <div className="flex gap-2 mt-2.5">
              {(['terang', 'sepia', 'malam'] as const).map((k) => {
                const on = readerPrefs.theme === k;
                const sw = READER_THEMES[k];
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setReaderPrefs({ ...readerPrefs, theme: k })}
                    className="flex-1 min-h-[48px] rounded-lg border-2 text-[15px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: on ? masaStyle.safeText : '#9A917F',
                    }}
                  >
                    {sw.label}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Day Strip */}
        <section className="pt-2">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {publishedList.slice(0, 7).map((d) => {
              const on = d.id === current.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(d.id);
                    setFeedbackMsg(null);
                  }}
                  className="flex-1 min-w-[46px] min-h-[60px] rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-colors"
                  style={
                    on
                      ? {
                          backgroundColor: masaStyle.aksen,
                          color: masaStyle.fg,
                          borderColor: masaStyle.aksen,
                        }
                      : {
                          backgroundColor: 'transparent',
                          color: theme.fg,
                          borderColor: theme.line,
                        }
                  }
                >
                  <span className="text-[12px] tracking-[0.08em] font-semibold">
                    {d.dayShort}
                  </span>
                  <span className="font-display text-[22px] font-medium leading-[1.1] tabular-nums">
                    {d.dayNum}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Masthead */}
        <section
          className="relative overflow-hidden mt-5 px-6 py-10 md:rounded-2xl text-[#FBF8F2] shadow-lg"
          style={{
            background: `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 72%)`,
            border: `1px solid ${masaStyle.border}`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: masaStyle.glow }}
          />
          <div className="relative z-10">
            <div className="text-[12px] tracking-[0.2em] font-semibold text-[#F3E2B3]">
              {current.dateLabel.toUpperCase()} · {masaStyle.upper}
            </div>
            <h2 className="mt-5 font-display text-[36px] sm:text-[42px] font-normal leading-[1.05] tracking-[-0.02em] text-balance">
              {current.title}
            </h2>
            {current.readings[0] && (
              <div className="mt-5 text-[16px] font-semibold text-[#F3E2B3]">
                {formatBibleRef(current.readings[0])}
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-4 text-[14px] text-[#D9CFBB]">
              <span>Penulis: {current.author}</span>
              <span>{current.readMinutes} menit baca</span>
            </div>
          </div>
        </section>

        {/* Kalimat Kunci */}
        <section className="pt-11 px-2 text-center">
          <div
            aria-hidden="true"
            className="font-display text-[88px] leading-[0.6] h-11"
            style={{ color: accentText }}
          >
            “
          </div>
          <p className="mt-2 font-display italic text-[26px] sm:text-[28px] leading-[1.28]">
            {current.keyQuote}
          </p>
          <div
            className="mt-3.5 text-[13px] tracking-[0.16em] font-semibold"
            style={{ color: theme.sub }}
          >
            KALIMAT KUNCI · {current.author.toUpperCase()}
          </div>
        </section>

        {/* Body */}
        <article
          className="pt-10 px-2 font-display font-normal"
          style={{ fontSize: sizeSpec.px, lineHeight: sizeSpec.lead }}
        >
          {current.paragraphs.map((p, idx) => (
            <React.Fragment key={idx}>
              <p className={idx === 0 ? 'renungan-dropcap mb-[1.1em]' : 'mb-[1.1em]'}>
                {p}
              </p>
              {idx === 1 && current.highlightedMidQuote && (
                <p className="my-[1.4em] text-[1.24em] leading-[1.3] italic text-center px-2">
                  {current.highlightedMidQuote}
                </p>
              )}
            </React.Fragment>
          ))}
        </article>

        {/* Bacaan Hari Ini (Referensi SABDA) */}
        <section className="pt-9 px-2">
          <div
            className="text-[12px] tracking-[0.2em] font-semibold"
            style={{ color: theme.sub }}
          >
            BACAAN HARI INI
          </div>
          <div className="mt-3.5 border-t" style={{ borderColor: theme.line }}>
            {current.readings.map((r, i) => (
              <a
                key={`${r.book}-${i}`}
                href={getSabdaUrl(r)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 min-h-[68px] py-2.5 border-b hover:opacity-80 transition-opacity"
                style={{ borderColor: theme.line }}
              >
                <div>
                  <div className="text-[13px]" style={{ color: theme.sub }}>
                    {r.label}
                  </div>
                  <div className="font-display text-[20px] font-medium">
                    {formatBibleRef(r)}
                  </div>
                  <div className="text-[13px] underline underline-offset-4" style={{ color: theme.sub }}>
                    Buka di SABDA ↗
                  </div>
                </div>
                <ChevronRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {/* Untuk Direnungkan */}
        <section className="pt-11 px-2">
          <h2 className="font-display text-[28px] font-medium tracking-[-0.01em]">
            Untuk direnungkan
          </h2>
          <ol className="mt-4.5 space-y-4.5">
            {current.questions.map((q, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-display text-[36px] font-light leading-none w-7 shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{q}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Doa Penutup */}
        <section
          className="mt-11 px-6 py-8 border text-center"
          style={{
            borderColor: theme.line,
            backgroundColor: theme.panel,
            borderRadius: '120px 120px 10px 10px',
          }}
        >
          <div
            className="text-[12px] tracking-[0.2em] font-semibold"
            style={{ color: theme.sub }}
          >
            DOA PENUTUP
          </div>
          <p className="mt-3 font-display italic text-[21px] leading-[1.35]">
            {current.closingPrayer}
          </p>
        </section>

        {/* Actions */}
        <section className="pt-7 px-2 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleSaveOffline}
            className="min-h-[52px] px-5 rounded-lg font-semibold text-[16px] flex items-center justify-center gap-2.5 cursor-pointer"
            style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
          >
            {isSavedOffline ? (
              <>
                <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Tersimpan untuk dibaca offline</span>
              </>
            ) : (
              <>
                <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Simpan untuk dibaca offline</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[52px] px-5 rounded-lg border font-semibold text-[16px] flex items-center justify-center gap-2.5 cursor-pointer"
            style={{ borderColor: theme.fg, color: theme.fg }}
          >
            <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Bagikan renungan</span>
          </button>
          {feedbackMsg && (
            <div
              role="status"
              className="p-3 rounded-lg text-[14px] font-medium text-center"
              style={{ backgroundColor: theme.panel, border: `1px solid ${theme.line}` }}
            >
              {feedbackMsg}
            </div>
          )}
        </section>

        {/* Kemarin / Besok */}
        <section className="pt-8 px-2 grid grid-cols-2 gap-3">
          {prevDev ? (
            <button
              type="button"
              onClick={() => {
                setSelectedId(prevDev.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[64px] border-t pt-3.5 text-left cursor-pointer"
              style={{ borderColor: theme.line }}
            >
              <div className="text-[13px]" style={{ color: theme.sub }}>
                ← Kemarin
              </div>
              <div className="font-display text-[18px] font-medium leading-snug mt-0.5">
                {prevDev.title}
              </div>
            </button>
          ) : (
            <div className="border-t pt-3.5 opacity-40" style={{ borderColor: theme.line }}>
              <div className="text-[13px]">Awal pekan</div>
            </div>
          )}

          {nextDev ? (
            <button
              type="button"
              onClick={() => {
                setSelectedId(nextDev.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[64px] border-t pt-3.5 text-right cursor-pointer"
              style={{ borderColor: theme.line }}
            >
              <div className="text-[13px]" style={{ color: theme.sub }}>
                Besok →
              </div>
              <div className="font-display text-[18px] font-medium leading-snug mt-0.5">
                {nextDev.title}
              </div>
            </button>
          ) : (
            <div
              className="border-t pt-3.5 text-right opacity-40"
              style={{ borderColor: theme.line }}
            >
              <div className="text-[13px]">Edisi terbaru</div>
            </div>
          )}
        </section>

        <p className="mt-7 px-2 text-[13px]" style={{ color: theme.sub }}>
          Renungan ditulis oleh pendeta dan presbiter jemaat. Teks Alkitab dibuka lewat tautan ke SABDA; aplikasi ini hanya menyimpan referensi ayat.
        </p>

        <div className="hidden md:flex justify-end pt-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 cursor-pointer"
          >
            <span>Kembali ke Beranda</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
