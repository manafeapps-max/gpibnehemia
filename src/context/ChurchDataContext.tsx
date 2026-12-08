import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_DEVOTIONALS,
  INITIAL_HISTORY_ERAS,
  INITIAL_INBOX,
  INITIAL_MEDIA,
  INITIAL_OCCURRENCES,
  INITIAL_PEOPLE,
  INITIAL_POSTS,
  INITIAL_SERVICE_RULES,
  INITIAL_SETTINGS,
  INITIAL_UNITS,
  INITIAL_WARTA,
} from '../data/initialData';
import {
  mapAnnouncementFromDb,
  mapAuditFromDb,
  mapDevotionalFromDb,
  mapEraFromDb,
  mapInboxFromDb,
  mapMediaFromDb,
  mapOccurrenceFromDb,
  mapPersonFromDb,
  mapPostFromDb,
  mapServiceRuleFromDb,
  mapSettingsFromDb,
  mapSettingsToDb,
  mapUnitFromDb,
  mapWartaFromDb,
} from '../lib/churchMappers';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  AdminRole,
  Announcement,
  AuditLogEntry,
  ChurchSettings,
  Devotional,
  HistoryEra,
  InboxSubmission,
  MasaLiturgi,
  MediaAsset,
  OrganizationUnit,
  Person,
  PostItem,
  ReaderPrefs,
  ServiceOccurrence,
  ServiceRule,
  WartaEdition,
} from '../types/church';
import { detectMasaFromDate, generateRollingOccurrences, MASA_CONFIG } from '../utils/liturgy';

const STORAGE_KEY = 'gpib_nehemia_store_v2';
const PREFS_KEY = 'gpib_nehemia_reader_prefs_v1';
const REMINDERS_KEY = 'gpib_nehemia_reminders_v1';
const OFFLINE_DEVOTIONALS_KEY = 'gpib_nehemia_offline_devotionals_v1';

export interface AdminUserProfile {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  unitCode?: string | null;
}

interface StoreState {
  settings: ChurchSettings;
  serviceRules: ServiceRule[];
  occurrences: ServiceOccurrence[];
  devotionals: Devotional[];
  posts: PostItem[];
  announcements: Announcement[];
  warta: WartaEdition[];
  people: Person[];
  units: OrganizationUnit[];
  eras: HistoryEra[];
  media: MediaAsset[];
  auditLogs: AuditLogEntry[];
  inbox: InboxSubmission[];
}

const DEFAULT_STORE: StoreState = {
  settings: INITIAL_SETTINGS,
  serviceRules: INITIAL_SERVICE_RULES,
  occurrences: INITIAL_OCCURRENCES,
  devotionals: INITIAL_DEVOTIONALS,
  posts: INITIAL_POSTS,
  announcements: INITIAL_ANNOUNCEMENTS,
  warta: INITIAL_WARTA,
  people: INITIAL_PEOPLE,
  units: INITIAL_UNITS,
  eras: INITIAL_HISTORY_ERAS,
  media: INITIAL_MEDIA,
  auditLogs: INITIAL_AUDIT_LOGS,
  inbox: INITIAL_INBOX,
};

