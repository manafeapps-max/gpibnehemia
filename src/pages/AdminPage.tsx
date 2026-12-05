import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  FileText,
  Home,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Plus,
  Search,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { AdminRole, Person, PostItem } from '../types/church';
import {
  formatIndonesianDate,
  getGreetingIndonesian,
  getTodayISO,
  MASA_CONFIG,
} from '../utils/liturgy';
import { AdminContentTab } from './admin/AdminContentTab';
import { AdminLoginGate } from './admin/AdminLoginGate';
import {
  AdminModalMode,
  AdminModals,
  AnnFormState,
  DevFormState,
  PersonFormState,
  PostFormState,
  ReviewItemState,
  WartaFormState,
} from './admin/AdminModals';
import { AdminPeopleTab, AdminScheduleTab } from './admin/AdminSchedulePeopleTabs';
import {
  AdminInboxTab,
  AdminLogTab,
  AdminMediaTab,
  AdminSettingsTab,
} from './admin/AdminSystemTabs';

type AdminSection =
  | 'dasbor'
  | 'konten'
  | 'jadwal'
  | 'orang'
  | 'media'
  | 'inbox'
  | 'log'
  | 'pengaturan';

interface AdminPageProps {
  onExitAdmin: () => void;
}

const ROLE_META: Record<
  AdminRole,
  { name: string; short: string; scope: string; greetingName: string }
> = {
  super: {
    name: 'Super Admin',
    short: 'SA',
    scope: 'Semua bidang',
    greetingName: 'Pnt. Hendra',
  },
  sekretariat: {
    name: 'Sekretariat',
    short: 'SK',
    scope: 'Warta, Jadwal & Pengumuman',
    greetingName: 'Pnt. Daniel',
  },
  editor: {
    name: 'Editor',
    short: 'ED',
    scope: 'Renungan & Artikel',
    greetingName: 'Pdt. Maria',
  },
  pelkat: {
    name: 'Pengurus GP',
    short: 'GP',
    scope: 'Gerakan Pemuda',
    greetingName: 'Pengurus GP',
  },
};

