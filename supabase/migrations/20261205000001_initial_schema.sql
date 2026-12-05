-- Initial schema, RLS policies, and Storage bucket for GPIB Jemaat Nehemia

-- 1. Admin profiles (RBAC)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null,
  role text not null check (role in ('super', 'sekretariat', 'editor', 'pelkat')),
  unit_code text,
  created_at timestamptz not null default now()
);

create or replace function public.current_admin_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.admin_profiles where id = auth.uid();
$$;

create or replace function public.current_admin_unit()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select unit_code from public.admin_profiles where id = auth.uid();
$$;

-- 2. Church settings (singleton)
create table if not exists public.church_settings (
  id int primary key default 1 check (id = 1),
  church_name text not null,
  address text not null,
  city text not null,
  secretariat_hours text not null,
  secretariat_phone text not null,
  secretariat_email text not null,
  maps_query text not null,
  weekly_notice text not null,
  active_period_label text not null,
  founding_year text not null,
  family_count int not null default 0,
  active_masa text not null check (active_masa in ('biasa', 'adven', 'natal', 'prapaska', 'pentakosta')),
  auto_detect_masa boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Service rules
create table if not exists public.service_rules (
  id text primary key,
  abbr text not null,
  name text not null,
  full_name text not null,
  category text not null check (category in ('raya', 'pelkat', 'keluarga')),
  day_of_week int not null check (day_of_week between 0 and 6),
  day_label text not null,
  pola text not null,
  time text not null,
  place text not null,
  unit_code text,
  sort_order int not null default 0
);

-- 4. Service occurrences
create table if not exists public.service_occurrences (
  id text primary key,
  rule_id text references public.service_rules(id) on delete set null,
  date_iso text not null,
  dow text not null,
  day_num text not null,
  category text not null check (category in ('raya', 'pelkat', 'keluarga')),
  time text not null,
  name text not null,
  subtitle text not null,
  place text not null,
  is_highlighted boolean not null default false,
  is_cancelled boolean not null default false,
  exception_note text
);

-- 5. Devotionals
create table if not exists public.devotionals (
  id text primary key,
  date_iso text not null,
  date_label text not null,
  day_short text not null,
  day_num text not null,
  title text not null,
  author text not null,
  author_role text not null,
  read_minutes int not null default 3,
  key_quote text not null,
  excerpt text not null,
  paragraphs jsonb not null default '[]'::jsonb,
  highlighted_mid_quote text not null,
  readings jsonb not null default '[]'::jsonb,
  questions jsonb not null default '[]'::jsonb,
  closing_prayer text not null,
  status text not null check (status in ('draft', 'review', 'published'))
);

-- 6. Posts (Berita & Artikel)
create table if not exists public.posts (
  id text primary key,
  type text not null check (type in ('BERITA', 'ARTIKEL')),
  category text not null check (category in ('berita', 'artikel')),
  category_tag text not null,
  date_iso text not null,
  day_num text not null,
  month_short text not null,
  title text not null,
  excerpt text not null,
  body jsonb not null default '[]'::jsonb,
  author text not null,
  unit_code text not null,
  read_minutes int not null default 3,
  status text not null check (status in ('draft', 'review', 'published')),
  featured boolean not null default false,
  tone text not null default '#DCD1BC',
  image_id text,
  created_at_label text not null default 'Baru saja',
  created_at timestamptz not null default now()
);

-- 7. Announcements
create table if not exists public.announcements (
  id text primary key,
  when_label text not null,
  text text not null,
  unit_code text not null,
  status text not null check (status in ('draft', 'review', 'published')),
  author text not null,
  created_at_label text not null default 'Baru saja',
  created_at timestamptz not null default now()
);

-- 8. Warta Editions
create table if not exists public.warta_editions (
  id text primary key,
  edition_number text not null,
  date_iso text not null,
  date_long text not null,
  day_num text not null,
  month_short text not null,
  month_long text not null,
  liturgical_sunday text not null,
  status text not null check (status in ('draft', 'review', 'published')),
  highlights jsonb not null default '[]'::jsonb,
  pelayanan_info text not null,
  tata_ibadah jsonb not null default '[]'::jsonb
);

-- 9. People (Presbiter & Pelayan)
create table if not exists public.people (
  id text primary key,
  name text not null,
  group_name text not null check (group_name in ('Pendeta', 'Penatua', 'Diaken', 'Pelkat', 'Komisi')),
  role_label text not null,
  jabatan text not null,
  periode text not null,
  bidang text not null,
  mono text not null,
  tone text not null default '#E4DAC7',
  bio_quote text not null,
  unit_id text,
  is_historical boolean not null default false,
  show_photo_public boolean not null default true,
  sort_order int not null default 0
);

-- 10. Organization Units (Pelkat & Komisi)
create table if not exists public.organization_units (
  id text primary key,
  type text not null check (type in ('pelkat', 'komisi')),
  abbr text not null,
  full_name text not null,
  chair_name text not null,
  members jsonb not null default '[]'::jsonb,
  sort_order int not null default 0
);

-- 11. History Eras
create table if not exists public.history_eras (
  id text primary key,
  label text not null,
  year text not null,
  title text not null,
  text text not null,
  stone_count int not null default 1,
  image_id text,
  sort_order int not null default 0
);

-- 12. Media Assets
create table if not exists public.media_assets (
  id text primary key,
  title text not null,
  caption text not null,
  credit text not null,
  slot_label text not null,
  is_placeholder boolean not null default true,
  storage_path text,
  data_url text,
  uploaded_at text not null default 'Slot siap diisi'
);

-- 13. Audit Logs
create table if not exists public.audit_logs (
  id text primary key,
  actor text not null,
  role text not null check (role in ('super', 'sekretariat', 'editor', 'pelkat')),
  action text not null,
  when_label text not null default 'Baru saja',
  created_at timestamptz not null default now()
);

-- 14. Inbox Submissions
create table if not exists public.inbox_submissions (
  id text primary key,
  kind text not null check (kind in ('doa', 'pelayanan', 'tulisan', 'sejarah')),
  sender_name text not null,
  contact_info text not null,
  subject text not null,
  message text not null,
  created_at_label text not null default 'Baru saja',
  status text not null default 'baru' check (status in ('baru', 'ditindaklanjuti')),
  created_at timestamptz not null default now()
);

-- Explicit schema & table grants (required when auto_expose_new_tables is disabled)
grant usage on schema public to anon, authenticated;

grant select on public.church_settings, public.service_rules, public.service_occurrences,
  public.devotionals, public.posts, public.announcements, public.warta_editions,
  public.people, public.organization_units, public.history_eras, public.media_assets
  to anon, authenticated;

grant insert on public.inbox_submissions to anon, authenticated;

grant select, insert, update, delete on
  public.admin_profiles, public.church_settings, public.service_rules, public.service_occurrences,
  public.devotionals, public.posts, public.announcements, public.warta_editions,
  public.people, public.organization_units, public.history_eras, public.media_assets,
  public.audit_logs, public.inbox_submissions
  to authenticated;

-- Enable RLS on all tables
alter table public.admin_profiles enable row level security;
alter table public.church_settings enable row level security;
alter table public.service_rules enable row level security;
alter table public.service_occurrences enable row level security;
alter table public.devotionals enable row level security;
alter table public.posts enable row level security;
alter table public.announcements enable row level security;
alter table public.warta_editions enable row level security;
alter table public.people enable row level security;
alter table public.organization_units enable row level security;
alter table public.history_eras enable row level security;
alter table public.media_assets enable row level security;
alter table public.audit_logs enable row level security;
alter table public.inbox_submissions enable row level security;

-- RLS: admin_profiles
create policy "admin_profiles_select_self_or_super" on public.admin_profiles
  for select to authenticated
  using (id = auth.uid() or public.current_admin_role() = 'super');

create policy "admin_profiles_manage_super" on public.admin_profiles
  for all to authenticated
  using (public.current_admin_role() = 'super')
  with check (public.current_admin_role() = 'super');

-- RLS: church_settings
create policy "church_settings_public_select" on public.church_settings
  for select to anon, authenticated using (true);

create policy "church_settings_admin_update" on public.church_settings
  for update to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

-- RLS: service_rules
create policy "service_rules_public_select" on public.service_rules
  for select to anon, authenticated using (true);

create policy "service_rules_admin_write" on public.service_rules
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

-- RLS: service_occurrences
create policy "service_occurrences_public_select" on public.service_occurrences
  for select to anon, authenticated using (true);

create policy "service_occurrences_admin_write" on public.service_occurrences
  for all to authenticated
  using (
    public.current_admin_role() in ('super', 'sekretariat')
    or (
      public.current_admin_role() = 'pelkat'
      and exists (
        select 1 from public.service_rules r
        where r.id = service_occurrences.rule_id
          and r.unit_code = public.current_admin_unit()
      )
    )
  )
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (
      public.current_admin_role() = 'pelkat'
      and exists (
        select 1 from public.service_rules r
        where r.id = service_occurrences.rule_id
          and r.unit_code = public.current_admin_unit()
      )
    )
  );