interface ChurchContextValue extends StoreState {
  activeMasa: MasaLiturgi;
  readerPrefs: ReaderPrefs;
  reminders: Record<string, boolean>;
  savedOfflineIds: string[];
  adminRole: AdminRole;
  adminUser: AdminUserProfile | null;
  authLoading: boolean;
  dataSource: 'supabase' | 'local';
  setAdminRole: (role: AdminRole) => void;
  signInAdmin: (email: string, password: string) => Promise<{ error: string | null }>;
  signOutAdmin: () => Promise<void>;
  refreshData: () => Promise<void>;
  setReaderPrefs: (prefs: ReaderPrefs) => void;
  toggleReminder: (occurrenceId: string) => void;
  saveDevotionalOffline: (devotional: Devotional) => void;
  setActiveMasa: (masa: MasaLiturgi, auto?: boolean) => void;
  updateSettings: (partial: Partial<ChurchSettings>, actorName?: string) => void;
  approveQueueItem: (kind: 'post' | 'warta' | 'announcement', id: string, actorName?: string) => void;
  createPost: (input: {
    title: string;
    type: 'BERITA' | 'ARTIKEL';
    categoryTag: string;
    excerpt: string;
    bodyText: string;
    status: 'draft' | 'review' | 'published';
    unitCode: string;
    author: string;
  }) => void;
  updatePost: (
    id: string,
    input: {
      title: string;
      type: 'BERITA' | 'ARTIKEL';
      categoryTag: string;
      excerpt: string;
      bodyText: string;
      status: 'draft' | 'review' | 'published';
    }
  ) => void;
  deletePost: (id: string) => void;
  createWarta: (input: {
    editionNumber: string;
    dateISO: string;
    liturgicalSunday: string;
    highlightsText: string;
    pelayananInfo: string;
    status: 'draft' | 'review' | 'published';
  }) => void;
  createAnnouncement: (input: {
    whenLabel: string;
    text: string;
    status: 'review' | 'published';
    unitCode: string;
    author: string;
  }) => void;
  createDevotional: (input: {
    dateISO: string;
    title: string;
    author: string;
    authorRole: string;
    keyQuote: string;
    bodyText: string;
    book: string;
    chapter: number;
    verseStart: number;
    verseEnd?: number;
    closingPrayer: string;
    status: 'draft' | 'review' | 'published';
  }) => void;
  updateOccurrence: (id: string, partial: Partial<ServiceOccurrence>, actorName?: string) => void;
  updateServiceRule: (id: string, partial: Partial<ServiceRule>) => void;
  addPerson: (input: {
    name: string;
    group: Person['group'];
    jabatan: string;
    bidang: string;
    periode: string;
    bioQuote: string;
  }) => void;
  updatePerson: (
    id: string,
    input: {
      name: string;
      group: Person['group'];
      jabatan: string;
      bidang: string;
      periode: string;
      bioQuote: string;
    }
  ) => void;
  deletePerson: (id: string) => void;
  replaceMediaAsset: (id: string, dataUrl: string, caption: string, credit: string) => void;
  uploadMediaAsset: (id: string, file: File, caption: string, credit: string) => Promise<void>;
  submitInbox: (input: Omit<InboxSubmission, 'id' | 'createdAt' | 'status'>) => void;
  markInboxDone: (id: string) => void;
  resetDemoStore: () => void;
}

const ChurchDataContext = createContext<ChurchContextValue | null>(null);