export const AdminPage: React.FC<AdminPageProps> = ({ onExitAdmin }) => {
  const {
    activeMasa,
    setActiveMasa,
    adminRole,
    setAdminRole,
    adminUser,
    authLoading,
    signInAdmin,
    signOutAdmin,
    posts,
    announcements,
    warta,
    devotionals,
    occurrences,
    serviceRules,
    people,
    media,
    inbox,
    auditLogs,
    settings,
    updateSettings,
    approveQueueItem,
    createPost,
    updatePost,
    deletePost,
    createWarta,
    createAnnouncement,
    createDevotional,
    updateOccurrence,
    updateServiceRule,
    addPerson,
    updatePerson,
    deletePerson,
    uploadMediaAsset,
    markInboxDone,
    resetDemoStore,
  } = useChurchData();

  const [section, setSection] = useState<AdminSection>('dasbor');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalMode, setModalMode] = useState<AdminModalMode>(null);
  const [reviewItem, setReviewItem] = useState<ReviewItemState | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [mobileDrawer, setMobileDrawer] = useState(false);

  const [postForm, setPostForm] = useState<PostFormState>({
    title: '',
    type: 'BERITA',
    categoryTag: 'KEGIATAN',
    excerpt: '',
    bodyText: '',
  });
  const [annForm, setAnnForm] = useState<AnnFormState>({ whenLabel: 'PEKAN INI', text: '' });
  const [devForm, setDevForm] = useState<DevFormState>({
    dateISO: getTodayISO(),
    title: '',
    author: 'Pdt. Maria Hutabarat, S.Th.',
    authorRole: 'Pendeta Jemaat',
    keyQuote: '',
    bodyText: '',
    book: 'Mazmur',
    chapter: 23,
    verseStart: 1,
    verseEnd: '6',
    closingPrayer: 'Tuhan, tuntun langkah kami dengan firman-Mu hari ini. Amin.',
  });
  const [wartaForm, setWartaForm] = useState<WartaFormState>({
    editionNumber: `No. ${warta.length + 49}`,
    dateISO: getTodayISO(),
    liturgicalSunday: MASA_CONFIG[activeMasa].heroLabel,
    highlightsText: '',
    pelayananInfo: 'Sekretariat melayani Selasa–Sabtu pukul 09.00–16.00 WIB.',
  });
  const [personForm, setPersonForm] = useState<PersonFormState>({
    name: '',
    group: 'Penatua',
    jabatan: '',
    bidang: '',
    periode: '2022–2027',
    bioQuote: '',
  });

  const roleInfo = ROLE_META[adminRole];
  const isAdminish = adminRole === 'super' || adminRole === 'sekretariat';
  const masaStyle = MASA_CONFIG[activeMasa];

  const showFlash = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3500);
  };

  const pendingQueue = useMemo(() => {
    const items: ReviewItemState[] = [];
    posts.forEach((p) => {
      if (p.status !== 'published') {
        items.push({
          kind: 'post',
          id: p.id,
          type: p.type,
          title: p.title,
          meta: `${p.author} · ${p.createdAtLabel}`,
          status: p.status === 'review' ? 'Menunggu tinjauan' : 'Draf',
          excerpt: p.excerpt,
        });
      }
    });
    warta.forEach((w) => {
      if (w.status !== 'published') {
        items.push({
          kind: 'warta',
          id: w.id,
          type: 'WARTA',
          title: `Warta Minggu, ${w.dateLong}`,
          meta: 'Sekretariat',
          status: w.status === 'review' ? 'Menunggu tinjauan' : 'Draf',
          excerpt: w.highlights[0] || w.liturgicalSunday,
        });
      }
    });
    announcements.forEach((a) => {
      if (a.status !== 'published') {
        items.push({
          kind: 'announcement',
          id: a.id,
          type: 'PENGUMUMAN',
          title: a.text.slice(0, 68) + (a.text.length > 68 ? '...' : ''),
          meta: `${a.author} · ${a.createdAtLabel}`,
          status: a.status === 'review' ? 'Menunggu tinjauan' : 'Draf',
          excerpt: a.text,
        });
      }
    });
    return items.filter((it) => {
      if (!searchQuery.trim()) return true;
      return (
        it.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        it.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [posts, warta, announcements, searchQuery]);

  const metrics = useMemo(() => {
    const reviewCount =
      posts.filter((p) => p.status === 'review').length +
      warta.filter((w) => w.status === 'review').length +
      announcements.filter((a) => a.status === 'review').length;
    const draftCount = posts.filter((p) => p.status === 'draft').length;
    const publishedCount =
      posts.filter((p) => p.status === 'published').length +
      warta.filter((w) => w.status === 'published').length;

    if (adminRole === 'super') {
      return [
        { label: 'Menunggu tinjauan', value: String(reviewCount), note: 'tulisan dan warta' },
        { label: 'Draf', value: String(draftCount), note: 'belum dikirim' },
        { label: 'Terbit bulan ini', value: String(publishedCount), note: 'tulisan dan warta' },
        { label: 'Pelayan aktif', value: String(people.filter((p) => !p.isHistorical).length), note: 'data tercatat' },
      ];
    }
    if (adminRole === 'sekretariat') {
      return [
        { label: 'Menunggu tinjauan', value: String(reviewCount), note: 'tulisan dan warta' },
        { label: 'Draf', value: String(draftCount), note: 'belum dikirim' },
        { label: 'Terbit bulan ini', value: String(publishedCount), note: 'tulisan dan warta' },
        { label: 'Ibadah pekan ini', value: String(occurrences.length), note: 'dari jadwal tetap' },
      ];
    }
    if (adminRole === 'editor') {
      return [
        { label: 'Draf saya', value: String(draftCount), note: 'belum dikirim' },
        { label: 'Menunggu tinjauan', value: String(posts.filter((p) => p.status === 'review').length), note: 'ada di Sekretariat' },
        { label: 'Terbit bulan ini', value: String(posts.filter((p) => p.status === 'published').length), note: 'tulisan jemaat' },
        { label: 'Aset media', value: String(media.length), note: `${media.filter((m) => !m.isPlaceholder).length} foto asli` },
      ];
    }
    const gpOccurrences = occurrences.filter((o) => o.name.toUpperCase().includes('GP'));
    const gpPeopleCount = people.filter(
      (p) => !p.isHistorical && (p.group === 'Pelkat' || p.bidang.toUpperCase().includes('GP'))
    ).length;
    return [
      { label: 'Ibadah GP pekan ini', value: String(gpOccurrences.length), note: gpOccurrences[0]?.time ? `${gpOccurrences[0].dow}, ${gpOccurrences[0].time}` : 'jadwal GP' },
      { label: 'Pengajuan saya', value: String(posts.filter((p) => p.unitCode.toLowerCase() === 'gp').length), note: 'unit Gerakan Pemuda' },
      { label: 'Pengurus GP', value: String(gpPeopleCount), note: 'orang tercatat' },
    ];
  }, [adminRole, posts, warta, announcements, occurrences, media, people]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = useMemo(
    () =>
      !normalizedQuery
        ? posts
        : posts.filter(
            (p) =>
              p.title.toLowerCase().includes(normalizedQuery) ||
              p.author.toLowerCase().includes(normalizedQuery) ||
              p.categoryTag.toLowerCase().includes(normalizedQuery)
          ),
    [posts, normalizedQuery]
  );
  const filteredDevotionals = useMemo(
    () =>
      !normalizedQuery
        ? devotionals
        : devotionals.filter(
            (d) =>
              d.title.toLowerCase().includes(normalizedQuery) ||
              d.author.toLowerCase().includes(normalizedQuery)
          ),
    [devotionals, normalizedQuery]
  );
  const filteredOccurrences = useMemo(
    () =>
      !normalizedQuery
        ? occurrences
        : occurrences.filter(
            (o) =>
              o.name.toLowerCase().includes(normalizedQuery) ||
              o.subtitle.toLowerCase().includes(normalizedQuery) ||
              o.place.toLowerCase().includes(normalizedQuery)
          ),
    [occurrences, normalizedQuery]
  );
  const filteredPeople = useMemo(
    () =>
      people.filter(
        (p) =>
          !p.isHistorical &&
          (!normalizedQuery ||
            p.name.toLowerCase().includes(normalizedQuery) ||
            p.jabatan.toLowerCase().includes(normalizedQuery) ||
            p.bidang.toLowerCase().includes(normalizedQuery))
      ),
    [people, normalizedQuery]
  );
  const filteredMedia = useMemo(
    () =>
      !normalizedQuery
        ? media
        : media.filter(
            (m) =>
              m.title.toLowerCase().includes(normalizedQuery) ||
              m.slotLabel.toLowerCase().includes(normalizedQuery) ||
              m.caption.toLowerCase().includes(normalizedQuery)
          ),
    [media, normalizedQuery]
  );
  const filteredInbox = useMemo(
    () =>
      !normalizedQuery
        ? inbox
        : inbox.filter(
            (i) =>
              i.subject.toLowerCase().includes(normalizedQuery) ||
              i.senderName.toLowerCase().includes(normalizedQuery) ||
              i.message.toLowerCase().includes(normalizedQuery)
          ),
    [inbox, normalizedQuery]
  );
  const filteredLogs = useMemo(
    () =>
      !normalizedQuery
        ? auditLogs
        : auditLogs.filter(
            (l) =>
              l.actor.toLowerCase().includes(normalizedQuery) ||
              l.action.toLowerCase().includes(normalizedQuery)
          ),
    [auditLogs, normalizedQuery]
  );

  const navItems: {
    id: AdminSection;
    group: string;
    label: string;
    icon: React.ReactNode;
    roles: AdminRole[];
    badge?: number;
  }[] = [
    { id: 'dasbor', group: '', label: 'Dasbor', icon: <LayoutDashboard className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat', 'editor', 'pelkat'] },
    {
      id: 'konten',
      group: 'KONTEN',
      label: adminRole === 'pelkat' ? 'Konten GP' : 'Berita, Warta & Renungan',
      icon: <FileText className="w-[18px] h-[18px]" />,
      roles: ['super', 'sekretariat', 'editor', 'pelkat'],
      badge: pendingQueue.length,
    },
    { id: 'media', group: 'KONTEN', label: 'Media & Placeholder', icon: <ImageIcon className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat', 'editor'] },
    { id: 'jadwal', group: 'JEMAAT', label: adminRole === 'pelkat' ? 'Jadwal GP' : 'Jadwal Ibadah', icon: <Calendar className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat', 'pelkat'] },
    { id: 'orang', group: 'JEMAAT', label: 'Presbiter & Pengurus', icon: <Users className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat', 'pelkat'] },
    { id: 'inbox', group: 'JEMAAT', label: 'Kotak Masuk Jemaat', icon: <Inbox className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat'], badge: inbox.filter((i) => i.status === 'baru').length },
    { id: 'log', group: 'SISTEM', label: 'Log Aktivitas', icon: <Clock className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat'] },
    { id: 'pengaturan', group: 'SISTEM', label: 'Pengaturan & Liturgi', icon: <Settings className="w-[18px] h-[18px]" />, roles: ['super', 'sekretariat'] },
  ];

  const visibleNav = navItems.filter((n) => n.roles.includes(adminRole));

  const statusChip = (status: string) => {
    if (status === 'Draf') return { bg: '#E6DDCB', fg: '#3B362F' };
    if (status === 'Menunggu tinjauan') return { bg: '#F3E2B3', fg: '#5C4308' };
    return { bg: '#D6E6DB', fg: '#1F4733' };
  };

  if (isSupabaseConfigured && (authLoading || !adminUser)) {
    return (
      <AdminLoginGate
        authLoading={authLoading}
        onExitAdmin={onExitAdmin}
        onSignIn={signInAdmin}
      />
    );
  }

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.bodyText.trim()) return;
    if (postForm.id) {
      updatePost(postForm.id, {
        title: postForm.title.trim(),
        type: postForm.type,
        categoryTag: postForm.categoryTag.trim() || 'KEGIATAN',
        excerpt: postForm.excerpt.trim() || postForm.bodyText.trim().slice(0, 110),
        bodyText: postForm.bodyText.trim(),
        status: isAdminish ? 'published' : 'review',
      });
      showFlash('Tulisan berhasil diperbarui.');
    } else {
      createPost({
        title: postForm.title.trim(),
        type: postForm.type,
        categoryTag: postForm.categoryTag.trim() || 'KEGIATAN',
        excerpt: postForm.excerpt.trim() || postForm.bodyText.trim().slice(0, 110),
        bodyText: postForm.bodyText.trim(),
        status: isAdminish ? 'published' : 'review',
        unitCode: adminRole === 'pelkat' ? 'gp' : 'majelis',
        author: adminUser?.displayName || roleInfo.name,
      });
      showFlash(
        isAdminish
          ? 'Tulisan diterbitkan dan langsung tampil di halaman publik.'
          : 'Pengajuan dikirim ke Sekretariat untuk ditinjau.'
      );
    }
    setPostForm({ title: '', type: 'BERITA', categoryTag: 'KEGIATAN', excerpt: '', bodyText: '' });
    setModalMode(null);
  };

  const handleSubmitAnn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annForm.text.trim()) return;
    createAnnouncement({
      whenLabel: annForm.whenLabel || 'PEKAN INI',
      text: annForm.text.trim(),
      status: isAdminish ? 'published' : 'review',
      unitCode: adminRole === 'pelkat' ? 'gp' : 'majelis',
      author: adminUser?.displayName || roleInfo.name,
    });
    setAnnForm({ whenLabel: 'PEKAN INI', text: '' });
    setModalMode(null);
    showFlash(isAdminish ? 'Pengumuman diterbitkan.' : 'Pengumuman diajukan untuk ditinjau.');
  };

  const handleSubmitDev = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devForm.title.trim() || !devForm.bodyText.trim()) return;
    createDevotional({
      dateISO: devForm.dateISO,
      title: devForm.title.trim(),
      author: devForm.author.trim() || roleInfo.name,
      authorRole: devForm.authorRole.trim() || 'Pelayan Firman',
      keyQuote: devForm.keyQuote.trim() || devForm.title.trim(),
      bodyText: devForm.bodyText.trim(),
      book: devForm.book.trim() || 'Mazmur',
      chapter: Number(devForm.chapter) || 1,
      verseStart: Number(devForm.verseStart) || 1,
      verseEnd: devForm.verseEnd.trim() ? Number(devForm.verseEnd) : undefined,
      closingPrayer: devForm.closingPrayer.trim() || 'Amin.',
      status: isAdminish ? 'published' : 'review',
    });
    setModalMode(null);
    showFlash('Renungan harian baru disimpan dan tersedia di halaman Renungan.');
  };

  const handleSubmitWarta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wartaForm.editionNumber.trim() || !wartaForm.highlightsText.trim()) return;
    createWarta({
      editionNumber: wartaForm.editionNumber.trim(),
      dateISO: wartaForm.dateISO,
      liturgicalSunday: wartaForm.liturgicalSunday.trim() || MASA_CONFIG[activeMasa].heroLabel,
      highlightsText: wartaForm.highlightsText.trim(),
      pelayananInfo: wartaForm.pelayananInfo.trim(),
      status: isAdminish ? 'published' : 'review',
    });
    setWartaForm({
      editionNumber: `No. ${warta.length + 50}`,
      dateISO: getTodayISO(),
      liturgicalSunday: MASA_CONFIG[activeMasa].heroLabel,
      highlightsText: '',
      pelayananInfo: 'Sekretariat melayani Selasa–Sabtu pukul 09.00–16.00 WIB.',
    });
    setModalMode(null);
    showFlash('Edisi Warta Jemaat berhasil ditambahkan.');
  };

  const handleSubmitPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personForm.name.trim() || !personForm.jabatan.trim()) return;
    if (personForm.id) {
      updatePerson(personForm.id, {
        name: personForm.name.trim(),
        group: personForm.group,
        jabatan: personForm.jabatan.trim(),
        bidang: personForm.bidang.trim() || 'Majelis Jemaat',
        periode: personForm.periode.trim() || '2022–2027',
        bioQuote: personForm.bioQuote.trim() || 'Melayani dengan sukacita dan kesetiaan.',
      });
      showFlash('Data pelayan berhasil diperbarui.');
    } else {
      addPerson({
        name: personForm.name.trim(),
        group: personForm.group,
        jabatan: personForm.jabatan.trim(),
        bidang: personForm.bidang.trim() || 'Majelis Jemaat',
        periode: personForm.periode.trim() || '2022–2027',
        bioQuote: personForm.bioQuote.trim() || 'Melayani dengan sukacita dan kesetiaan.',
      });
      showFlash('Data pelayan ditambahkan ke daftar.');
    }
    setPersonForm({ name: '', group: 'Penatua', jabatan: '', bidang: '', periode: '2022–2027', bioQuote: '' });
    setModalMode(null);
  };

  const handleMediaUpload = async (assetId: string, file: File | undefined) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      showFlash('Format gambar harus JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showFlash('Ukuran gambar maksimal 5 MB.');
      return;
    }
    await uploadMediaAsset(
      assetId,
      file,
      `Foto diunggah (${file.name})`,
      `Dokumentasi · ${adminUser?.displayName || roleInfo.name}`
    );
    showFlash('Foto berhasil diunggah dan menggantikan placeholder pada halaman publik.');
  };

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#1C1A17] flex flex-col lg:flex-row pb-24 lg:pb-0">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-[260px] shrink-0 bg-[#FBF8F2] border-r border-[#DDD5C6] px-3.5 py-5.5 min-h-screen">
        <div className="px-2.5 pb-5 flex items-center gap-2">
          <img src="/logo-mark.png" alt="" className="w-6 h-6 object-contain shrink-0" />
          <span className="font-display text-[24px] font-semibold tracking-[-0.01em]">Nehemia</span>
          <span className="text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">ADMIN</span>
        </div>

        <nav aria-label="Menu Admin" className="flex-1 space-y-5">
          {['', 'KONTEN', 'JEMAAT', 'SISTEM'].map((groupName) => {
            const items = visibleNav.filter((n) => n.group === groupName);
            if (items.length === 0) return null;
            return (
              <div key={groupName || 'main'} className="space-y-1">
                {groupName && (
                  <div className="px-3 pb-1 text-[11px] tracking-[0.16em] font-semibold text-[#615A50]">
                    {groupName}
                  </div>
                )}
                {items.map((item) => {
                  const active = section === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSection(item.id)}
                      className="w-full min-h-[42px] px-3 rounded-[10px] flex items-center gap-2.5 text-left text-[15px] cursor-pointer transition-colors"
                      style={
                        active
                          ? { backgroundColor: '#1C1A17', color: '#F3EEE4', fontWeight: 600 }
                          : { color: '#1C1A17', fontWeight: 500 }
                      }
                    >
                      {item.icon}
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span
                          className="text-[12px] font-semibold px-2 py-0.5 rounded-full tabular-nums"
                          style={
                            active
                              ? { backgroundColor: 'rgba(255,255,255,0.18)', color: '#F3EEE4' }
                              : { backgroundColor: '#E6DDCB', color: '#1C1A17' }
                          }
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#DDD5C6] px-2 flex items-center gap-3">
          <div
            className="w-9 h-9 bg-[#DCD1BC] flex items-center justify-center font-display font-semibold text-[13px] shrink-0"
            style={{ borderRadius: '18px 18px 4px 4px' }}
          >
            {roleInfo.short}
          </div>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold truncate">{adminUser?.displayName || roleInfo.greetingName}</div>
            <div className="text-[12px] text-[#615A50] truncate">{roleInfo.name}</div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-4 lg:py-6 max-w-6xl mx-auto w-full">
        <header className="lg:hidden flex items-center justify-between gap-3 pb-3">
          <button
            type="button"
            onClick={() => setMobileDrawer(!mobileDrawer)}
            aria-label="Menu admin"
            className="w-11 h-11 rounded-xl border border-[#D3C9B6] bg-[#FBF8F2] flex items-center justify-center cursor-pointer"
          >
            {mobileDrawer ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-1.5">
            <img src="/logo-mark.png" alt="" className="w-5 h-5 object-contain shrink-0" />
            <span className="font-display text-[22px] font-semibold">Nehemia</span>
            <span className="text-[11px] tracking-[0.16em] font-semibold text-[#615A50]">ADMIN</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExitAdmin}
              aria-label="Lihat situs publik"
              className="w-11 h-11 rounded-xl border border-[#D3C9B6] bg-[#FBF8F2] flex items-center justify-center cursor-pointer"
            >
              <Home className="w-4 h-4" />
            </button>
            <div
              className="w-10 h-10 bg-[#DCD1BC] flex items-center justify-center font-display font-semibold text-[13px]"
              style={{ borderRadius: '20px 20px 6px 6px' }}
            >
              {roleInfo.short}
            </div>
          </div>
        </header>

        <div className="hidden lg:flex items-center justify-between gap-4">
          <label className="flex-1 max-w-md flex items-center gap-2.5 min-h-[44px] px-3.5 border border-[#D3C9B6] rounded-[10px] bg-[#FBF8F2] text-[#615A50]">
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tulisan, orang, atau jadwal"
              className="flex-1 min-w-0 bg-transparent border-0 outline-0 text-[15px] text-[#1C1A17]"
            />
          </label>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#D3C9B6] bg-[#FBF8F2] font-semibold text-[14px] hover:border-[#1C1A17] cursor-pointer"
          >
            <span>Lihat situs publik</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* AUTH / RBAC BAR */}
        {adminUser ? (
          <div className="mt-3 lg:mt-4 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#FBF8F2] border border-[#DDD5C6]">
            <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
              <span className="px-2.5 py-1 rounded-full bg-[#1C1A17] text-[#F3EEE4] font-semibold">
                {roleInfo.name}
              </span>
              <span className="font-semibold text-[#1C1A17]">{adminUser.displayName}</span>
              <span className="text-[#615A50]">({adminUser.email})</span>
            </div>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[13px] font-semibold hover:border-[#1C1A17] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        ) : (
          <div className="mt-3 lg:mt-4 flex flex-wrap items-center gap-3">
            <span className="text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
              LIHAT SEBAGAI (DEMO)
            </span>
            <div role="group" aria-label="Peran demo" className="flex flex-wrap gap-1 p-1 bg-[#E6DDCB] rounded-xl">
              {([
                ['super', 'Super Admin'],
                ['sekretariat', 'Sekretariat'],
                ['editor', 'Editor'],
                ['pelkat', 'Pengurus GP'],
              ] as const).map(([k, label]) => {
                const on = adminRole === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAdminRole(k)}
                    className="min-h-[38px] px-3.5 rounded-[9px] text-[13px] font-semibold cursor-pointer transition-colors"
                    style={on ? { backgroundColor: '#1C1A17', color: '#F3EEE4' } : { backgroundColor: 'transparent', color: '#1C1A17' }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {savedNotice && (
          <div role="status" className="mt-4 p-3.5 rounded-xl bg-[#D6E6DB] text-[#1F4733] flex items-center gap-2.5 text-[14px] font-semibold">
            <Check className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        {section === 'dasbor' && (
          <>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-[32px] lg:text-[38px] font-medium tracking-[-0.02em] leading-[1.1]">
                  {getGreetingIndonesian()}, {adminUser?.displayName || roleInfo.greetingName}
                </h1>
                <div className="mt-1.5 text-[#615A50] text-[15px]">
                  {formatIndonesianDate(getTodayISO()).full}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#D3C9B6] rounded-full text-[13px] font-semibold bg-[#FBF8F2]/60">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{roleInfo.name} · {roleInfo.scope}</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setPostForm({ title: '', type: 'BERITA', categoryTag: 'KEGIATAN', excerpt: '', bodyText: '' });
                  setModalMode('post');
                }}
                className="min-h-[44px] px-4 rounded-xl font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
              >
                <Plus className="w-4 h-4" />
                <span>{adminRole === 'pelkat' ? 'Ajukan berita' : 'Tulisan baru'}</span>
              </button>
              {adminRole !== 'editor' && (
                <button
                  type="button"
                  onClick={() => setModalMode('announcement')}
                  className="min-h-[44px] px-4 rounded-xl border border-[#D3C9B6] bg-[#FBF8F2] font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Megaphone className="w-4 h-4" />
                  <span>Pengumuman</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setModalMode('devotional')}
                className="min-h-[44px] px-4 rounded-xl border border-[#D3C9B6] bg-[#FBF8F2] font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Renungan baru</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {metrics.map((m) => (
                <div key={m.label} className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-4 sm:p-5">
                  <div className="text-[14px] text-[#615A50] font-medium">{m.label}</div>
                  <div className="font-display text-[36px] font-medium leading-none mt-2 tabular-nums">{m.value}</div>
                  <div className="text-[13px] text-[#615A50] mt-1.5">{m.note}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6DDCB]">
                  <h2 className="font-display text-[22px] font-medium">
                    {adminRole === 'editor' ? 'Tulisan Saya' : adminRole === 'pelkat' ? 'Pengajuan Saya' : 'Perlu ditinjau'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSection('konten')}
                    className="text-[14px] font-semibold cursor-pointer"
                    style={{ color: masaStyle.safeText }}
                  >
                    Lihat semua
                  </button>
                </div>

                {pendingQueue.length === 0 ? (
                  <p className="py-6 text-[#615A50] text-[15px]">Tidak ada item yang menunggu tinjauan saat ini.</p>
                ) : (
                  <div className="divide-y divide-[#E6DDCB]">
                    {pendingQueue.map((q) => {
                      const chip = statusChip(q.status);
                      return (
                        <div key={q.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">{q.type}</span>
                              <span className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full" style={{ backgroundColor: chip.bg, color: chip.fg }}>
                                {q.status}
                              </span>
                            </div>
                            <div className="font-semibold text-[16px] mt-1">{q.title}</div>
                            <div className="text-[13px] text-[#615A50]">{q.meta}</div>
                          </div>
                          {isAdminish && (
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setReviewItem(q);
                                  setModalMode('review');
                                }}
                                className="min-h-[40px] px-3.5 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold cursor-pointer"
                              >
                                Tinjau
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  approveQueueItem(q.kind, q.id, adminUser?.displayName || roleInfo.name);
                                  showFlash(`"${q.title}" disetujui dan terbit di halaman publik.`);
                                }}
                                className="min-h-[40px] px-3.5 rounded-lg text-[13px] font-semibold cursor-pointer"
                                style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                              >
                                Setujui
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E6DDCB]">
                    <h2 className="font-display text-[20px] font-medium">Pekan ini</h2>
                    <button
                      type="button"
                      onClick={() => setSection('jadwal')}
                      className="text-[13px] font-semibold cursor-pointer"
                      style={{ color: masaStyle.safeText }}
                    >
                      Ubah
                    </button>
                  </div>
                  <div className="divide-y divide-[#E6DDCB]">
                    {occurrences
                      .filter((o) => (adminRole === 'pelkat' ? o.name === 'GP' : true))
                      .slice(0, 5)
                      .map((o) => (
                        <div key={o.id} className="py-2.5 flex items-center justify-between gap-2 text-[14px]">
                          <div>
                            <div className="font-semibold">{o.name}</div>
                            <div className="text-[12px] text-[#615A50]">
                              {o.dow} {o.dayNum} · {o.time}
                            </div>
                          </div>
                          {o.isCancelled && (
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F3E2B3] text-[#5C4308] font-semibold">
                              Libur
                            </span>
                          )}
                        </div>
                      ))}
                  </div>
                </div>

                {isAdminish && (
                  <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
                    <div className="flex items-center justify-between pb-3 border-b border-[#E6DDCB]">
                      <h2 className="font-display text-[20px] font-medium">Aktivitas terbaru</h2>
                      <button
                        type="button"
                        onClick={() => setSection('log')}
                        className="text-[13px] font-semibold cursor-pointer"
                        style={{ color: masaStyle.safeText }}
                      >
                        Semua
                      </button>
                    </div>
                    <div className="divide-y divide-[#E6DDCB] text-[13px]">
                      {auditLogs.slice(0, 4).map((l) => (
                        <div key={l.id} className="py-2.5">
                          <span className="font-semibold">{l.actor}</span> {l.action}
                          <div className="text-[12px] text-[#615A50] mt-0.5">{l.when}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {section === 'konten' && (
          <AdminContentTab
            posts={filteredPosts}
            warta={warta}
            devotionals={filteredDevotionals}
            isAdminish={isAdminish}
            roleName={adminUser?.displayName || roleInfo.name}
            masaStyle={masaStyle}
            statusChip={statusChip}
            onOpenNewPost={() => {
              setPostForm({ title: '', type: 'BERITA', categoryTag: 'KEGIATAN', excerpt: '', bodyText: '' });
              setModalMode('post');
            }}
            onOpenEditPost={(p: PostItem) => {
              setPostForm({
                id: p.id,
                title: p.title,
                type: p.type,
                categoryTag: p.categoryTag,
                excerpt: p.excerpt,
                bodyText: p.body.join('\n\n'),
              });
              setModalMode('post');
            }}
            onDeletePost={(p: PostItem) => {
              deletePost(p.id);
              showFlash(`"${p.title}" dihapus.`);
            }}
            onOpenNewDevotional={() => setModalMode('devotional')}
            onOpenNewWarta={() => setModalMode('warta')}
            onApprove={(kind, id, title) => {
              approveQueueItem(kind, id, adminUser?.displayName || roleInfo.name);
              showFlash(`"${title}" diterbitkan.`);
            }}
          />
        )}

        {section === 'jadwal' && (
          <AdminScheduleTab
            settings={settings}
            occurrences={filteredOccurrences}
            serviceRules={serviceRules}
            isAdminish={isAdminish}
            roleName={adminUser?.displayName || roleInfo.name}
            masaStyle={masaStyle}
            onUpdateNotice={(weeklyNotice) => updateSettings({ weeklyNotice }, adminUser?.displayName || roleInfo.name)}
            onUpdateOccurrence={(id, partial) => updateOccurrence(id, partial, adminUser?.displayName || roleInfo.name)}
            onUpdateRule={updateServiceRule}
            onFlash={showFlash}
          />
        )}

        {section === 'orang' && (
          <AdminPeopleTab
            people={filteredPeople}
            isAdminish={isAdminish}
            masaStyle={masaStyle}
            onOpenNewPerson={() => {
              setPersonForm({ name: '', group: 'Penatua', jabatan: '', bidang: '', periode: '2022–2027', bioQuote: '' });
              setModalMode('person');
            }}
            onOpenEditPerson={(p: Person) => {
              setPersonForm({
                id: p.id,
                name: p.name,
                group: p.group,
                jabatan: p.jabatan,
                bidang: p.bidang,
                periode: p.periode,
                bioQuote: p.bioQuote,
              });
              setModalMode('person');
            }}
            onDeletePerson={(p: Person) => {
              deletePerson(p.id);
              showFlash(`Data pelayan "${p.name}" dihapus.`);
            }}
          />
        )}

        {section === 'media' && (
          <AdminMediaTab media={filteredMedia} onUpload={(id, f) => void handleMediaUpload(id, f)} />
        )}

        {section === 'inbox' && (
          <AdminInboxTab
            inbox={filteredInbox}
            masaStyle={masaStyle}
            onMarkDone={(id) => {
              markInboxDone(id);
              showFlash('Pesan ditandai selesai ditindaklanjuti.');
            }}
          />
        )}

        {section === 'log' && <AdminLogTab auditLogs={filteredLogs} />}

        {section === 'pengaturan' && (
          <AdminSettingsTab
            activeMasa={activeMasa}
            settings={settings}
            roleName={adminUser?.displayName || roleInfo.name}
            onSetMasa={setActiveMasa}
            onUpdateSettings={updateSettings}
            onResetDemo={resetDemoStore}
            onFlash={showFlash}
          />
        )}
      </div>

      {/* MOBILE BOTTOM NAV FOR ADMIN */}
      <nav aria-label="Navigasi Admin Mobile" className="lg:hidden fixed bottom-3 left-3 right-3 z-40">
        <div className="bg-[#1C1A17] text-[#F3EEE4] rounded-[20px] px-2 py-2 flex items-center justify-around shadow-xl">
          {visibleNav.slice(0, 4).map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className="min-w-[56px] min-h-[44px] px-2 flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                style={{ opacity: active ? 1 : 0.6 }}
              >
                {item.icon}
                <span className="text-[11px] font-semibold truncate max-w-[68px]">
                  {item.id === 'konten' ? 'Konten' : item.id === 'jadwal' ? 'Jadwal' : item.id === 'orang' ? 'Orang' : item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      {mobileDrawer && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#1C1A17]/40" onClick={() => setMobileDrawer(false)}>
          <div className="w-72 h-full bg-[#FBF8F2] p-5 space-y-2 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-3 border-b border-[#DDD5C6]">
              <span className="font-display text-[22px] font-semibold">Menu Admin</span>
              <button
                type="button"
                onClick={() => setMobileDrawer(false)}
                aria-label="Tutup menu"
                className="w-10 h-10 rounded-full border border-[#D3C9B6] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {visibleNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileDrawer(false);
                }}
                className="w-full min-h-[44px] px-3 rounded-lg flex items-center gap-3 text-left font-medium"
                style={section === item.id ? { backgroundColor: '#1C1A17', color: '#F3EEE4' } : {}}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <AdminModals
        modalMode={modalMode}
        onClose={() => setModalMode(null)}
        isAdminish={isAdminish}
        masaStyle={masaStyle}
        postForm={postForm}
        setPostForm={setPostForm}
        onSubmitPost={handleSubmitPost}
        annForm={annForm}
        setAnnForm={setAnnForm}
        onSubmitAnnouncement={handleSubmitAnn}
        devForm={devForm}
        setDevForm={setDevForm}
        onSubmitDevotional={handleSubmitDev}
        wartaForm={wartaForm}
        setWartaForm={setWartaForm}
        onSubmitWarta={handleSubmitWarta}
        personForm={personForm}
        setPersonForm={setPersonForm}
        onSubmitPerson={handleSubmitPerson}
        reviewItem={reviewItem}
        onApproveReview={(item) => {
          approveQueueItem(item.kind, item.id, adminUser?.displayName || roleInfo.name);
          setModalMode(null);
          showFlash(`"${item.title}" disetujui dan diterbitkan.`);
        }}
      />
    </div>
  );
};
