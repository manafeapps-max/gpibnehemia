import React, { useEffect, useMemo, useState } from 'react';
import { Check, Download, X } from 'lucide-react';
import { AtmosphericPageHeader, MediaArch } from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { PostItem, WartaEdition } from '../types/church';
import { getPostActivityImage, MASA_CONFIG } from '../utils/liturgy';

interface WartaPageProps {
  onBack: () => void;
  initialPost?: PostItem | null;
  onClearInitialPost?: () => void;
}

export const WartaPage: React.FC<WartaPageProps> = ({
  onBack,
  initialPost,
  onClearInitialPost,
}) => {
  const {
    activeMasa,
    posts,
    announcements,
    warta,
    media,
    submitInbox,
  } = useChurchData();

  const [tab, setTab] = useState<'semua' | 'berita' | 'artikel' | 'warta'>('semua');
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [readingPost, setReadingPost] = useState<PostItem | null>(initialPost || null);
  useEffect(() => {
    if (initialPost) {
      setReadingPost(initialPost);
    }
  }, [initialPost]);
  const [readingWarta, setReadingWarta] = useState<WartaEdition | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  useBodyScrollLock(Boolean(readingPost || readingWarta || showSubmitModal));
  const [submitForm, setSubmitForm] = useState({ name: '', contact: '', subject: '', message: '' });
  const [submitDone, setSubmitDone] = useState(false);

  const masaStyle = MASA_CONFIG[activeMasa];

  const publishedPosts = useMemo(
    () => posts.filter((p) => p.status === 'published'),
    [posts]
  );
  const publishedAnnouncements = useMemo(
    () => announcements.filter((a) => a.status === 'published'),
    [announcements]
  );
  const publishedWarta = useMemo(
    () => warta.filter((w) => w.status === 'published'),
    [warta]
  );

  const latestWarta = publishedWarta[0];
  const archiveWarta = publishedWarta.slice(1);

  const filteredPosts = useMemo(() => {
    if (tab === 'warta') return [];
    return publishedPosts.filter((p) => tab === 'semua' || p.category === tab);
  }, [publishedPosts, tab]);

  const featuredPost = filteredPosts[0];
  const restPosts = showAllPosts ? filteredPosts.slice(1) : filteredPosts.slice(1, 5);
  const hasMorePosts = filteredPosts.length > 5 && !showAllPosts;

  const tabs: { id: typeof tab; label: string }[] = [
    { id: 'semua', label: 'Semua' },
    { id: 'berita', label: 'Berita' },
    { id: 'artikel', label: 'Artikel' },
    { id: 'warta', label: 'Warta Jemaat' },
  ];

  const handleDownloadWartaText = (w: WartaEdition) => {
    const content = [
      `GPIB JEMAAT NEHEMIA — WARTA JEMAAT`,
      `${w.dateLong} · ${w.liturgicalSunday} · ${w.editionNumber}`,
      ``,
      `INFORMASI PELAYANAN`,
      w.pelayananInfo,
      ``,
      `POKOK WARTA PEKAN INI`,
      ...w.highlights.map((h, i) => `${i + 1}. ${h}`),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `warta-gpib-nehemia-${w.dateISO}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleClosePost = () => {
    setReadingPost(null);
    onClearInitialPost?.();
  };

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitForm.name.trim() || !submitForm.message.trim()) return;
    submitInbox({
      kind: 'tulisan',
      senderName: submitForm.name.trim(),
      contactInfo: submitForm.contact.trim() || 'Warga Jemaat',
      subject: submitForm.subject.trim() || 'Kiriman Tulisan / Kabar Jemaat',
      message: submitForm.message.trim(),
    });
    setSubmitDone(true);
    setSubmitForm({ name: '', contact: '', subject: '', message: '' });
  };

  return (
    <div className="pb-28 md:pb-16">
      <AtmosphericPageHeader
        imageSrc="/images/fellowship-warm.jpg"
        imageAlt="Warta dan kabar persekutuan jemaat"
        eyebrow="WARTA & KABAR JEMAAT"
        title="Warta & Berita"
        subtitle="Buletin mingguan, berita pelayanan, serta tulisan refleksi dari dan untuk warga jemaat."
        masaStyle={masaStyle}
        onBack={onBack}
      />

      <div className="max-w-6xl mx-auto px-5 md:px-6 pt-6 md:pt-8">
        {/* Heading */}
        <div>
          <h1 className="font-display text-[44px] sm:text-[48px] font-light leading-[1.02] tracking-[-0.02em] text-[#1C1A17]">
            Warta &amp; Berita
          </h1>
          <p className="mt-2.5 text-[#615A50]">
            Kabar dari jemaat, tulisan untuk dibaca, dan warta setiap pekan.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pt-6 pb-2 no-scrollbar">
          {tabs.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTab(t.id)}
                className="flex-none min-h-[48px] px-[18px] rounded-full border text-[15px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                style={
                  on
                    ? {
                        backgroundColor: masaStyle.aksen,
                        color: masaStyle.fg,
                        borderColor: masaStyle.aksen,
                      }
                    : {
                        backgroundColor: 'transparent',
                        color: '#1C1A17',
                        borderColor: '#1C1A17',
                      }
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 items-start">
          {/* LEFT / MAIN */}
          <div className="lg:col-span-8 space-y-8">
            {/* Warta Terbaru Card */}
            {(tab === 'semua' || tab === 'warta') && latestWarta && (
              <section
                className="relative overflow-hidden rounded-xl p-6 pb-5.5 text-[#FBF8F2] shadow-lg"
                style={{
                  background: `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 72%)`,
                  border: `1px solid ${masaStyle.border}`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: masaStyle.glow }}
                />
                <div className="relative z-10">
                  <div className="text-[12px] tracking-[0.2em] font-semibold text-[#F3E2B3]">
                    WARTA JEMAAT TERBARU
                  </div>
                  <div className="font-display text-[32px] sm:text-[34px] font-normal leading-[1.08] tracking-[-0.01em] mt-3.5">
                    {latestWarta.dateLong}
                  </div>
                  <div className="font-display italic text-[19px] mt-1 text-[#D9CFBB]">
                    {latestWarta.liturgicalSunday} · {latestWarta.editionNumber}
                  </div>
                  <div className="flex gap-2.5 mt-5.5">
                    <button
                      type="button"
                      onClick={() => setReadingWarta(latestWarta)}
                      className="flex-1 min-h-[48px] px-4 rounded-lg font-semibold text-[16px] flex items-center justify-center cursor-pointer"
                      style={{ backgroundColor: masaStyle.glow, color: '#171512' }}
                    >
                      Baca warta
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadWartaText(latestWarta)}
                      className="flex-1 min-h-[48px] px-4 rounded-lg border border-[#FBF8F2]/35 text-[#FBF8F2] font-semibold text-[16px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>Unduh</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Featured Post */}
            {featuredPost && tab !== 'warta' && (
              <section>
                <button
                  type="button"
                  onClick={() => setReadingPost(featuredPost)}
                  className="block w-full text-left group cursor-pointer"
                >
                  <MediaArch
                    asset={
                      featuredPost.imageId
                        ? media.find((m) => m.id === featuredPost.imageId)
                        : undefined
                    }
                    heightClass="h-[240px] sm:h-[290px]"
                    radiusStyle="115px 115px 8px 8px"
                    fallbackLabel="FOTO KEGIATAN"
                    fallbackImageSrc={getPostActivityImage(featuredPost)}
                  />
                  <div className="mt-4.5 text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
                    {featuredPost.categoryTag} · {featuredPost.dayNum} {featuredPost.monthShort}
                  </div>
                  <h2 className="font-display text-[28px] sm:text-[30px] font-medium leading-[1.12] mt-1.5 tracking-[-0.01em] text-[#1C1A17] group-hover:underline underline-offset-4">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-3 text-[#3B362F] leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="mt-3 font-semibold underline underline-offset-4 text-[#1C1A17]">
                    Baca selengkapnya
                  </div>
                </button>
              </section>
            )}

            {/* Daftar Tulisan */}
            {tab !== 'warta' && restPosts.length > 0 && (
              <section>
                <div className="border-t border-[#CFC5B1]">
                  {restPosts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setReadingPost(p)}
                      className="w-full text-left flex gap-4 items-start py-5 border-b border-[#CFC5B1] hover:bg-[#FBF8F2]/60 transition-colors cursor-pointer"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                          {p.categoryTag} · {p.dayNum} {p.monthShort}
                        </div>
                        <div className="font-display text-[21px] font-medium leading-[1.2] mt-1.5 text-[#1C1A17]">
                          {p.title}
                        </div>
                        <div className="text-[14px] text-[#615A50] mt-2">
                          {p.readMinutes} menit baca
                        </div>
                      </div>
                      <div
                        className="w-[84px] h-[104px] shrink-0 overflow-hidden"
                        style={{
                          borderRadius: '42px 42px 6px 6px',
                          backgroundColor: p.tone,
                        }}
                      >
                        <img
                          src={
                            (p.imageId && media.find((m) => m.id === p.imageId && !m.isPlaceholder)?.dataUrl) ||
                            getPostActivityImage(p)
                          }
                          alt={p.title}
                          className="w-full h-full object-cover sepia-[0.12] contrast-[1.03]"
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {hasMorePosts && (
                  <button
                    type="button"
                    onClick={() => setShowAllPosts(true)}
                    className="mt-5.5 w-full min-h-[52px] rounded-lg border border-[#1C1A17] bg-transparent text-[#1C1A17] font-semibold text-[16px] hover:bg-[#1C1A17] hover:text-[#F3EEE4] transition-colors cursor-pointer"
                  >
                    Muat tulisan sebelumnya
                  </button>
                )}
              </section>
            )}

            {/* Arsip Warta */}
            {tab === 'warta' && (
              <section>
                <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                  ARSIP WARTA
                </div>
                <h2 className="mt-2 font-display text-[30px] font-medium tracking-[-0.01em] text-[#1C1A17]">
                  Pekan-pekan sebelumnya
                </h2>
                <div className="mt-4.5 border-t border-[#CFC5B1]">
                  {archiveWarta.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setReadingWarta(w)}
                      className="w-full text-left flex items-center gap-4 min-h-[76px] py-2.5 border-b border-[#CFC5B1] hover:bg-[#FBF8F2]/60 cursor-pointer"
                    >
                      <div className="w-[52px] shrink-0 text-center">
                        <div className="font-display text-[40px] font-light leading-none tabular-nums">
                          {w.dayNum}
                        </div>
                        <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                          {w.monthShort}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-[20px] font-medium leading-tight">
                          Warta Jemaat
                        </div>
                        <div className="text-[14px] text-[#615A50]">
                          {w.dateLong} · {w.editionNumber}
                        </div>
                      </div>
                      <Download className="w-5 h-5 shrink-0 text-[#615A50]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT SIDEBAR (Pengumuman + Kirim Tulisan) */}
          <aside className="lg:col-span-4 space-y-8">
            {tab === 'semua' && publishedAnnouncements.length > 0 && (
              <section>
                <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                  PENGUMUMAN
                </div>
                <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pt-3.5 pb-1 no-scrollbar">
                  {publishedAnnouncements.map((a) => (
                    <div
                      key={a.id}
                      className="flex-none w-[240px] lg:w-full bg-[#FBF8F2] border border-[#DDD5C6] rounded-lg p-4 min-h-[128px] flex flex-col justify-between"
                    >
                      <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                        {a.whenLabel}
                      </div>
                      <div className="font-display text-[20px] font-medium leading-[1.2] mt-2.5 text-[#1C1A17]">
                        {a.text}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Kirim Tulisan */}
            <section className="p-5 border border-[#1C1A17] rounded-[10px] bg-[#FBF8F2]/50">
              <div className="font-display text-[22px] font-medium leading-[1.2] text-[#1C1A17]">
                Punya kabar atau tulisan untuk jemaat?
              </div>
              <p className="mt-2 text-[15px] text-[#615A50]">
                Kirim ke sekretariat. Tulisan akan ditinjau lebih dulu sebelum terbit.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitDone(false);
                  setShowSubmitModal(true);
                }}
                className="mt-3.5 min-h-[48px] inline-flex items-center font-semibold underline underline-offset-4 text-[#1C1A17] cursor-pointer"
              >
                Kirim tulisan
              </button>
            </section>
          </aside>
        </div>
      </div>

      {/* Article / Post Reader Modal */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClosePost();
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] text-[#1C1A17] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DDD5C6] flex items-center justify-between">
              <div className="text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
                {readingPost.categoryTag} · {readingPost.dayNum} {readingPost.monthShort} ·{' '}
                {readingPost.readMinutes} MENIT BACA
              </div>
              <button
                type="button"
                onClick={handleClosePost}
                aria-label="Tutup bacaan"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto overscroll-contain space-y-4">
              <h2 className="font-display text-[30px] sm:text-[34px] font-medium leading-[1.12]">
                {readingPost.title}
              </h2>
              <div className="text-[14px] text-[#615A50]">Ditulis oleh {readingPost.author}</div>
              <div className="pt-2 space-y-4 font-display text-[19px] leading-[1.6] text-[#1C1A17]">
                {readingPost.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Warta Reader Modal */}
      {readingWarta && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReadingWarta(null);
          }}
        >
          <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] text-[#1C1A17] shadow-2xl overflow-hidden">
            <div
              className="px-6 py-5 flex items-start justify-between"
              style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
            >
              <div>
                <div className="text-[12px] tracking-[0.18em] font-semibold opacity-90">
                  WARTA JEMAAT · {readingWarta.editionNumber}
                </div>
                <h2 className="font-display text-[26px] font-medium mt-1">
                  {readingWarta.dateLong}
                </h2>
                <div className="font-display italic text-[17px] opacity-90">
                  {readingWarta.liturgicalSunday}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReadingWarta(null)}
                aria-label="Tutup warta"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="p-4 rounded-lg bg-[#F3EEE4] border border-[#DDD5C6] text-[15px]">
                {readingWarta.pelayananInfo}
              </div>
              <div>
                <div className="text-[12px] tracking-[0.18em] font-semibold text-[#615A50]">
                  POKOK WARTA PEKAN INI
                </div>
                <ul className="mt-3 space-y-3">
                  {readingWarta.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="font-display text-[22px] font-light text-[#615A50] tabular-nums leading-none pt-0.5">
                        {i + 1}.
                      </span>
                      <span className="text-[16px] leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-4 border-t border-[#DDD5C6] bg-[#F3EEE4] flex gap-3">
              <button
                type="button"
                onClick={() => handleDownloadWartaText(readingWarta)}
                className="flex-1 min-h-[48px] rounded-lg border border-[#1C1A17] font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Edisi</span>
              </button>
              <button
                type="button"
                onClick={() => setReadingWarta(null)}
                className="flex-1 min-h-[48px] rounded-lg font-semibold text-[15px] cursor-pointer"
                style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Story Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSubmitModal(false);
          }}
        >
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] p-6 text-[#1C1A17] shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[24px] font-medium">Kirim Tulisan ke Sekretariat</h3>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                aria-label="Tutup formulir"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitDone ? (
              <div className="mt-5 space-y-4">
                <div className="p-4 rounded-xl bg-[#D6E6DB] text-[#1F4733] flex items-start gap-3">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="text-[15px]">
                    Terima kasih. Tulisan Anda telah masuk ke kotak masuk Sekretariat untuk ditinjau.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="w-full min-h-[48px] rounded-lg font-semibold"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitStory} className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Nama pengirim
                  </label>
                  <input
                    required
                    type="text"
                    value={submitForm.name}
                    onChange={(e) => setSubmitForm({ ...submitForm, name: e.target.value })}
                    placeholder="Nama Anda atau unit Pelkat"
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Kontak (WhatsApp / Email)
                  </label>
                  <input
                    type="text"
                    value={submitForm.contact}
                    onChange={(e) => setSubmitForm({ ...submitForm, contact: e.target.value })}
                    placeholder="Untuk konfirmasi sekretariat"
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Judul kabar / tulisan
                  </label>
                  <input
                    required
                    type="text"
                    value={submitForm.subject}
                    onChange={(e) => setSubmitForm({ ...submitForm, subject: e.target.value })}
                    placeholder="Judul singkat"
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Isi ringkas
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={submitForm.message}
                    onChange={(e) => setSubmitForm({ ...submitForm, message: e.target.value })}
                    placeholder="Tuliskan kabar kegiatan atau artikel Anda..."
                    className="w-full p-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Kirim untuk ditinjau
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
