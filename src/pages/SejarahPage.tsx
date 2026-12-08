import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { MediaArch } from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { MASA_CONFIG } from '../utils/liturgy';

interface SejarahPageProps {
  onBack: () => void;
  onOpenPresbiter: () => void;
}

export const SejarahPage: React.FC<SejarahPageProps> = ({ onBack, onOpenPresbiter }) => {
  const { activeMasa, eras, people, media, settings, submitInbox } = useChurchData();
  const [showStoryModal, setShowStoryModal] = useState(false);
  useBodyScrollLock(showStoryModal);
  const [storyForm, setStoryForm] = useState({ name: '', contact: '', message: '' });
  const [storySent, setStorySent] = useState(false);

  const masaStyle = MASA_CONFIG[activeMasa];
  const historicalPastors = useMemo(
    () => people.filter((p) => p.isHistorical),
    [people]
  );

  const eraStyles = [
    { bg: '#1C1A17', fg: '#F3EEE4', photoTone: '#4A443B' },
    { bg: `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 72%)`, fg: '#FBF8F2', photoTone: 'rgba(255,255,255,0.16)' },
    { bg: masaStyle.glow, fg: '#1C1A17', photoTone: 'rgba(28,26,23,0.16)' },
    { bg: '#F3EEE4', fg: '#1C1A17', photoTone: '#DCD1BC' },
  ];

  const stoneWidths = ['18px', '26px', '20px', '28px'];

  const handleSubmitHistory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyForm.name.trim() || !storyForm.message.trim()) return;
    submitInbox({
      kind: 'sejarah',
      senderName: storyForm.name.trim(),
      contactInfo: storyForm.contact.trim() || 'Warga Jemaat',
      subject: 'Kiriman Arsip Foto / Cerita Sejarah',
      message: storyForm.message.trim(),
    });
    setStorySent(true);
    setStoryForm({ name: '', contact: '', message: '' });
  };

  return (
    <div className="pb-28 md:pb-16">
      {/* HERO MALAM */}
      <section className="relative bg-[#171512] text-[#F3EEE4] px-6 pb-14 overflow-hidden">
        <img
          src="/images/history-stone.jpg"
          alt="Dinding batu jemaat Nehemia"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(23,21,18,0.92) 0%, rgba(23,21,18,0.68) 55%, rgba(23,21,18,0.92) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: masaStyle.glow }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[48px] mt-3 text-[15px] font-medium text-[#D9CFBB] hover:text-[#FBF8F2] cursor-pointer"
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Beranda</span>
          </button>

          <div className="mt-12 text-[12px] tracking-[0.2em] font-semibold text-[#D9CFBB]">
            KISAH KITA
          </div>
          <h1 className="mt-3 font-display text-[44px] sm:text-[56px] font-light leading-[1.02] tracking-[-0.02em] text-balance max-w-2xl">
            Dari malam, batu demi batu, hingga fajar.
          </h1>
          <p className="mt-6 text-[17px] text-[#D9CFBB] max-w-xl">
            Sejarah {settings.churchName}, ditulis oleh mereka yang membangunnya bersama sejak tahun {settings.foundingYear}.
          </p>
          <div className="mt-10 flex items-center gap-2.5 text-[14px] font-semibold text-[#D9CFBB]">
            <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Geser untuk menyusuri</span>
          </div>
        </div>
      </section>

      {/* MENGAPA NEHEMIA */}
      <section className="bg-[#1C1A17] text-[#F3EEE4] px-6 pb-16">
        <div className="max-w-4xl mx-auto border-t border-[#4A443B] pt-10">
          <div className="text-[12px] tracking-[0.2em] font-semibold text-[#D9CFBB]">
            MENGAPA NEHEMIA
          </div>
          <p className="mt-3.5 font-display italic text-[28px] leading-[1.25] max-w-2xl">
            Nama yang berarti membangun bersama.
          </p>
          <p className="mt-5 text-[#D9CFBB] max-w-2xl leading-relaxed">
            Nehemia memimpin umat membangun kembali tembok Yerusalem. Pekerjaan itu selesai karena setiap keluarga mengambil bagian tepat di depan rumahnya sendiri.
          </p>
          <div className="mt-3.5 text-[14px] font-semibold tracking-[0.06em] text-[#D9CFBB]">
            Nehemia 2:18; 3
          </div>
        </div>
      </section>

      {/* ERA-ERA */}
      <div className="max-w-6xl mx-auto md:px-6 md:pt-10 grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-6">
        {eras.map((era, idx) => {
          const style = eraStyles[idx % eraStyles.length];
          const asset = era.imageId
            ? media.find((m) => m.id === era.imageId)
            : undefined;
          return (
            <section
              key={era.id}
              className="px-6 py-13 md:rounded-xl flex flex-col justify-between border border-transparent"
              style={{
                background: style.bg,
                color: style.fg,
                borderColor: style.bg === '#F3EEE4' ? '#DDD5C6' : 'transparent',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[12px] tracking-[0.2em] font-semibold">
                    {era.label}
                  </span>
                  <div aria-hidden="true" className="flex gap-1 items-end">
                    {stoneWidths.map((w, sIdx) => (
                      <div
                        key={sIdx}
                        className="h-3.5 rounded-[2px] border"
                        style={{
                          width: w,
                          borderColor: style.fg,
                          backgroundColor: sIdx < era.stoneCount ? style.fg : 'transparent',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="font-display text-[76px] sm:text-[84px] font-light leading-none tracking-[-0.03em] mt-5.5 tabular-nums">
                  {era.year}
                </div>
                <h2 className="mt-3 font-display text-[32px] font-medium leading-[1.1] tracking-[-0.01em]">
                  {era.title}
                </h2>
                <p className="mt-3.5 opacity-90 leading-relaxed">{era.text}</p>
              </div>

              <div className="mt-6.5">
                <MediaArch
                  asset={asset}
                  heightClass="h-[200px]"
                  radiusStyle="100px 100px 8px 8px"
                  fallbackLabel="ARSIP FOTO"
                  bgTone={style.photoTone}
                />
              </div>
            </section>
          );
        })}
      </div>

      {/* PENDETA DARI MASA KE MASA */}
      <section className="max-w-4xl mx-auto px-6 pt-13">
        <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
          PARA GEMBALA
        </div>
        <h2 className="mt-2 font-display text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-[#1C1A17]">
          Pendeta dari masa ke masa
        </h2>
        <div className="mt-5.5 border-t border-[#CFC5B1]">
          {historicalPastors.map((p) => (
            <div
              key={p.id}
              className="flex items-baseline justify-between gap-3 py-4 border-b border-[#CFC5B1]"
            >
              <span className="font-display text-[20px] font-medium text-[#1C1A17]">
                {p.name}
              </span>
              <span className="text-[15px] text-[#615A50] whitespace-nowrap tabular-nums">
                {p.periode}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3.5 text-[14px] text-[#615A50]">
          Daftar ini dikelola di Admin lewat data jabatan dan periode, sehingga pergantian pelayan tidak menghapus riwayat.
        </p>

        {/* CTAs */}
        <div className="pt-9 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onOpenPresbiter}
            className="flex-1 min-h-[56px] px-5 flex items-center justify-between rounded-lg font-semibold text-[16px] cursor-pointer"
            style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
          >
            <span>Presbiter periode ini</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStorySent(false);
              setShowStoryModal(true);
            }}
            className="flex-1 min-h-[56px] px-5 flex items-center justify-between rounded-lg border border-[#1C1A17] font-semibold text-[16px] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F3EEE4] transition-colors cursor-pointer"
          >
            <span>Punya foto atau cerita lama?</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </section>

      {showStoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 sm:p-4 overscroll-contain"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowStoryModal(false);
          }}
        >
          <div className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] p-6 text-[#1C1A17] shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[24px] font-medium">Bagikan Arsip Sejarah</h3>
              <button
                type="button"
                onClick={() => setShowStoryModal(false)}
                aria-label="Tutup formulir"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {storySent ? (
              <div className="mt-5 space-y-4">
                <div className="p-4 rounded-xl bg-[#D6E6DB] text-[#1F4733] flex items-start gap-3">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="text-[15px]">
                    Terima kasih atas kiriman cerita sejarah Anda. Sekretariat akan menghubungi Anda bila diperlukan verifikasi arsip.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStoryModal(false)}
                  className="w-full min-h-[48px] rounded-lg font-semibold"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitHistory} className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Nama lengkap / keluarga
                  </label>
                  <input
                    required
                    type="text"
                    value={storyForm.name}
                    onChange={(e) => setStoryForm({ ...storyForm, name: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Nomor kontak
                  </label>
                  <input
                    type="text"
                    value={storyForm.contact}
                    onChange={(e) => setStoryForm({ ...storyForm, contact: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#615A50] mb-1">
                    Cerita atau keterangan foto lama
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={storyForm.message}
                    onChange={(e) => setStoryForm({ ...storyForm, message: e.target.value })}
                    placeholder="Tahun, peristiwa, dan tokoh dalam kenangan atau foto..."
                    className="w-full p-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Kirim ke Sekretariat
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
