import React from 'react';
import { Modal } from '../../components/ChurchUI';
import { Person } from '../../types/church';
import { MasaStyle } from '../../utils/liturgy';

export type AdminModalMode = null | 'post' | 'announcement' | 'devotional' | 'warta' | 'person' | 'review';

export interface PostFormState {
  id?: string;
  title: string;
  type: 'BERITA' | 'ARTIKEL';
  categoryTag: string;
  excerpt: string;
  bodyText: string;
}

export interface AnnFormState {
  whenLabel: string;
  text: string;
}

export interface DevFormState {
  dateISO: string;
  title: string;
  author: string;
  authorRole: string;
  keyQuote: string;
  bodyText: string;
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: string;
  closingPrayer: string;
}

export interface WartaFormState {
  editionNumber: string;
  dateISO: string;
  liturgicalSunday: string;
  highlightsText: string;
  pelayananInfo: string;
}

export interface PersonFormState {
  id?: string;
  name: string;
  group: Person['group'];
  jabatan: string;
  bidang: string;
  periode: string;
  bioQuote: string;
}

export interface ReviewItemState {
  kind: 'post' | 'warta' | 'announcement';
  id: string;
  type: string;
  title: string;
  meta: string;
  status: string;
  excerpt: string;
}

interface AdminModalsProps {
  modalMode: AdminModalMode;
  onClose: () => void;
  isAdminish: boolean;
  masaStyle: MasaStyle;
  postForm: PostFormState;
  setPostForm: React.Dispatch<React.SetStateAction<PostFormState>>;
  onSubmitPost: (e: React.FormEvent) => void;
  annForm: AnnFormState;
  setAnnForm: React.Dispatch<React.SetStateAction<AnnFormState>>;
  onSubmitAnnouncement: (e: React.FormEvent) => void;
  devForm: DevFormState;
  setDevForm: React.Dispatch<React.SetStateAction<DevFormState>>;
  onSubmitDevotional: (e: React.FormEvent) => void;
  wartaForm: WartaFormState;
  setWartaForm: React.Dispatch<React.SetStateAction<WartaFormState>>;
  onSubmitWarta: (e: React.FormEvent) => void;
  personForm: PersonFormState;
  setPersonForm: React.Dispatch<React.SetStateAction<PersonFormState>>;
  onSubmitPerson: (e: React.FormEvent) => void;
  reviewItem: ReviewItemState | null;
  onApproveReview: (item: ReviewItemState) => void;
}

