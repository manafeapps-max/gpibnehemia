export type MasaLiturgi = 'biasa' | 'adven' | 'natal' | 'prapaska' | 'pentakosta';

export type PublicTab = 'beranda' | 'ibadah' | 'warta' | 'renungan' | 'lainnya';

export type LainnyaView = 'menu' | 'pelayan' | 'sejarah' | 'doa' | 'sekretariat';

export type AdminRole = 'super' | 'sekretariat' | 'editor' | 'pelkat';

export type ContentStatus = 'draft' | 'review' | 'published';

export type ServiceCategory = 'raya' | 'pelkat' | 'keluarga';

export interface BibleRef {
  label: string; // e.g., 'Bacaan utama', 'Bacaan tambahan', 'Mazmur'
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
}

export interface ServiceRule {
  id: string;
  abbr: string;
  name: string;
  fullName: string;
  category: ServiceCategory;
  dayOfWeek: number; // 0 = Minggu ... 6 = Sabtu
  dayLabel: string;  // e.g., 'MINGGU', 'SELASA'
  pola: string;      // e.g., 'Setiap Minggu, 08.00'
  time: string;      // e.g., '08.00'
  place: string;
  unitCode?: string;
}

export interface ServiceOccurrence {
  id: string;
  ruleId: string;
  dateISO: string;   // YYYY-MM-DD
  dow: string;       // 'SAB', 'MIN', etc.
  dayNum: string;    // '5', '6', etc.
  category: ServiceCategory;
  time: string;
  name: string;
  subtitle: string;
  place: string;
  isHighlighted?: boolean;
  isCancelled?: boolean;
  exceptionNote?: string;
}

export interface TataIbadahItem {
  bagian: string;
  keterangan: string;
  nyanyian?: string;
  referensi?: BibleRef;
}

export interface Devotional {
  id: string;
  dateISO: string;
  dateLabel: string;
  dayShort: string;
  dayNum: string;
  title: string;
  author: string;
  authorRole: string;
  readMinutes: number;
  keyQuote: string;
  excerpt: string;
  paragraphs: string[];
  highlightedMidQuote: string;
  readings: BibleRef[];
  questions: string[];
  closingPrayer: string;
  status: ContentStatus;
}

export interface PostItem {
  id: string;
  type: 'BERITA' | 'ARTIKEL';
  category: 'berita' | 'artikel';
  categoryTag: string; // 'KEGIATAN', 'ARTIKEL', 'PELKAT', 'MAJELIS'
  dateISO: string;
  dayNum: string;
  monthShort: string;
  title: string;
  excerpt: string;
  body: string[];
  author: string;
  unitCode: string;
  readMinutes: number;
  status: ContentStatus;
  featured?: boolean;
  tone: string;
  imageId?: string;
  createdAtLabel: string;
}

export interface Announcement {
  id: string;
  whenLabel: string;
  text: string;
  unitCode: string;
  status: ContentStatus;
  author: string;
  createdAtLabel: string;
}

export interface WartaEdition {
  id: string;
  editionNumber: string;
  dateISO: string;
  dateLong: string;
  dayNum: string;
  monthShort: string;
  monthLong: string;
  liturgicalSunday: string;
  status: ContentStatus;
  highlights: string[];
  pelayananInfo: string;
  tataIbadah: TataIbadahItem[];
}

export interface Person {
  id: string;
  name: string;
  group: 'Pendeta' | 'Penatua' | 'Diaken' | 'Pelkat' | 'Komisi';
  roleLabel: string;
  jabatan: string;
  periode: string;
  bidang: string;
  mono: string;
  tone: string;
  bioQuote: string;
  unitId?: string;
  isHistorical?: boolean;
  showPhotoPublic: boolean;
}

export interface OrganizationUnit {
  id: string;
  type: 'pelkat' | 'komisi';
  abbr: string;
  fullName: string;
  chairName: string;
  members: { role: string; name: string }[];
}

export interface HistoryEra {
  id: string;
  label: string;
  year: string;
  title: string;
  text: string;
  stoneCount: number;
  imageId?: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  caption: string;
  credit: string;
  slotLabel: string;
  isPlaceholder: boolean;
  dataUrl?: string;
  uploadedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: AdminRole;
  action: string;
  when: string;
}

export interface InboxSubmission {
  id: string;
  kind: 'doa' | 'pelayanan' | 'tulisan' | 'sejarah';
  senderName: string;
  contactInfo: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'baru' | 'ditindaklanjuti';
}

export interface ChurchSettings {
  churchName: string;
  address: string;
  city: string;
  secretariatHours: string;
  secretariatPhone: string;
  secretariatEmail: string;
  mapsQuery: string;
  weeklyNotice: string;
  activePeriodLabel: string;
  foundingYear: string;
  familyCount: number;
  activeMasa: MasaLiturgi;
  autoDetectMasa: boolean;
}

export interface ReaderPrefs {
  size: 's' | 'm' | 'l';
  theme: 'terang' | 'sepia' | 'malam';
}
