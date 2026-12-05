# GPIB Nehemia Digital Experience & Design System Constitution v0.1

> *"The technology should feel invisible. The experience should feel intentional."*

---

## 01. Product Experience Vision

- **Nama Resmi:** GPIB Jemaat "Nehemia" — Cibogo, Bogor
- **Model Produk:** **Integrated Church OS (Dual Experience)**
  1. **Jemaat Experience (Publik, `#/beranda`, `#/ibadah`, `#/warta`, `#/renungan`, `#/lainnya`):** Ruang digital gereja yang hangat, tenang, sakral, dan mudah diakses lintas generasi (dari Pemuda/GP hingga Lansia/PKLU).
  2. **Pelayan & Sekretariat Experience (Admin, `#/admin`):** Ruang kerja operasional berbasis peran (`super`, `sekretariat`, `editor`, `pelkat`) dengan autentikasi Supabase Auth & Row Level Security.
- **Prinsip Utama:** Jangan membuat jemaat merasa sedang memakai aplikasi administrasi atau template SaaS. Teknologi (Supabase, PWA, Motion) bekerja senyap di belakang layar.

---

## 02. Brand & Visual Identity Direction

- **Arah Visual:** **80% Modern Sacred + 20% Contemporary Editorial + sentuhan Community Interaction**
  - **Modern Sacred:** Latar foto atmosferik ruang ibadah dengan cahaya hangat, *scrim gradient* gelap-espresso (`#1C1A17` / `#141210`), aksen emas/amber lembut (`var(--glow)`), dan kontras tinggi.
  - **Contemporary Editorial:** Tipografi serif berkarakter (`Fraunces`), pemisah garis tipis (`1px solid var(--color-line)`), angka tabular (`tabular-nums`), dan *whitespace* yang lega.
  - **Liturgical Seasonality (Sacred Indicator Only):** Palet utama UI bersifat **tetap (*Fixed Brand Palette*)** agar selalu harmonis dengan fotografi gereja sepanjang tahun. Warna 5 Masa Liturgi (`adven`, `biasa`, `natal`, `prapaska`, `pentakosta`) digunakan secara fokus sebagai **titik/penanda liturgi (`--liturgi-dot`)** di sebelah label musim (`● Adven`, `● Adven II`).

---

## 03. Design Tokens Specification

Semua warna, radius, elevasi, dan tipografi wajib merujuk pada token di `src/index.css` dan `src/utils/liturgy.ts` (dilarang mengarang warna atau radius acak per halaman):

| Token CSS | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--color-paper` | `#F3EEE4` | Latar kanvas utama (kertas hangat) |
| `--color-surface` | `#FBF8F2` | Permukaan kartu, modal, dan header |
| `--color-sacred-dark` | `#171512` | Blok gelap penuh-foto (*Hero* & *Kisah Kita*) |
| `--color-ink` | `#1C1A17` | Teks utama (kontras tinggi) |
| `--color-muted` | `#615A50` | Teks sekunder, label metadata |
| `--color-line` | `#DDD5C6` | Garis pemisah tipis (*hairline borders*) |
| `--color-stone` | `#D9CFBB` | Permukaan hangat sekunder / placeholder |
| `--aksen` | `#1C1A17` (*Fixed*) | Aksen tombol primer di atas latar terang |
| `--aksen-deep` | `#221E1A` (*Fixed*) | Dasar gelap-hangat untuk *layered card* (`Renungan`, `Warta`, `Arch`) |
| `--aksen-soft` | `rgba(28, 26, 23, 0.06)` | *Tint* lembut di atas latar `--color-paper` |
| `--aksen-border` | `rgba(226, 180, 120, 0.28)` | Garis tipis emas lembut pada kartu gelap |
| `--aksen-fg` | `#FBF8F2` (*Fixed*) | Teks di atas `--aksen` |
| `--glow` | `#E2B478` (*Fixed*) | Champagne Amber-Gold untuk CTA gelap, *ambient glow*, dan pill aktif `BottomNav` |
| `--liturgi-dot` | Dinamis per `[data-masa]` | Titik penanda warna liturgi di sebelah label musim (`● Adven II`, `● Masa Biasa`) |
| `--radius-card` | `16px` (`rounded-2xl`) | Kartu konten standar |
| `--radius-arch` | `110px 110px 10px 10px` | Lengkung khas arsitektur Nehemia |
| `--radius-pill` | `9999px` | Pill masa liturgi, filter, dan badge |

---

## 04. Typography & Iconography System

- **Display Serif:** `'Fraunces', Georgia, serif` — untuk judul hero, heading bagian, kutipan renungan, dan angka tanggal besar.
- **Body & UI Sans:** `'Instrument Sans', system-ui, sans-serif` — untuk teks bacaan (min. `17px` body di mobile), navigasi, form, dan metadata.
- **Numeric Discipline:** Gunakan `.tabular-nums` untuk jam ibadah, tanggal, dan metrik admin.
- **Ikonografi:** **Hanya `lucide-react`** (outline konsisten `strokeWidth={1.75–2}`). Dilarang mencampur paket ikon lain.

---

## 05. Component Architecture

