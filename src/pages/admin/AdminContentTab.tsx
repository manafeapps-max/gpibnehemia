import React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Devotional, PostItem, WartaEdition } from '../../types/church';
import { MasaStyle } from '../../utils/liturgy';

interface AdminContentTabProps {
  posts: PostItem[];
  warta: WartaEdition[];
  devotionals: Devotional[];
  isAdminish: boolean;
  roleName: string;
  masaStyle: MasaStyle;
  statusChip: (label: string) => { bg: string; fg: string };
  onOpenNewPost: () => void;
  onOpenEditPost: (post: PostItem) => void;
  onDeletePost: (post: PostItem) => void;
  onOpenNewDevotional: () => void;
  onOpenNewWarta: () => void;
  onApprove: (kind: 'post' | 'warta', id: string, title: string) => void;
}

export const AdminContentTab: React.FC<AdminContentTabProps> = ({
  posts,
  warta,
  devotionals,
  isAdminish,
  masaStyle,
  statusChip,
  onOpenNewPost,
  onOpenEditPost,
  onDeletePost,
  onOpenNewDevotional,
  onOpenNewWarta,
  onApprove,
}) => (
  <div className="mt-6 space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-[32px] font-medium">Berita, Warta &amp; Renungan</h1>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onOpenNewPost}
          className="min-h-[44px] px-4 rounded-lg font-semibold text-[14px] flex items-center gap-2 cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          <Plus className="w-4 h-4" />
          <span>Tulisan baru</span>
        </button>
        {isAdminish && (
          <button
            type="button"
            onClick={onOpenNewWarta}
            className="min-h-[44px] px-4 rounded-lg border border-[#1C1A17] font-semibold text-[14px] cursor-pointer"
          >
            + Warta baru
          </button>
        )}
        <button
          type="button"
          onClick={onOpenNewDevotional}
          className="min-h-[44px] px-4 rounded-lg border border-[#1C1A17] font-semibold text-[14px] cursor-pointer"
        >
          + Renungan
        </button>
      </div>
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
      <h2 className="font-display text-[22px] font-medium mb-3">Warta Jemaat</h2>
      <div className="divide-y divide-[#E6DDCB]">
        {warta.map((w) => {
          const label =
            w.status === 'published' ? 'Terbit' : w.status === 'review' ? 'Menunggu tinjauan' : 'Draf';
          const chip = statusChip(label);
          return (
            <div key={w.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">
                  {w.editionNumber} · {w.dateLong}
                </div>
                <div className="text-[13px] text-[#615A50]">{w.liturgicalSunday}</div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: chip.bg, color: chip.fg }}
                >
                  {label}
                </span>
                {isAdminish && w.status !== 'published' && (
                  <button
                    type="button"
                    onClick={() => onApprove('warta', w.id, `Warta ${w.dateLong}`)}
                    className="min-h-[38px] px-3 rounded-lg text-[13px] font-semibold cursor-pointer"
                    style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                  >
                    Terbitkan
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
      <h2 className="font-display text-[22px] font-medium mb-3">Berita &amp; Artikel</h2>
      <div className="divide-y divide-[#E6DDCB]">
        {posts.map((p) => {
          const label =
            p.status === 'published'
              ? 'Terbit'
              : p.status === 'review'
              ? 'Menunggu tinjauan'
              : 'Draf';
          const chip = statusChip(label);
          return (
            <div key={p.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-semibold text-[#615A50]">
                    {p.categoryTag} · {p.dayNum} {p.monthShort}
                  </span>
                  <span
                    className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: chip.bg, color: chip.fg }}
                  >
                    {label}
                  </span>
                </div>
                <div className="font-semibold mt-1">{p.title}</div>
                <div className="text-[13px] text-[#615A50]">Penulis: {p.author}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenEditPost(p)}
                  className="min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                {isAdminish && (
                  <button
                    type="button"
                    onClick={() => onDeletePost(p)}
                    aria-label={`Hapus ${p.title}`}
                    className="min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold text-[#A22F28] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                )}
                {isAdminish && p.status !== 'published' && (
                  <button
                    type="button"
                    onClick={() => onApprove('post', p.id, p.title)}
                    className="min-h-[40px] px-3.5 rounded-lg font-semibold text-[13px] cursor-pointer"
                    style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                  >
                    Terbitkan
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
      <h2 className="font-display text-[22px] font-medium mb-3">
        Renungan Harian ({devotionals.length} edisi)
      </h2>
      <p className="text-[13px] text-[#615A50] mb-3">
        Ditulis oleh Pendeta dan Presbiter jemaat. Ayat Alkitab disimpan sebagai referensi menuju SABDA.
      </p>
      <div className="divide-y divide-[#E6DDCB]">
        {devotionals.map((d) => {
          const devLabel =
            d.status === 'published'
              ? 'Terbit'
              : d.status === 'review'
              ? 'Menunggu tinjauan'
              : 'Draf';
          const devChip = statusChip(devLabel);
          return (
            <div key={d.id} className="py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[13px] text-[#615A50]">{d.dateLabel}</div>
                <div className="font-semibold">{d.title}</div>
                <div className="text-[13px] text-[#615A50]">{d.author}</div>
              </div>
              <span
                className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: devChip.bg, color: devChip.fg }}
              >
                {devLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

