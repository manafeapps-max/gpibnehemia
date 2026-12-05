import React from 'react';
import { Upload } from 'lucide-react';
import {
  AuditLogEntry,
  ChurchSettings,
  InboxSubmission,
  MasaLiturgi,
  MediaAsset,
} from '../../types/church';
import { MasaStyle, MASA_CONFIG } from '../../utils/liturgy';

export const AdminMediaTab: React.FC<{
  media: MediaAsset[];
  onUpload: (assetId: string, file: File | undefined) => void;
}> = ({ media, onUpload }) => (
  <div className="mt-6 space-y-5">
    <div>
      <h1 className="font-display text-[32px] font-medium">Media &amp; Placeholder</h1>
      <p className="text-[#615A50] text-[15px]">
        Unggah foto asli untuk menggantikan blok placeholder batu di Beranda dan Sejarah secara otomatis.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {media.map((m) => (
        <div
          key={m.id}
          className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-4 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                {m.slotLabel}
              </span>
              <span
                className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                style={
                  m.isPlaceholder
                    ? { backgroundColor: '#E6DDCB', color: '#3B362F' }
                    : { backgroundColor: '#D6E6DB', color: '#1F4733' }
                }
              >
                {m.isPlaceholder ? 'Placeholder' : 'Foto Asli'}
              </span>
            </div>
            <div className="font-display text-[20px] font-medium mt-1.5">{m.title}</div>
            <div className="text-[14px] text-[#615A50] mt-0.5">{m.caption}</div>
            {!m.isPlaceholder && m.dataUrl && (
              <img
                src={m.dataUrl}
                alt={m.caption}
                className="mt-3 w-full h-36 object-cover rounded-lg"
              />
            )}
          </div>

          <label className="min-h-[44px] px-4 rounded-lg border border-[#1C1A17] flex items-center justify-center gap-2 font-semibold text-[14px] cursor-pointer hover:bg-[#1C1A17] hover:text-[#F3EEE4] transition-colors">
            <Upload className="w-4 h-4" />
            <span>{m.isPlaceholder ? 'Unggah foto asli' : 'Ganti foto'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => onUpload(m.id, e.target.files?.[0])}
            />
          </label>
        </div>
      ))}
    </div>
  </div>
);