-- RLS: devotionals
create policy "devotionals_select" on public.devotionals
  for select to anon, authenticated
  using (status = 'published' or public.current_admin_role() is not null);

create policy "devotionals_insert" on public.devotionals
  for insert to authenticated
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'editor' and status in ('draft', 'review'))
  );

create policy "devotionals_update" on public.devotionals
  for update to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat', 'editor'))
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'editor' and status in ('draft', 'review'))
  );

-- RLS: posts
create policy "posts_select" on public.posts
  for select to anon, authenticated
  using (status = 'published' or public.current_admin_role() is not null);

create policy "posts_insert" on public.posts
  for insert to authenticated
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'editor' and status in ('draft', 'review'))
    or (public.current_admin_role() = 'pelkat' and status in ('draft', 'review') and unit_code = public.current_admin_unit())
  );

create policy "posts_update" on public.posts
  for update to authenticated
  using (
    public.current_admin_role() in ('super', 'sekretariat', 'editor')
    or (public.current_admin_role() = 'pelkat' and unit_code = public.current_admin_unit())
  )
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'editor' and status in ('draft', 'review'))
    or (public.current_admin_role() = 'pelkat' and status in ('draft', 'review') and unit_code = public.current_admin_unit())
  );

-- RLS: announcements
create policy "announcements_select" on public.announcements
  for select to anon, authenticated
  using (status = 'published' or public.current_admin_role() is not null);