export const ChurchDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<StoreState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_STORE, ...JSON.parse(raw) };
      }
    } catch {
      // Fallback to initial data
    }
    return DEFAULT_STORE;
  });

  const [readerPrefs, setReaderPrefsState] = useState<ReaderPrefs>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { size: 'm', theme: 'terang' };
  });

  const [reminders, setReminders] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(REMINDERS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { 'occ-pt': true };
  });

  const [savedOfflineIds, setSavedOfflineIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(OFFLINE_DEVOTIONALS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, Devotional>;
        return Object.keys(parsed);
      }
    } catch {
      // ignore
    }
    return ['dev-2026-12-05'];
  });

  const [adminRole, setAdminRole] = useState<AdminRole>('sekretariat');
  const [adminUser, setAdminUser] = useState<AdminUserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>('local');

  const activeMasa: MasaLiturgi = store.settings.autoDetectMasa
    ? detectMasaFromDate(new Date())
    : store.settings.activeMasa;

  // Sync data-masa attribute and theme-color meta tag on root document
  useEffect(() => {
    document.documentElement.setAttribute('data-masa', activeMasa);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', MASA_CONFIG[activeMasa].aksen);
    }
  }, [activeMasa]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota error
    }
  }, [store]);

  const loadAdminProfile = useCallback(async (userId: string) => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('admin_profiles')
      .select('id, email, display_name, role, unit_code')
      .eq('id', userId)
      .maybeSingle();
    if (error || !data) return null;
    return {
      id: data.id,
      email: data.email,
      displayName: data.display_name,
      role: data.role as AdminRole,
      unitCode: data.unit_code,
    } satisfies AdminUserProfile;
  }, []);

  const refreshData = useCallback(async (includeAdminTables = false) => {
    if (!supabase) return;
    try {
      const publicQueries = [
        supabase.from('church_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('service_rules').select('*').order('sort_order', { ascending: true }),
        supabase.from('service_occurrences').select('*').order('date_iso', { ascending: true }),
        supabase.from('devotionals').select('*').order('date_iso', { ascending: true }),
        supabase.from('posts').select('*').order('created_at', { ascending: false }),
        supabase.from('announcements').select('*').order('created_at', { ascending: false }),
        supabase.from('warta_editions').select('*').order('date_iso', { ascending: false }),
        supabase.from('people').select('*').order('sort_order', { ascending: true }),
        supabase.from('organization_units').select('*').order('sort_order', { ascending: true }),
        supabase.from('history_eras').select('*').order('sort_order', { ascending: true }),
        supabase.from('media_assets').select('*'),
      ] as const;

      const [
        settingsRes,
        rulesRes,
        occRes,
        devRes,
        postsRes,
        annRes,
        wartaRes,
        peopleRes,
        unitsRes,
        erasRes,
        mediaRes,
      ] = await Promise.all(publicQueries);

      const [auditRes, inboxRes] = includeAdminTables
        ? await Promise.all([
            supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(30),
            supabase.from('inbox_submissions').select('*').order('created_at', { ascending: false }),
          ])
        : [null, null];

      if (settingsRes.error) {
        return;
      }

      setStore((prev) => ({
        settings: settingsRes.data ? mapSettingsFromDb(settingsRes.data) : prev.settings,
        serviceRules: rulesRes.data ? rulesRes.data.map(mapServiceRuleFromDb) : prev.serviceRules,
        occurrences: occRes.data ? occRes.data.map(mapOccurrenceFromDb) : prev.occurrences,
        devotionals: devRes.data ? devRes.data.map(mapDevotionalFromDb) : prev.devotionals,
        posts: postsRes.data ? postsRes.data.map(mapPostFromDb) : prev.posts,
        announcements: annRes.data ? annRes.data.map(mapAnnouncementFromDb) : prev.announcements,
        warta: wartaRes.data ? wartaRes.data.map(mapWartaFromDb) : prev.warta,
        people: peopleRes.data ? peopleRes.data.map(mapPersonFromDb) : prev.people,
        units: unitsRes.data ? unitsRes.data.map(mapUnitFromDb) : prev.units,
        eras: erasRes.data ? erasRes.data.map(mapEraFromDb) : prev.eras,
        media: mediaRes.data ? mediaRes.data.map(mapMediaFromDb) : prev.media,
        auditLogs: auditRes && !auditRes.error && auditRes.data ? auditRes.data.map(mapAuditFromDb) : prev.auditLogs,
        inbox: inboxRes && !inboxRes.error && inboxRes.data ? inboxRes.data.map(mapInboxFromDb) : prev.inbox,
      }));
      setDataSource('supabase');
    } catch {
      // Keep cached / local store when offline
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      let hasProfile = false;
      if (session?.user) {
        const profile = await loadAdminProfile(session.user.id);
        if (mounted && profile) {
          setAdminUser(profile);
          setAdminRole(profile.role);
          hasProfile = true;
        }
      }
      if (mounted) {
        setAuthLoading(false);
        void refreshData(hasProfile);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      let hasProfile = false;
      if (session?.user) {
        const profile = await loadAdminProfile(session.user.id);
        if (mounted) {
          setAdminUser(profile);
          if (profile) {
            setAdminRole(profile.role);
            hasProfile = true;
          }
        }
      } else {
        setAdminUser(null);
      }
      void refreshData(hasProfile);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [loadAdminProfile, refreshData]);

  const signInAdmin = async (email: string, password: string) => {
    if (!supabase) {
      return { error: 'Supabase belum dikonfigurasi pada environment ini.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: error.message };
    }
    if (data.user) {
      const profile = await loadAdminProfile(data.user.id);
      if (!profile) {
        await supabase.auth.signOut();
        return { error: 'Akun ini belum terdaftar pada tabel admin_profiles.' };
      }
      setAdminUser(profile);
      setAdminRole(profile.role);
      await refreshData(true);
    }
    return { error: null };
  };

  const signOutAdmin = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAdminUser(null);
  };

  const setReaderPrefs = (prefs: ReaderPrefs) => {
    setReaderPrefsState(prefs);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  };

  const toggleReminder = (occurrenceId: string) => {
    setReminders((prev) => {
      const next = { ...prev, [occurrenceId]: !prev[occurrenceId] };
      try {
        localStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveDevotionalOffline = (devotional: Devotional) => {
    try {
      const raw = localStorage.getItem(OFFLINE_DEVOTIONALS_KEY);
      const map: Record<string, Devotional> = raw ? JSON.parse(raw) : {};
      map[devotional.id] = devotional;
      localStorage.setItem(OFFLINE_DEVOTIONALS_KEY, JSON.stringify(map));
      setSavedOfflineIds(Object.keys(map));
    } catch {
      // ignore
    }
  };

  const appendAudit = (
    logs: AuditLogEntry[],
    action: string,
    actor = adminUser?.displayName || 'Pengurus Aktif',
    role: AdminRole = adminUser?.role || adminRole
  ): AuditLogEntry[] => {
    const entry: AuditLogEntry = {
      id: `log-${Date.now()}`,
      actor,
      role,
      action,
      when: 'Baru saja',
    };
    if (supabase && adminUser) {
      void supabase.from('audit_logs').insert({
        id: entry.id,
        actor: entry.actor,
        role: entry.role,
        action: entry.action,
        when_label: entry.when,
      });
    }
    return [entry, ...logs].slice(0, 30);
  };

  const setActiveMasa = (masa: MasaLiturgi, auto = false) => {
    setStore((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        activeMasa: masa,
        autoDetectMasa: auto,
      },
      auditLogs: appendAudit(
        prev.auditLogs,
        auto
          ? 'mengaktifkan deteksi otomatis masa liturgi'
          : `mengubah masa liturgi ke ${MASA_CONFIG[masa].label}`
      ),
    }));
    if (supabase && adminUser) {
      void supabase
        .from('church_settings')
        .update({ active_masa: masa, auto_detect_masa: auto, updated_at: new Date().toISOString() })
        .eq('id', 1);
    }
  };

  const updateSettings = (partial: Partial<ChurchSettings>, actorName = adminUser?.displayName || 'Sekretariat') => {
    setStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
      auditLogs: appendAudit(prev.auditLogs, 'memperbarui pengaturan jemaat', actorName),
    }));
    if (supabase && adminUser) {
      void supabase
        .from('church_settings')
        .update({ ...mapSettingsToDb(partial), updated_at: new Date().toISOString() })
        .eq('id', 1);
    }
  };

  const approveQueueItem = (
    kind: 'post' | 'warta' | 'announcement',
    id: string,
    actorName = adminUser?.displayName || 'Sekretariat'
  ) => {
    setStore((prev) => {
      if (kind === 'post') {
        const target = prev.posts.find((p) => p.id === id);
        return {
          ...prev,
          posts: prev.posts.map((p) => (p.id === id ? { ...p, status: 'published' } : p)),
          auditLogs: appendAudit(
            prev.auditLogs,
            `menyetujui dan menerbitkan "${target?.title || 'tulisan'}"`,
            actorName
          ),
        };
      }
      if (kind === 'warta') {
        const target = prev.warta.find((w) => w.id === id);
        return {
          ...prev,
          warta: prev.warta.map((w) => (w.id === id ? { ...w, status: 'published' } : w)),
          auditLogs: appendAudit(
            prev.auditLogs,
            `menerbitkan Warta Jemaat ${target?.dateLong || ''}`,
            actorName
          ),
        };
      }
      const target = prev.announcements.find((a) => a.id === id);
      return {
        ...prev,
        announcements: prev.announcements.map((a) => (a.id === id ? { ...a, status: 'published' } : a)),
        auditLogs: appendAudit(
          prev.auditLogs,
          `menerbitkan pengumuman "${target?.text.slice(0, 40) || ''}"`,
          actorName
        ),
      };
    });
    if (supabase && adminUser) {
      const table = kind === 'post' ? 'posts' : kind === 'warta' ? 'warta_editions' : 'announcements';
      void supabase.from(table).update({ status: 'published' }).eq('id', id);
    }
  };

  const createPost: ChurchContextValue['createPost'] = (input) => {
    const now = new Date();
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
    const newPost: PostItem = {
      id: `post-${Date.now()}`,
      type: input.type,
      category: input.type === 'ARTIKEL' ? 'artikel' : 'berita',
      categoryTag: input.categoryTag.toUpperCase(),
      dateISO: now.toISOString().slice(0, 10),
      dayNum: String(now.getDate()),
      monthShort: months[now.getMonth()],
      title: input.title,
      excerpt: input.excerpt,
      body: input.bodyText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      author: input.author,
      unitCode: input.unitCode,
      readMinutes: Math.max(2, Math.ceil(input.bodyText.split(/\s+/).length / 160)),
      status: input.status,
      tone: '#DCD1BC',
      createdAtLabel: 'Baru saja',
    };
    setStore((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
      auditLogs: appendAudit(
        prev.auditLogs,
        `menambahkan ${input.type.toLowerCase()} "${input.title}" (${input.status})`,
        input.author
      ),
    }));
    if (supabase && adminUser) {
      void supabase.from('posts').insert({
        id: newPost.id,
        type: newPost.type,
        category: newPost.category,
        category_tag: newPost.categoryTag,
        date_iso: newPost.dateISO,
        day_num: newPost.dayNum,
        month_short: newPost.monthShort,
        title: newPost.title,
        excerpt: newPost.excerpt,
        body: newPost.body,
        author: newPost.author,
        unit_code: newPost.unitCode,
        read_minutes: newPost.readMinutes,
        status: newPost.status,
        featured: false,
        tone: newPost.tone,
        created_at_label: newPost.createdAtLabel,
      });
    }
  };

  const updatePost: ChurchContextValue['updatePost'] = (id, input) => {
    const body = input.bodyText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const readMinutes = Math.max(2, Math.ceil(input.bodyText.split(/\s+/).length / 160));
    const category = input.type === 'ARTIKEL' ? 'artikel' : 'berita';
    setStore((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === id
          ? {
              ...p,
              title: input.title,
              type: input.type,
              category,
              categoryTag: input.categoryTag.toUpperCase(),
              excerpt: input.excerpt,
              body,
              readMinutes,
              status: input.status,
            }
          : p
      ),
      auditLogs: appendAudit(prev.auditLogs, `memperbarui tulisan "${input.title}"`),
    }));
    if (supabase && adminUser) {
      void supabase
        .from('posts')
        .update({
          title: input.title,
          type: input.type,
          category,
          category_tag: input.categoryTag.toUpperCase(),
          excerpt: input.excerpt,
          body,
          read_minutes: readMinutes,
          status: input.status,
        })
        .eq('id', id);
    }
  };

  const deletePost = (id: string) => {
    setStore((prev) => {
      const target = prev.posts.find((p) => p.id === id);
      return {
        ...prev,
        posts: prev.posts.filter((p) => p.id !== id),
        auditLogs: appendAudit(prev.auditLogs, `menghapus tulisan "${target?.title || id}"`),
      };
    });
    if (supabase && adminUser) {
      void supabase.from('posts').delete().eq('id', id);
    }
  };

  const createWarta: ChurchContextValue['createWarta'] = (input) => {
    const d = new Date(`${input.dateISO}T00:00:00`);
    const monthsLong = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    const monthsShort = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
    const dayNum = String(d.getDate());
    const monthLong = monthsLong[d.getMonth()];
    const monthShort = monthsShort[d.getMonth()];
    const dateLong = `${dayNum} ${monthLong} ${d.getFullYear()}`;
    const highlights = input.highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const edition: WartaEdition = {
      id: `warta-${input.dateISO}-${Date.now()}`,
      editionNumber: input.editionNumber,
      dateISO: input.dateISO,
      dateLong,
      dayNum,
      monthShort,
      monthLong,
      liturgicalSunday: input.liturgicalSunday,
      status: input.status,
      highlights,
      pelayananInfo: input.pelayananInfo,
      tataIbadah: store.warta[0]?.tataIbadah || [],
    };
    setStore((prev) => ({
      ...prev,
      warta: [edition, ...prev.warta],
      auditLogs: appendAudit(prev.auditLogs, `menambahkan Warta Jemaat ${edition.editionNumber} (${input.status})`),
    }));
    if (supabase && adminUser) {
      void supabase.from('warta_editions').insert({
        id: edition.id,
        edition_number: edition.editionNumber,
        date_iso: edition.dateISO,
        date_long: edition.dateLong,
        day_num: edition.dayNum,
        month_short: edition.monthShort,
        month_long: edition.monthLong,
        liturgical_sunday: edition.liturgicalSunday,
        status: edition.status,
        highlights: edition.highlights,
        pelayanan_info: edition.pelayananInfo,
        tata_ibadah: edition.tataIbadah,
      });
    }
  };

  const createAnnouncement: ChurchContextValue['createAnnouncement'] = (input) => {
    const item: Announcement = {
      id: `ann-${Date.now()}`,
      whenLabel: input.whenLabel.toUpperCase(),
      text: input.text,
      unitCode: input.unitCode,
      status: input.status,
      author: input.author,
      createdAtLabel: 'Baru saja',
    };
    setStore((prev) => ({
      ...prev,
      announcements: [item, ...prev.announcements],
      auditLogs: appendAudit(prev.auditLogs, `membuat pengumuman baru (${input.status})`, input.author),
    }));
    if (supabase && adminUser) {
      void supabase.from('announcements').insert({
        id: item.id,
        when_label: item.whenLabel,
        text: item.text,
        unit_code: item.unitCode,
        status: item.status,
        author: item.author,
        created_at_label: item.createdAtLabel,
      });
    }
  };

  const createDevotional: ChurchContextValue['createDevotional'] = (input) => {
    const d = new Date(`${input.dateISO}T00:00:00`);
    const daysShort = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];
    const daysFull = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const monthsFull = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    const paragraphs = input.bodyText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const dev: Devotional = {
      id: `dev-${input.dateISO}-${Date.now()}`,
      dateISO: input.dateISO,
      dateLabel: `${daysFull[d.getDay()]}, ${d.getDate()} ${monthsFull[d.getMonth()]}`,
      dayShort: daysShort[d.getDay()],
      dayNum: String(d.getDate()),
      title: input.title,
      author: input.author,
      authorRole: input.authorRole,
      readMinutes: Math.max(3, Math.ceil(input.bodyText.split(/\s+/).length / 150)),
      keyQuote: input.keyQuote,
      excerpt: paragraphs[0]?.slice(0, 120) || input.keyQuote,
      paragraphs,
      highlightedMidQuote: input.keyQuote,
      readings: [
        {
          label: 'Bacaan utama',
          book: input.book,
          chapter: input.chapter,
          verseStart: input.verseStart,
          verseEnd: input.verseEnd,
        },
      ],
      questions: [
        'Apa pesan utama firman yang menyapa hidup Anda hari ini?',
        'Langkah nyata apa yang dapat Anda lakukan bersama keluarga?',
      ],
      closingPrayer: input.closingPrayer,
      status: input.status,
    };
    setStore((prev) => ({
      ...prev,
      devotionals: [dev, ...prev.devotionals.filter((x) => x.dateISO !== input.dateISO)].sort((a, b) =>
        a.dateISO.localeCompare(b.dateISO)
      ),
      auditLogs: appendAudit(prev.auditLogs, `menyimpan renungan "${input.title}"`, input.author),
    }));
    if (supabase && adminUser) {
      void supabase.from('devotionals').insert({
        id: dev.id,
        date_iso: dev.dateISO,
        date_label: dev.dateLabel,
        day_short: dev.dayShort,
        day_num: dev.dayNum,
        title: dev.title,
        author: dev.author,
        author_role: dev.authorRole,
        read_minutes: dev.readMinutes,
        key_quote: dev.keyQuote,
        excerpt: dev.excerpt,
        paragraphs: dev.paragraphs,
        highlighted_mid_quote: dev.highlightedMidQuote,
        readings: dev.readings,
        questions: dev.questions,
        closing_prayer: dev.closingPrayer,
        status: dev.status,
      });
    }
  };

  const rollingOccurrences = useMemo(
    () => generateRollingOccurrences(store.serviceRules, store.occurrences),
    [store.serviceRules, store.occurrences]
  );

  const updateOccurrence = (
    id: string,
    partial: Partial<ServiceOccurrence>,
    actorName = adminUser?.displayName || 'Sekretariat'
  ) => {
    const existing = store.occurrences.find((o) => o.id === id);
    const base = existing || rollingOccurrences.find((o) => o.id === id);
    if (!base) return;

    const updated: ServiceOccurrence = { ...base, ...partial };

    setStore((prev) => {
      const hasExisting = prev.occurrences.some((o) => o.id === id);
      return {
        ...prev,
        occurrences: hasExisting
          ? prev.occurrences.map((o) => (o.id === id ? updated : o))
          : [...prev.occurrences, updated],
        auditLogs: appendAudit(
          prev.auditLogs,
          `memperbarui jadwal ${updated.name}`,
          actorName
        ),
      };
    });
    if (supabase && adminUser) {
      void supabase.from('service_occurrences').upsert({
        id: updated.id,
        rule_id: updated.ruleId,
        date_iso: updated.dateISO,
        dow: updated.dow,
        day_num: updated.dayNum,
        category: updated.category,
        time: updated.time,
        name: updated.name,
        subtitle: updated.subtitle,
        place: updated.place,
        is_highlighted: Boolean(updated.isHighlighted),
        is_cancelled: Boolean(updated.isCancelled),
        exception_note: updated.exceptionNote ?? null,
      });
    }
  };

  const addPerson: ChurchContextValue['addPerson'] = (input) => {
    const mono =
      input.group === 'Pendeta'
        ? 'Pdt'
        : input.group === 'Penatua'
        ? 'Pnt'
        : input.group === 'Diaken'
        ? 'Dkn'
        : input.group.slice(0, 3);
    const newPerson: Person = {
      id: `person-${Date.now()}`,
      name: input.name,
      group: input.group,
      roleLabel: input.group.toUpperCase(),
      jabatan: input.jabatan,
      periode: input.periode,
      bidang: input.bidang,
      mono,
      tone: '#E4DAC7',
      bioQuote: input.bioQuote,
      showPhotoPublic: true,
    };
    setStore((prev) => ({
      ...prev,
      people: [newPerson, ...prev.people],
      auditLogs: appendAudit(prev.auditLogs, `menambahkan data pelayan "${input.name}"`),
    }));
    if (supabase && adminUser) {
      void supabase.from('people').insert({
        id: newPerson.id,
        name: newPerson.name,
        group_name: newPerson.group,
        role_label: newPerson.roleLabel,
        jabatan: newPerson.jabatan,
        periode: newPerson.periode,
        bidang: newPerson.bidang,
        mono: newPerson.mono,
        tone: newPerson.tone,
        bio_quote: newPerson.bioQuote,
        is_historical: false,
        show_photo_public: true,
        sort_order: 0,
      });
    }
  };

  const updatePerson: ChurchContextValue['updatePerson'] = (id, input) => {
    const mono =
      input.group === 'Pendeta'
        ? 'Pdt'
        : input.group === 'Penatua'
        ? 'Pnt'
        : input.group === 'Diaken'
        ? 'Dkn'
        : input.group.slice(0, 3);
    setStore((prev) => ({
      ...prev,
      people: prev.people.map((p) =>
        p.id === id
          ? {
              ...p,
              name: input.name,
              group: input.group,
              roleLabel: input.group.toUpperCase(),
              jabatan: input.jabatan,
              bidang: input.bidang,
              periode: input.periode,
              bioQuote: input.bioQuote,
              mono,
            }
          : p
      ),
      auditLogs: appendAudit(prev.auditLogs, `memperbarui data pelayan "${input.name}"`),
    }));
    if (supabase && adminUser) {
      void supabase
        .from('people')
        .update({
          name: input.name,
          group_name: input.group,
          role_label: input.group.toUpperCase(),
          jabatan: input.jabatan,
          bidang: input.bidang,
          periode: input.periode,
          bio_quote: input.bioQuote,
          mono,
        })
        .eq('id', id);
    }
  };

  const deletePerson = (id: string) => {
    setStore((prev) => {
      const target = prev.people.find((p) => p.id === id);
      return {
        ...prev,
        people: prev.people.filter((p) => p.id !== id),
        auditLogs: appendAudit(prev.auditLogs, `menghapus data pelayan "${target?.name || id}"`),
      };
    });
    if (supabase && adminUser) {
      void supabase.from('people').delete().eq('id', id);
    }
  };

  const updateServiceRule: ChurchContextValue['updateServiceRule'] = (id, partial) => {
    setStore((prev) => ({
      ...prev,
      serviceRules: prev.serviceRules.map((r) => (r.id === id ? { ...r, ...partial } : r)),
      auditLogs: appendAudit(prev.auditLogs, 'memperbarui aturan jadwal tetap'),
    }));
    if (supabase && adminUser) {
      const patch: Record<string, unknown> = {};
      if (partial.time !== undefined) patch.time = partial.time;
      if (partial.place !== undefined) patch.place = partial.place;
      if (partial.pola !== undefined) patch.pola = partial.pola;
      void supabase.from('service_rules').update(patch).eq('id', id);
    }
  };

  const replaceMediaAsset = (id: string, dataUrl: string, caption: string, credit: string) => {
    setStore((prev) => ({
      ...prev,
      media: prev.media.map((m) =>
        m.id === id
          ? {
              ...m,
              isPlaceholder: false,
              dataUrl,
              caption,
              credit,
              uploadedAt: 'Baru saja diunggah',
            }
          : m
      ),
      auditLogs: appendAudit(prev.auditLogs, 'mengganti aset foto jemaat dengan foto asli'),
    }));
    if (supabase && adminUser) {
      void supabase
        .from('media_assets')
        .update({
          is_placeholder: false,
          data_url: dataUrl,
          caption,
          credit,
          uploaded_at: 'Baru saja diunggah',
        })
        .eq('id', id);
    }
  };

  const uploadMediaAsset = async (id: string, file: File, caption: string, credit: string) => {
    if (supabase && adminUser) {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const storagePath = `${id}/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('church-media')
        .upload(storagePath, file, { upsert: true, contentType: file.type });

      if (!uploadError) {
        const { data: urlData } = supabase.storage.from('church-media').getPublicUrl(storagePath);
        const publicUrl = urlData.publicUrl;
        setStore((prev) => ({
          ...prev,
          media: prev.media.map((m) =>
            m.id === id
              ? {
                  ...m,
                  isPlaceholder: false,
                  dataUrl: publicUrl,
                  caption,
                  credit,
                  uploadedAt: 'Baru saja diunggah',
                }
              : m
          ),
          auditLogs: appendAudit(prev.auditLogs, `mengunggah foto "${file.name}" ke Supabase Storage`),
        }));
        await supabase
          .from('media_assets')
          .update({
            is_placeholder: false,
            storage_path: storagePath,
            data_url: publicUrl,
            caption,
            credit,
            uploaded_at: 'Baru saja diunggah',
          })
          .eq('id', id);
        return;
      }
    }

    // Fallback to local FileReader when offline or storage unavailable
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        replaceMediaAsset(id, reader.result, caption, credit);
      }
    };
    reader.readAsDataURL(file);
  };

  const submitInbox: ChurchContextValue['submitInbox'] = (input) => {
    const item: InboxSubmission = {
      ...input,
      id: `inb-${Date.now()}`,
      createdAt: 'Baru saja',
      status: 'baru',
    };
    setStore((prev) => ({
      ...prev,
      inbox: [item, ...prev.inbox],
    }));
    if (supabase) {
      void supabase.from('inbox_submissions').insert({
        id: item.id,
        kind: item.kind,
        sender_name: item.senderName,
        contact_info: item.contactInfo,
        subject: item.subject,
        message: item.message,
        created_at_label: item.createdAt,
        status: 'baru',
      });
    }
  };

  const markInboxDone = (id: string) => {
    setStore((prev) => ({
      ...prev,
      inbox: prev.inbox.map((i) => (i.id === id ? { ...i, status: 'ditindaklanjuti' } : i)),
      auditLogs: appendAudit(prev.auditLogs, 'menindaklanjuti pesan masuk jemaat'),
    }));
    if (supabase && adminUser) {
      void supabase.from('inbox_submissions').update({ status: 'ditindaklanjuti' }).eq('id', id);
    }
  };

  const resetDemoStore = () => {
    localStorage.removeItem(STORAGE_KEY);
    setStore(DEFAULT_STORE);
    void refreshData();
  };

  return (
    <ChurchDataContext.Provider
      value={{
        ...store,
        occurrences: rollingOccurrences,
        activeMasa,
        readerPrefs,
        reminders,
        savedOfflineIds,
        adminRole: adminUser?.role || adminRole,
        adminUser,
        authLoading,
        dataSource,
        setAdminRole,
        signInAdmin,
        signOutAdmin,
        refreshData,
        setReaderPrefs,
        toggleReminder,
        saveDevotionalOffline,
        setActiveMasa,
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
        replaceMediaAsset,
        uploadMediaAsset,
        submitInbox,
        markInboxDone,
        resetDemoStore,
      }}
    >
      {children}
    </ChurchDataContext.Provider>
  );
};

export function useChurchData() {
  const ctx = useContext(ChurchDataContext);
  if (!ctx) throw new Error('useChurchData must be used inside ChurchDataProvider');
  return ctx;
}