export const AdminInboxTab: React.FC<{
  inbox: InboxSubmission[];
  masaStyle: MasaStyle;
  onMarkDone: (id: string) => void;
}> = ({ inbox, masaStyle, onMarkDone }) => (
  <div className="mt-6 space-y-5">
    <div>
      <h1 className="font-display text-[32px] font-medium">Kotak Masuk Jemaat</h1>
      <p className="text-[#615A50] text-[15px]">
        Permohonan doa, layanan pastoral, dan kiriman tulisan dari halaman publik.
      </p>
    </div>
    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 divide-y divide-[#E6DDCB]">
      {inbox.map((item) => (
        <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                {item.kind.toUpperCase()}
              </span>
              <span
                className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                style={
                  item.status === 'baru'
                    ? { backgroundColor: '#F3E2B3', color: '#5C4308' }
                    : { backgroundColor: '#D6E6DB', color: '#1F4733' }
                }
              >
                {item.status === 'baru' ? 'Baru' : 'Ditindaklanjuti'}
              </span>
            </div>
            <div className="font-semibold text-[16px]">{item.subject}</div>
            <div className="text-[14px] text-[#1C1A17]">{item.message}</div>
            <div className="text-[13px] text-[#615A50]">
              Dari: {item.senderName} ({item.contactInfo}) · {item.createdAt}
            </div>
          </div>
          {item.status === 'baru' && (
            <button
              type="button"
              onClick={() => onMarkDone(item.id)}
              className="min-h-[44px] px-4 rounded-lg font-semibold text-[14px] shrink-0 cursor-pointer"
              style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
            >
              Tandai selesai
            </button>
          )}
        </div>
      ))}
    </div>
  </div>
);

export const AdminLogTab: React.FC<{ auditLogs: AuditLogEntry[] }> = ({ auditLogs }) => (
  <div className="mt-6 space-y-5">
    <div>
      <h1 className="font-display text-[32px] font-medium">Log Aktivitas</h1>
      <p className="text-[#615A50] text-[15px]">
        Catatan perubahan konten, jadwal, dan pengaturan oleh pengurus.
      </p>
    </div>
    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 divide-y divide-[#E6DDCB]">
      {auditLogs.map((l) => (
        <div key={l.id} className="py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="font-semibold">{l.actor}</span> {l.action}
          </div>
          <div className="text-[13px] text-[#615A50] shrink-0">{l.when}</div>
        </div>
      ))}
    </div>
  </div>
);

export const AdminSettingsTab: React.FC<{
  activeMasa: MasaLiturgi;
  settings: ChurchSettings;
  roleName: string;
  onSetMasa: (masa: MasaLiturgi, auto: boolean) => void;
  onUpdateSettings: (partial: Partial<ChurchSettings>, actorName?: string) => void;
  onResetDemo: () => void;
  onFlash: (msg: string) => void;
}> = ({
  activeMasa,
  settings,
  roleName,
  onSetMasa,
  onUpdateSettings,
  onResetDemo,
  onFlash,
}) => (
  <div className="mt-6 space-y-5">
    <div>
      <h1 className="font-display text-[32px] font-medium">Pengaturan &amp; Masa Liturgi</h1>
      <p className="text-[#615A50] text-[15px]">
        Ubah warna liturgi gereja (berlaku seketika pada seluruh aplikasi publik) dan informasi jemaat.
      </p>
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[22px] font-medium">Penanda Masa Liturgi</h2>
          <p className="text-[14px] text-[#615A50]">
            Saat ini aktif: <strong>{MASA_CONFIG[activeMasa].label}</strong> (mengatur label &amp; titik penanda liturgi di aplikasi publik)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onSetMasa(activeMasa, true);
            onFlash('Deteksi otomatis masa liturgi diaktifkan.');
          }}
          className="min-h-[40px] px-3.5 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold cursor-pointer"
        >
          Deteksi otomatis
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {(Object.keys(MASA_CONFIG) as MasaLiturgi[]).map((key) => {
          const cfg = MASA_CONFIG[key];
          const selected = activeMasa === key && !settings.autoDetectMasa;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                onSetMasa(key, false);
                onFlash(`Masa liturgi diubah ke ${cfg.label}.`);
              }}
              className="p-4 rounded-xl border text-left flex items-center gap-3.5 cursor-pointer"
              style={{
                borderColor: selected ? '#1C1A17' : '#DDD5C6',
                backgroundColor: selected ? '#F3EEE4' : '#FBF8F2',
              }}
            >
              <span
                className="w-8 h-8 rounded-full shrink-0 border border-[#1C1A17]/15"
                style={{ backgroundColor: cfg.liturgicalColor }}
              />
              <div>
                <div className="font-semibold">{cfg.label}</div>
                <div className="text-[12px] text-[#615A50]">{cfg.heroLabel}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 space-y-4">
      <h2 className="font-display text-[22px] font-medium">Identitas &amp; Sekretariat</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="set-hours" className="block text-[13px] font-semibold text-[#615A50] mb-1">
            Jam Sekretariat
          </label>
          <input
            id="set-hours"
            type="text"
            value={settings.secretariatHours}
            onChange={(e) => onUpdateSettings({ secretariatHours: e.target.value }, roleName)}
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
          />
        </div>
        <div>
          <label htmlFor="set-phone" className="block text-[13px] font-semibold text-[#615A50] mb-1">
            Telepon Sekretariat
          </label>
          <input
            id="set-phone"
            type="text"
            value={settings.secretariatPhone}
            onChange={(e) => onUpdateSettings({ secretariatPhone: e.target.value }, roleName)}
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
          />
        </div>
      </div>

      <div className="pt-2 border-t border-[#E6DDCB] flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[#615A50]">
          Muat ulang cache lokal dari data awal / Supabase.
        </p>
        <button
          type="button"
          onClick={() => {
            onResetDemo();
            onFlash('Cache lokal berhasil disegarkan.');
          }}
          className="min-h-[40px] px-4 rounded-lg border border-[#1C1A17] text-[13px] font-semibold cursor-pointer"
        >
          Reset cache lokal
        </button>
      </div>
    </div>
  </div>
);