create policy "announcements_insert" on public.announcements
  for insert to authenticated
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'pelkat' and status in ('draft', 'review') and unit_code = public.current_admin_unit())
  );

create policy "announcements_update" on public.announcements
  for update to authenticated
  using (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'pelkat' and unit_code = public.current_admin_unit())
  )
  with check (
    public.current_admin_role() in ('super', 'sekretariat')
    or (public.current_admin_role() = 'pelkat' and status in ('draft', 'review') and unit_code = public.current_admin_unit())
  );

-- RLS: warta_editions
create policy "warta_editions_select" on public.warta_editions
  for select to anon, authenticated
  using (status = 'published' or public.current_admin_role() is not null);

create policy "warta_editions_admin_write" on public.warta_editions
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

-- RLS: people, organization_units, history_eras, media_assets
create policy "people_public_select" on public.people
  for select to anon, authenticated using (true);
create policy "people_admin_write" on public.people
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

create policy "organization_units_public_select" on public.organization_units
  for select to anon, authenticated using (true);
create policy "organization_units_admin_write" on public.organization_units
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

create policy "history_eras_public_select" on public.history_eras
  for select to anon, authenticated using (true);
create policy "history_eras_admin_write" on public.history_eras
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

create policy "media_assets_public_select" on public.media_assets
  for select to anon, authenticated using (true);
create policy "media_assets_admin_write" on public.media_assets
  for all to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat', 'editor'))
  with check (public.current_admin_role() in ('super', 'sekretariat', 'editor'));

-- RLS: audit_logs
create policy "audit_logs_admin_select" on public.audit_logs
  for select to authenticated
  using (public.current_admin_role() is not null);
create policy "audit_logs_admin_insert" on public.audit_logs
  for insert to authenticated
  with check (public.current_admin_role() is not null);

-- RLS: inbox_submissions
create policy "inbox_public_insert" on public.inbox_submissions
  for insert to anon, authenticated
  with check (status = 'baru');
create policy "inbox_admin_select" on public.inbox_submissions
  for select to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'));
create policy "inbox_admin_update" on public.inbox_submissions
  for update to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'))
  with check (public.current_admin_role() in ('super', 'sekretariat'));

-- Storage bucket for church media
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'church-media',
  'church-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "church_media_public_read" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'church-media');

create policy "church_media_admin_upload" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'church-media'
    and public.current_admin_role() in ('super', 'sekretariat', 'editor')
  );

create policy "church_media_admin_update" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'church-media'
    and public.current_admin_role() in ('super', 'sekretariat', 'editor')
  );

create policy "church_media_admin_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'church-media'
    and public.current_admin_role() in ('super', 'sekretariat')
  );