export const AdminModals: React.FC<AdminModalsProps> = ({
  modalMode,
  onClose,
  isAdminish,
  masaStyle,
  postForm,
  setPostForm,
  onSubmitPost,
  annForm,
  setAnnForm,
  onSubmitAnnouncement,
  devForm,
  setDevForm,
  onSubmitDevotional,
  wartaForm,
  setWartaForm,
  onSubmitWarta,
  personForm,
  setPersonForm,
  onSubmitPerson,
  reviewItem,
  onApproveReview,
}) => (
  <>
    <Modal
      open={modalMode === 'post'}
      onClose={onClose}
      title={postForm.id ? 'Edit Tulisan' : isAdminish ? 'Tulisan Baru' : 'Ajukan Berita / Tulisan'}
    >
      <form onSubmit={onSubmitPost} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <select
            aria-label="Jenis tulisan"
            value={postForm.type}
            onChange={(e) => setPostForm({ ...postForm, type: e.target.value as 'BERITA' | 'ARTIKEL' })}
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          >
            <option value="BERITA">Berita</option>
            <option value="ARTIKEL">Artikel</option>
          </select>
          <input
            type="text"
            aria-label="Tag kategori"
            value={postForm.categoryTag}
            onChange={(e) => setPostForm({ ...postForm, categoryTag: e.target.value })}
            placeholder="Tag (mis. KEGIATAN)"
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
        </div>
        <input
          type="text"
          required
          aria-label="Judul tulisan"
          value={postForm.title}
          onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
          placeholder="Judul tulisan"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <input
          type="text"
          aria-label="Ringkasan singkat"
          value={postForm.excerpt}
          onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
          placeholder="Ringkasan singkat (1–2 kalimat)"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={5}
          required
          aria-label="Isi tulisan"
          value={postForm.bodyText}
          onChange={(e) => setPostForm({ ...postForm, bodyText: e.target.value })}
          placeholder="Isi tulisan (pisahkan paragraf dengan Enter)"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          {postForm.id
            ? 'Simpan perubahan'
            : isAdminish
            ? 'Terbitkan sekarang'
            : 'Kirim untuk ditinjau'}
        </button>
      </form>
    </Modal>

    <Modal open={modalMode === 'announcement'} onClose={onClose} title="Pengumuman Singkat" maxWidthClass="max-w-md">
      <form onSubmit={onSubmitAnnouncement} className="space-y-4">
        <input
          type="text"
          required
          aria-label="Label waktu pengumuman"
          value={annForm.whenLabel}
          onChange={(e) => setAnnForm({ ...annForm, whenLabel: e.target.value })}
          placeholder="Waktu (mis. SAMPAI 20 DES)"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={3}
          required
          aria-label="Teks pengumuman"
          value={annForm.text}
          onChange={(e) => setAnnForm({ ...annForm, text: e.target.value })}
          placeholder="Isi pengumuman untuk jemaat"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          {isAdminish ? 'Terbitkan pengumuman' : 'Ajukan pengumuman'}
        </button>
      </form>
    </Modal>

    <Modal open={modalMode === 'warta'} onClose={onClose} title="Terbitkan Warta Jemaat">
      <form onSubmit={onSubmitWarta} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            aria-label="Nomor edisi warta"
            value={wartaForm.editionNumber}
            onChange={(e) => setWartaForm({ ...wartaForm, editionNumber: e.target.value })}
            placeholder="No. Edisi (mis. No. 50)"
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
          <input
            type="date"
            required
            aria-label="Tanggal minggu warta"
            value={wartaForm.dateISO}
            onChange={(e) => setWartaForm({ ...wartaForm, dateISO: e.target.value })}
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
        </div>
        <input
          type="text"
          required
          aria-label="Minggu liturgi"
          value={wartaForm.liturgicalSunday}
          onChange={(e) => setWartaForm({ ...wartaForm, liturgicalSunday: e.target.value })}
          placeholder="Minggu Liturgi (mis. Minggu Adven III)"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={4}
          required
          aria-label="Pokok-pokok warta"
          value={wartaForm.highlightsText}
          onChange={(e) => setWartaForm({ ...wartaForm, highlightsText: e.target.value })}
          placeholder="Pokok warta (satu baris per poin)"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={2}
          required
          aria-label="Info pelayanan pastoral"
          value={wartaForm.pelayananInfo}
          onChange={(e) => setWartaForm({ ...wartaForm, pelayananInfo: e.target.value })}
          placeholder="Informasi pelayanan / persembahan / diakonia"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          Simpan Warta Jemaat
        </button>
      </form>
    </Modal>

    <Modal open={modalMode === 'devotional'} onClose={onClose} title="Renungan Harian Baru">
      <form onSubmit={onSubmitDevotional} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="date"
            required
            aria-label="Tanggal renungan"
            value={devForm.dateISO}
            onChange={(e) => setDevForm({ ...devForm, dateISO: e.target.value })}
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
          <input
            type="text"
            required
            aria-label="Nama penulis renungan"
            value={devForm.author}
            onChange={(e) => setDevForm({ ...devForm, author: e.target.value })}
            placeholder="Penulis (mis. Pdt. Maria Hutabarat)"
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            aria-label="Judul renungan"
            value={devForm.title}
            onChange={(e) => setDevForm({ ...devForm, title: e.target.value })}
            placeholder="Judul renungan"
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
          <input
            type="text"
            aria-label="Peran penulis"
            value={devForm.authorRole}
            onChange={(e) => setDevForm({ ...devForm, authorRole: e.target.value })}
            placeholder="Jabatan penulis"
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
        </div>
        <div className="grid grid-cols-4 gap-2">
          <input
            type="text"
            aria-label="Kitab Alkitab"
            value={devForm.book}
            onChange={(e) => setDevForm({ ...devForm, book: e.target.value })}
            placeholder="Kitab"
            className="col-span-2 min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
          <input
            type="number"
            aria-label="Pasal"
            value={devForm.chapter}
            onChange={(e) => setDevForm({ ...devForm, chapter: Number(e.target.value) })}
            placeholder="Pasal"
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
          <input
            type="text"
            aria-label="Ayat (mis. 1-11)"
            value={devForm.verseEnd ? `${devForm.verseStart}-${devForm.verseEnd}` : String(devForm.verseStart)}
            onChange={(e) => {
              const [start, end] = e.target.value.split('-');
              setDevForm({
                ...devForm,
                verseStart: Number(start) || 1,
                verseEnd: end !== undefined ? end : '',
              });
            }}
            placeholder="Ayat"
            className="min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
          />
        </div>
        <input
          type="text"
          required
          aria-label="Kutipan inti"
          value={devForm.keyQuote}
          onChange={(e) => setDevForm({ ...devForm, keyQuote: e.target.value })}
          placeholder="Kutipan inti / kalimat penguat"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={4}
          required
          aria-label="Isi renungan"
          value={devForm.bodyText}
          onChange={(e) => setDevForm({ ...devForm, bodyText: e.target.value })}
          placeholder="Isi renungan (pisahkan paragraf dengan Enter)"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={2}
          aria-label="Doa penutup"
          value={devForm.closingPrayer}
          onChange={(e) => setDevForm({ ...devForm, closingPrayer: e.target.value })}
          placeholder="Doa penutup"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          Simpan renungan
        </button>
      </form>
    </Modal>

    <Modal
      open={modalMode === 'person'}
      onClose={onClose}
      title={personForm.id ? 'Edit Data Pelayan' : 'Tambah Data Pelayan'}
      maxWidthClass="max-w-md"
    >
      <form onSubmit={onSubmitPerson} className="space-y-3.5">
        <input
          type="text"
          required
          aria-label="Nama lengkap dan gelar"
          value={personForm.name}
          onChange={(e) => setPersonForm({ ...personForm, name: e.target.value })}
          placeholder="Nama lengkap & gelar"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <select
          aria-label="Kelompok pelayan"
          value={personForm.group}
          onChange={(e) => setPersonForm({ ...personForm, group: e.target.value as Person['group'] })}
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        >
          <option value="Pendeta">Pendeta</option>
          <option value="Penatua">Penatua</option>
          <option value="Diaken">Diaken</option>
          <option value="Pelkat">Pelkat</option>
          <option value="Komisi">Komisi</option>
        </select>
        <input
          type="text"
          required
          aria-label="Jabatan"
          value={personForm.jabatan}
          onChange={(e) => setPersonForm({ ...personForm, jabatan: e.target.value })}
          placeholder="Jabatan (mis. Penatua · Bidang II)"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <input
          type="text"
          required
          aria-label="Bidang pelayanan"
          value={personForm.bidang}
          onChange={(e) => setPersonForm({ ...personForm, bidang: e.target.value })}
          placeholder="Bidang pelayanan / Unit"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <input
          type="text"
          aria-label="Periode pelayanan"
          value={personForm.periode}
          onChange={(e) => setPersonForm({ ...personForm, periode: e.target.value })}
          placeholder="Periode (mis. 2022–2027)"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <textarea
          rows={2}
          aria-label="Kutipan singkat pelayanan"
          value={personForm.bioQuote}
          onChange={(e) => setPersonForm({ ...personForm, bioQuote: e.target.value })}
          placeholder="Kutipan singkat pelayanan"
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4]"
        />
        <button
          type="submit"
          className="w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          {personForm.id ? 'Simpan perubahan' : 'Simpan pelayan'}
        </button>
      </form>
    </Modal>

    <Modal
      open={modalMode === 'review' && Boolean(reviewItem)}
      onClose={onClose}
      title="Tinjau Kiriman"
      maxWidthClass="max-w-md"
    >
      {reviewItem && (
        <div className="space-y-4">
          <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
            {reviewItem.type} · {reviewItem.status}
          </div>
          <h3 className="font-display text-[22px] font-medium">{reviewItem.title}</h3>
          <p className="text-[14px] text-[#615A50]">{reviewItem.meta}</p>
          <p className="text-[15px] leading-[1.55] p-3.5 rounded-xl bg-[#F3EEE4]">
            {reviewItem.excerpt}
          </p>
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onApproveReview(reviewItem)}
              className="flex-1 min-h-[46px] rounded-lg font-semibold text-[15px] cursor-pointer"
              style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
            >
              Setujui &amp; Terbitkan
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] px-4 rounded-lg border border-[#1C1A17] font-semibold text-[14px] cursor-pointer"
            >
              Nanti
            </button>
          </div>
        </div>
      )}
    </Modal>
  </>
);