1. **Full-Bleed Sacred Hero & Unified Atmospheric Header (`AtmosphericPageHeader`):** Seluruh halaman publik (`Beranda`, `Ibadah`, `Warta`, `Renungan`, `Lainnya`, `Presbiter`, `Sejarah`) dibuka dengan foto atmosferik bergradasi gelap-hangat (`linear-gradient(135deg, rgba(23,21,18,0.92) ...)`), *liturgical ambient glow*, dan tipografi `Fraunces`.
2. **Dark-Layered Liturgical Surface:** Kartu unggulan (`Renungan Hari Ini`, `Arch Card`, `Ibadah Berikutnya`) menggunakan gradasi `--aksen-deep` menuju `#171512` dengan `--aksen-border` dan *radial glow* `--glow` agar warna liturgi menyatu hangat, bukan blok warna solid datar.
3. **Editorial Cards & Lists:** Permukaan `--color-surface` dengan border `1px solid var(--color-line)`, bukan *drop-shadow* berat.
4. **Accessible Modal (`<Modal>`):** Wajib memakai komponen `Modal` bersama (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, tutup via `Escape` & klik backdrop).
5. **Media Slots (`MediaArch` & `public/images/`):** Mendukung foto asli dari Supabase Storage (`dataUrl`), dengan 6 aset atmosferik lokal sebagai *default* (`hero-sanctuary.jpg`, `ibadah-worship.jpg`, `fellowship-warm.jpg`, `renungan-morning.jpg`, `pelayan-fellowship.jpg`, `history-stone.jpg`).

---

## 06. Motion & Interaction Guidelines

- **Mesin Animasi:** `motion` (`motion/react`) — satu-satunya library animasi.
- **Global Accessibility:** `<MotionConfig reducedMotion="user">` membungkus root aplikasi, selaras dengan `@media (prefers-reduced-motion: reduce)` di `src/index.css`.
- **Pola Gerak yang Diizinkan (*Purposeful Motion*):**
  - *SacredReveal:* Fade + translateY halus (`14px -> 0`, durasi `0.55s`, easing `[0.22, 1, 0.36, 1]`) untuk blok konten & judul.
  - *PageTransition:* Transisi halus antar tab publik (`opacity` + `y: 8px -> 0`, `0.24s`).
  - *Shared Tab Indicator:* `layoutId` pada pill/indikator navigasi aktif.
  - *Subtle Parallax / Scale:* Pada foto latar Hero/Kisah Kita (sangat lembut, tidak membuat pusing).
- **Rive Slot (Opsional Masa Depan):** Disiapkan sebagai slot opsional apabila kelak tersedia aset `.riv` khusus untuk *onboarding* atau *empty state*.

---

## 07. Mobile Navigation & App Shell

- **Mobile-First:** Navigasi bawah mengambang (`BottomNav`) 5 tab utama (`Beranda`, `Ibadah`, `Warta`, `Renungan`, `Lainnya`) dengan target sentuh minimal `44x44px` dan `pb-safe` untuk iOS.
- **Desktop:** Header atas bersih dengan branding `Nehemia GPIB`, 5 tautan utama, dan akses `Panel Admin`.
- **Routing:** Hash routing (`#/beranda`, `#/ibadah`, `#/warta`, `#/renungan`, `#/lainnya/...`, `#/admin`) dengan `React.lazy` per halaman.

---

## 08. Responsive & Accessibility Standards

- **Kontras:** Minimal WCAG AA (`>= 4.5:1` untuk teks normal, `>= 3:1` untuk teks besar).
- **Lansia-Friendly:** Ukuran teks dasar `17px`, tombol minimal `44–48px`, mode baca Renungan 3 ukuran (`S`/`M`/`L`) dan 3 tema (`Terang`/`Sepia`/`Malam`).
- **Semantik:** `aria-current="page"`, `aria-pressed`, `aria-expanded`, `role="status"`, dan label terhubung `htmlFor`/`id`.

---

## 09. AI Design Governance

1. Dilarang membuat palet warna baru di luar token CSS & 5 Masa Liturgi.
2. Dilarang memakai gaya dashboard SaaS generik (neon glow, kartu penuh shadow berat, font sistem acak) pada halaman publik.
3. Setiap komponen modal, tombol, atau kartu baru wajib menggunakan primitif bersama di `src/components/`.
4. Setiap animasi baru wajib melewati wrapper di `src/components/MotionPrimitives.tsx`.

---

## 10. Implementation Blueprint

- **Arsitektur Tetap:** Vite + React 19 + TypeScript + Tailwind CSS v4 + Supabase (PostgreSQL, Auth, RLS, Storage di Docker) + `vite-plugin-pwa`.
- **Fase Implementasi Visual v0.1:**
  1. Sentralisasi token & utilitas di `src/index.css`.
  2. Pemasangan `motion` + pembuatan `src/components/MotionPrimitives.tsx`.
  3. Penambahan aset foto atmosferik gereja di `public/images/` sebagai default *Modern Sacred*.
  4. Peningkatan Hero Beranda, section *Kisah Kita*, *Warta*, dan transisi antar-halaman.

