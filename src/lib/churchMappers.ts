import {
  Announcement,
  AuditLogEntry,
  ChurchSettings,
  Devotional,
  HistoryEra,
  InboxSubmission,
  MediaAsset,
  OrganizationUnit,
  Person,
  PostItem,
  ServiceOccurrence,
  ServiceRule,
  WartaEdition,
} from '../types/church';

/* eslint-disable @typescript-eslint/no-explicit-any */

export function mapSettingsFromDb(row: any): ChurchSettings {
  return {
    churchName: row.church_name,
    address: row.address,
    city: row.city,
    secretariatHours: row.secretariat_hours,
    secretariatPhone: row.secretariat_phone,
    secretariatEmail: row.secretariat_email,
    mapsQuery: row.maps_query,
    weeklyNotice: row.weekly_notice,
    activePeriodLabel: row.active_period_label,
    foundingYear: row.founding_year,
    familyCount: row.family_count,
    activeMasa: row.active_masa,
    autoDetectMasa: row.auto_detect_masa,
  };
}

export function mapSettingsToDb(partial: Partial<ChurchSettings>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (partial.churchName !== undefined) out.church_name = partial.churchName;
  if (partial.address !== undefined) out.address = partial.address;
  if (partial.city !== undefined) out.city = partial.city;
  if (partial.secretariatHours !== undefined) out.secretariat_hours = partial.secretariatHours;
  if (partial.secretariatPhone !== undefined) out.secretariat_phone = partial.secretariatPhone;
  if (partial.secretariatEmail !== undefined) out.secretariat_email = partial.secretariatEmail;
  if (partial.mapsQuery !== undefined) out.maps_query = partial.mapsQuery;
  if (partial.weeklyNotice !== undefined) out.weekly_notice = partial.weeklyNotice;
  if (partial.activePeriodLabel !== undefined) out.active_period_label = partial.activePeriodLabel;
  if (partial.foundingYear !== undefined) out.founding_year = partial.foundingYear;
  if (partial.familyCount !== undefined) out.family_count = partial.familyCount;
  if (partial.activeMasa !== undefined) out.active_masa = partial.activeMasa;
  if (partial.autoDetectMasa !== undefined) out.auto_detect_masa = partial.autoDetectMasa;
  return out;
}

export function mapServiceRuleFromDb(row: any): ServiceRule {
  return {
    id: row.id,
    abbr: row.abbr,
    name: row.name,
    fullName: row.full_name,
    category: row.category,
    dayOfWeek: row.day_of_week,
    dayLabel: row.day_label,
    pola: row.pola,
    time: row.time,
    place: row.place,
    unitCode: row.unit_code ?? undefined,
  };
}

export function mapOccurrenceFromDb(row: any): ServiceOccurrence {
  return {
    id: row.id,
    ruleId: row.rule_id,
    dateISO: row.date_iso,
    dow: row.dow,
    dayNum: row.day_num,
    category: row.category,
    time: row.time,
    name: row.name,
    subtitle: row.subtitle,
    place: row.place,
    isHighlighted: row.is_highlighted,
    isCancelled: row.is_cancelled,
    exceptionNote: row.exception_note ?? undefined,
  };
}

export function mapDevotionalFromDb(row: any): Devotional {
  return {
    id: row.id,
    dateISO: row.date_iso,
    dateLabel: row.date_label,
    dayShort: row.day_short,
    dayNum: row.day_num,
    title: row.title,
    author: row.author,
    authorRole: row.author_role,
    readMinutes: row.read_minutes,
    keyQuote: row.key_quote,
    excerpt: row.excerpt,
    paragraphs: row.paragraphs ?? [],
    highlightedMidQuote: row.highlighted_mid_quote,
    readings: row.readings ?? [],
    questions: row.questions ?? [],
    closingPrayer: row.closing_prayer,
    status: row.status,
  };
}

export function mapPostFromDb(row: any): PostItem {
  return {
    id: row.id,
    type: row.type,
    category: row.category,
    categoryTag: row.category_tag,
    dateISO: row.date_iso,
    dayNum: row.day_num,
    monthShort: row.month_short,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body ?? [],
    author: row.author,
    unitCode: row.unit_code,
    readMinutes: row.read_minutes,
    status: row.status,
    featured: row.featured,
    tone: row.tone,
    imageId: row.image_id ?? undefined,
    createdAtLabel: row.created_at_label,
  };
}

export function mapAnnouncementFromDb(row: any): Announcement {
  return {
    id: row.id,
    whenLabel: row.when_label,
    text: row.text,
    unitCode: row.unit_code,
    status: row.status,
    author: row.author,
    createdAtLabel: row.created_at_label,
  };
}

export function mapWartaFromDb(row: any): WartaEdition {
  return {
    id: row.id,
    editionNumber: row.edition_number,
    dateISO: row.date_iso,
    dateLong: row.date_long,
    dayNum: row.day_num,
    monthShort: row.month_short,
    monthLong: row.month_long,
    liturgicalSunday: row.liturgical_sunday,
    status: row.status,
    highlights: row.highlights ?? [],
    pelayananInfo: row.pelayanan_info,
    tataIbadah: row.tata_ibadah ?? [],
  };
}

export function mapPersonFromDb(row: any): Person {
  return {
    id: row.id,
    name: row.name,
    group: row.group_name,
    roleLabel: row.role_label,
    jabatan: row.jabatan,
    periode: row.periode,
    bidang: row.bidang,
    mono: row.mono,
    tone: row.tone,
    bioQuote: row.bio_quote,
    unitId: row.unit_id ?? undefined,
    isHistorical: row.is_historical,
    showPhotoPublic: row.show_photo_public,
  };
}

export function mapUnitFromDb(row: any): OrganizationUnit {
  return {
    id: row.id,
    type: row.type,
    abbr: row.abbr,
    fullName: row.full_name,
    chairName: row.chair_name,
    members: row.members ?? [],
  };
}

export function mapEraFromDb(row: any): HistoryEra {
  return {
    id: row.id,
    label: row.label,
    year: row.year,
    title: row.title,
    text: row.text,
    stoneCount: row.stone_count,
    imageId: row.image_id ?? undefined,
  };
}

export function mapMediaFromDb(row: any): MediaAsset {
  return {
    id: row.id,
    title: row.title,
    caption: row.caption,
    credit: row.credit,
    slotLabel: row.slot_label,
    isPlaceholder: row.is_placeholder,
    dataUrl: row.data_url ?? undefined,
    uploadedAt: row.uploaded_at,
  };
}

export function mapAuditFromDb(row: any): AuditLogEntry {
  return {
    id: row.id,
    actor: row.actor,
    role: row.role,
    action: row.action,
    when: row.when_label,
  };
}

export function mapInboxFromDb(row: any): InboxSubmission {
  return {
    id: row.id,
    kind: row.kind,
    senderName: row.sender_name,
    contactInfo: row.contact_info,
    subject: row.subject,
    message: row.message,
    createdAt: row.created_at_label,
    status: row.status,
  };
}

