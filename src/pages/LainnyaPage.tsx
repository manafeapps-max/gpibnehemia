import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  HeartHandshake,
  History,
  MapPin,
  Phone,
  Shield,
  Users,
} from 'lucide-react';
import {
  AtmosphericPageHeader,
  InstallBannerCard,
  PetunjukArahModal,
} from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { LainnyaView, MasaLiturgi } from '../types/church';
import { MASA_CONFIG } from '../utils/liturgy';
import { PresbiterPage } from './PresbiterPage';
import { SejarahPage } from './SejarahPage';

interface LainnyaPageProps {
  subView: LainnyaView;
  onChangeSubView: (v: LainnyaView) => void;
  onBackHome: () => void;
  onOpenAdmin: () => void;
}

export const LainnyaPage: React.FC<LainnyaPageProps> = ({
  subView,
  onChangeSubView,
  onBackHome,
  onOpenAdmin,
}) => {
  const { activeMasa, setActiveMasa, settings, submitInbox } = useChurchData();
  const [showPeta, setShowPeta] = useState(false);
  const [prayerForm, setPrayerForm] = useState({
    kind: 'doa' as 'doa' | 'pelayanan',
    name: '',
    contact: '',
    subject: '',
    message: '',
  });
  const [prayerSent, setPrayerSent] = useState(false);

  const masaStyle = MASA_CONFIG[activeMasa];

  if (subView === 'pelayan') {
    return (
      <PresbiterPage
        onBack={() => onChangeSubView('menu')}
        onOpenSejarah={() => onChangeSubView('sejarah')}
        onOpenSekretariat={() => onChangeSubView('sekretariat')}
      />
    );
  }

  if (subView === 'sejarah') {
    return (
      <SejarahPage
        onBack={() => onChangeSubView('menu')}
        onOpenPresbiter={() => onChangeSubView('pelayan')}
      />
    );
  }

  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerForm.name.trim() || !prayerForm.message.trim()) return;
    submitInbox({
      kind: prayerForm.kind,
      senderName: prayerForm.name.trim(),
      contactInfo: prayerForm.contact.trim() || 'Warga Jemaat',
      subject:
        prayerForm.subject.trim() ||
        (prayerForm.kind === 'doa' ? 'Permohonan Doa' : 'Permohonan Pelayanan'),
      message: prayerForm.message.trim(),
    });
    setPrayerSent(true);
    setPrayerForm({ kind: 'doa', name: '', contact: '', subject: '', message: '' });
  };

  const allSeasons: MasaLiturgi[] = ['adven', 'natal', 'prapaska', 'pentakosta', 'biasa'];

  return (
    <div className="pb-28 md:pb-16">
      {subView === 'menu' && (
        <AtmosphericPageHeader
          imageSrc="/images/pelayan-fellowship.jpg"
          imageAlt="Beranda dan pintu persekutuan GPIB Jemaat Nehemia"
          eyebrow="PELAYANAN & INFORMASI"
          title="Lainnya"
          subtitle="Para pelayan, kisah jemaat, permohonan doa, sekretariat, dan pengaturan tampilan."
          masaStyle={masaStyle}
          onBack={onBackHome}
        />
      )}

      {subView === 'doa' && (
        <AtmosphericPageHeader
          imageSrc="/images/renungan-morning.jpg"
          imageAlt="Ruang doa GPIB Nehemia"
          eyebrow="PELAYANAN PASTORAL"
          title="Doa & Pelayanan"
          subtitle="Sampaikan pokok doa, permohonan kunjungan rumah, atau layanan pastoral."
          masaStyle={masaStyle}
          onBack={() => onChangeSubView('menu')}
          backLabel="Lainnya"
        />
      )}

      {subView === 'sekretariat' && (
        <AtmosphericPageHeader
          imageSrc="/images/pelayan-fellowship.jpg"
          imageAlt="Sekretariat GPIB Nehemia Cibogo Bogor"
          eyebrow="INFORMASI GEREJA"
          title="Sekretariat & Lokasi"
          subtitle={`${settings.churchName} · ${settings.city}`}
          masaStyle={masaStyle}
          onBack={() => onChangeSubView('menu')}
          backLabel="Lainnya"
        />
      )}

      <div className="max-w-5xl mx-auto px-5 md:px-6 pt-6 md:pt-8">
        {subView === 'menu' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Menu List */}
              <div className="lg:col-span-7 border-t border-[#CFC5B1]">
                <button
                  type="button"
                  onClick={() => onChangeSubView('pelayan')}
                  className="w-full flex items-center gap-4 py-5 border-b border-[#CFC5B1] text-left hover:bg-[#FBF8F2]/70 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E4DAC7] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#1C1A17]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">
                      Presbiter &amp; Pengurus
                    </div>
                    <div className="text-[14px] text-[#615A50] mt-0.5">
                      Pendeta, Penatua, Diaken, Pelkat, dan Komisi periode {settings.activePeriodLabel}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#615A50] shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onChangeSubView('sejarah')}
                  className="w-full flex items-center gap-4 py-5 border-b border-[#CFC5B1] text-left hover:bg-[#FBF8F2]/70 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#DCD1BC] flex items-center justify-center shrink-0">
                    <History className="w-5 h-5 text-[#1C1A17]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">
                      Kisah Kita (Sejarah Jemaat)
                    </div>
                    <div className="text-[14px] text-[#615A50] mt-0.5">
                      Perjalanan jemaat sejak {settings.foundingYear} dan daftar pendeta dari masa ke masa
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#615A50] shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPrayerSent(false);
                    onChangeSubView('doa');
                  }}
                  className="w-full flex items-center gap-4 py-5 border-b border-[#CFC5B1] text-left hover:bg-[#FBF8F2]/70 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D3C8B2] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5 text-[#1C1A17]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">
                      Permohonan Doa &amp; Pelayanan
                    </div>
                    <div className="text-[14px] text-[#615A50] mt-0.5">
                      Kirim pokok doa, permohonan kunjungan, atau layanan pastoral ke Majelis
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#615A50] shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onChangeSubView('sekretariat')}
                  className="w-full flex items-center gap-4 py-5 border-b border-[#CFC5B1] text-left hover:bg-[#FBF8F2]/70 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EAE2D2] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1C1A17]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">
                      Sekretariat &amp; Lokasi Gereja
                    </div>
                    <div className="text-[14px] text-[#615A50] mt-0.5">
                      Alamat, jam layanan kantor, telepon, dan petunjuk arah
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#615A50] shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="w-full flex items-center gap-4 py-5 border-b border-[#CFC5B1] text-left hover:bg-[#FBF8F2]/70 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1C1A17] text-[#F3EEE4] flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[22px] font-medium leading-tight">
                      Dasbor Admin &amp; Pengelola Konten
                    </div>
                    <div className="text-[14px] text-[#615A50] mt-0.5">
                      Kelola jadwal, warta, renungan, media, dan simulasi peran (RBAC)
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#615A50] shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* Right Column: Liturgical Season Switcher + PWA Install */}
              <div className="lg:col-span-5 space-y-6">
                <section className="p-5 bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl">
                  <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                    MASA LITURGI AKTIF
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#615A50]">
                    Warna hero, panel renungan, dan aksen aplikasi otomatis mengikuti kalender gerejawi. Anda juga dapat mencoba kelima palet masa di sini:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {allSeasons.map((m) => {
                      const cfg = MASA_CONFIG[m];
                      const active = activeMasa === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveMasa(m, false)}
                          className="min-h-[44px] px-3.5 rounded-full border text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-transform active:scale-[0.98]"
                          style={
                            active
                              ? {
                                  backgroundColor: cfg.aksen,
                                  color: cfg.fg,
                                  borderColor: cfg.aksen,
                                }
                              : {
                                  backgroundColor: '#F3EEE4',
                                  color: '#1C1A17',
                                  borderColor: '#D3C9B6',
                                }
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="w-2.5 h-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: active ? cfg.fg : cfg.aksen }}
                          />
                          <span>{cfg.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="p-5 bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl">
                  <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                    APLIKASI PERANGKAT (PWA)
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#615A50]">
                    Simpan aplikasi GPIB Nehemia di layar utama ponsel agar jadwal ibadah dan renungan tetap terbuka saat sinyal lemah.
                  </p>
                  <InstallBannerCard />
                </section>
              </div>
            </div>
          </>
        )}

        {subView === 'doa' && (
          <div className="max-w-xl">
            <h1 className="font-display text-[40px] font-light leading-[1.06] text-[#1C1A17]">
              Permohonan Doa &amp; Pelayanan
            </h1>
            <p className="mt-2.5 text-[#615A50]">
              Permohonan Anda dikirim ke kotak masuk Sekretariat dan diteruskan kepada Pendeta serta Majelis Jemaat.
            </p>

            {prayerSent ? (
              <div className="mt-6 p-6 rounded-xl bg-[#FBF8F2] border border-[#DDD5C6] space-y-4">
                <div className="p-4 rounded-lg bg-[#D6E6DB] text-[#1F4733] flex items-start gap-3">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    Permohonan Anda telah kami terima. Majelis Jemaat dan Pendeta akan mendoakan serta menindaklanjutinya.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPrayerSent(false)}
                  className="min-h-[48px] px-5 rounded-lg border border-[#1C1A17] font-semibold cursor-pointer"
                >
                  Kirim permohonan lain
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePrayerSubmit}
                className="mt-6 p-6 rounded-xl bg-[#FBF8F2] border border-[#DDD5C6] space-y-4"
              >
                <div className="flex gap-2">
                  {(['doa', 'pelayanan'] as const).map((k) => {
                    const active = prayerForm.kind === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPrayerForm({ ...prayerForm, kind: k })}
                        className="flex-1 min-h-[44px] rounded-lg border font-semibold text-[15px] cursor-pointer"
                        style={
                          active
                            ? {
                                backgroundColor: masaStyle.aksen,
                                color: masaStyle.fg,
                                borderColor: masaStyle.aksen,
                              }
                            : { borderColor: '#D3C9B6', color: '#1C1A17' }
                        }
                      >
                        {k === 'doa' ? 'Pokok Doa' : 'Layanan Pastoral'}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-[14px] font-semibold text-[#615A50] mb-1">
                    Nama lengkap / keluarga
                  </label>
                  <input
                    required
                    type="text"
                    value={prayerForm.name}
                    onChange={(e) => setPrayerForm({ ...prayerForm, name: e.target.value })}
                    placeholder="Contoh: Kel. Wijaya (Wilayah I)"
                    className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[16px]"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-semibold text-[#615A50] mb-1">
                    Nomor telepon / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={prayerForm.contact}
                    onChange={(e) => setPrayerForm({ ...prayerForm, contact: e.target.value })}
                    placeholder="Opsional, bila perlu dihubungi"
                    className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[16px]"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-semibold text-[#615A50] mb-1">
                    Pokok doa atau keperluan pelayanan
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={prayerForm.message}
                    onChange={(e) => setPrayerForm({ ...prayerForm, message: e.target.value })}
                    placeholder="Tuliskan pokok doa, permohonan perkunjungan, atau konseling pastoral..."
                    className="w-full p-3.5 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[16px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] rounded-lg font-semibold text-[16px] cursor-pointer"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Kirim Permohonan
                </button>
              </form>
            )}
          </div>
        )}

        {subView === 'sekretariat' && (
          <div className="max-w-xl">
            <h1 className="font-display text-[40px] font-light leading-[1.06] text-[#1C1A17]">
              Sekretariat Jemaat
            </h1>
            <p className="mt-2.5 text-[#615A50]">
              Hubungi sekretariat untuk keperluan surat-menyurat gerejawi, baptisan, katekisasi, peneguhan nikah, maupun komunikasi dengan Majelis Jemaat.
            </p>

            <div className="mt-6 p-6 rounded-xl bg-[#FBF8F2] border border-[#DDD5C6] space-y-4">
              <div>
                <div className="text-[12px] tracking-[0.18em] font-semibold text-[#615A50]">
                  ALAMAT GEDUNG GEREJA
                </div>
                <div className="font-display text-[22px] font-medium mt-1">
                  {settings.churchName}
                </div>
                <div className="text-[#615A50] mt-1">{settings.address}</div>
              </div>

              <div className="border-t border-[#CFC5B1] pt-4 space-y-2.5 text-[15px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#615A50]">Jam layanan</span>
                  <span className="font-semibold text-right">{settings.secretariatHours}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#615A50]">Telepon kantor</span>
                  <span className="font-semibold text-right tabular-nums">
                    {settings.secretariatPhone}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#615A50]">Surel resmi</span>
                  <span className="font-semibold text-right">{settings.secretariatEmail}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPeta(true)}
                className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
                <span>Buka Petunjuk Arah</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {showPeta && <PetunjukArahModal onClose={() => setShowPeta(false)} />}
    </div>
  );
};
