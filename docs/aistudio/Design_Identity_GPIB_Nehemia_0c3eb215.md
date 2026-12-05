# Design Identity: GPIB Nehemia

Dec 5, 2026 · @amanpro

Identitas visual dan perilaku antarmuka PWA GPIB Jemaat Nehemia: hangat seperti kertas dan batu, tegas seperti majalah, dan berganti warna mengikuti masa liturgi. Dokumen ini bersumber dari mockup delapan papan (v2) dan menjadi acuan token untuk Tailwind.

## 1. Prinsip

1. **Publik ekspresif, Admin sederhana.** Halaman publik boleh berani (angka raksasa, lengkung, serif). Admin menahan diri: padat, tenang, cepat diisi.
2. **Batu demi batu.** Konsep dari Nehemia 2:18: membangun bersama, sedikit demi sedikit. Muncul pada lengkung jendela, tekstur, dan tata kata.
3. **Dinamis oleh data.** Warna, label, dan hitungan hari berasal dari data, bukan diketik.
4. **Thumb-first dan ramah lansia.** Huruf besar, target sentuh lega, kontras terjaga.
5. **Gerak bermakna.** Hanya yang membantu orientasi, dan selalu menghormati pengaturan kurangi gerak.

## 2. Wordmark dan logo

Logo jemaat dan foto gedung belum ada. Sementara dipakai wordmark teks: "Nehemia" dalam Fraunces 600 (26 px) dengan "GPIB" kecil (12 px, jarak huruf lebar, abu hangat) di sampingnya. Logo GPIB resmi dipakai hanya setelah persetujuan majelis, tanpa dimodifikasi. Pada header terdapat penanda masa liturgi berbentuk pil dengan titik warna aksen.

## 3. Warna

**Warna dasar**

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `paper` | `#F3EEE4` | Latar halaman |
| `surface` | `#FBF8F2` | Kartu, panel |
| `ink` | `#1C1A17` | Teks utama, tombol sekunder |
| `muted` | `#615A50` | Teks sekunder (kontras 5,9 di atas `paper`) |
| `line` | `#DDD5C6` | Garis dan batas kartu |
| `stone` | `#D9CFBB` | Blok placeholder dan ilustrasi |

**Aksen mengikuti masa liturgi**

| Masa | Aksen | Teks di atas aksen | Cahaya (`glow`) |
| --- | --- | --- | --- |
| Biasa | `#2F5D46` | `#FBF8F2` | `#D9B76E` |
| Adven | `#33306B` | `#FBF8F2` | `#E2A86B` |
| Natal | `#B8913A` | `#1C1A17` | `#F3E2B3` |
| Pra-Paska | `#4A2B5E` | `#FBF8F2` | `#C99AA0` |
| Pentakosta | `#A22F28` | `#FBF8F2` | `#E8A06A` |

Aturan pemakaian:

- Aksen dipakai untuk hero, panel renungan, tombol utama, kartu unggulan, dan penanda masa. Selebihnya netral.
- Natal memakai teks gelap di atas emas, bukan putih.
- Emas `#B8913A` tidak dipakai sebagai warna teks di atas latar terang (kontras 2,5).
- Gradien hero berhenti di aksen pada 37% tinggi dari bawah agar kontras teks hero minimal 4,5:1 pada kelima masa.
- Admin memakai aksen yang sama dengan publik sebagai satu-satunya warna, sehingga tetap satu keluarga.

## 4. Tipografi

| Peran | Huruf | Ukuran dan sifat |
| --- | --- | --- |
| Angka hero | Fraunces 300 | 168 px, baris 0,95, jarak huruf -0,04 em |
| Nama bulan hero | Fraunces 500 | 30 px |
| Label masa hero | Fraunces miring | 20 px |
| Judul bagian | Fraunces 500 | 30 px |
| Judul kartu | Fraunces 600 | 24 sampai 28 px |
| Kutipan dan kalimat kunci | Fraunces miring 400 | 28 sampai 29 px, baris 1,25 |
| Isi | Instrument Sans | 17 px, baris 1,45 |
| Label atas (eyebrow) | Instrument Sans 600 | 12 px, huruf kapital, jarak 0,16 sampai 0,22 em |
| Keterangan | Instrument Sans | 13 sampai 15 px |

Renungan memakai huruf serif yang nyaman dibaca, dengan huruf awal paragraf pertama besar seperti majalah. Pembaca dapat mengubah ukuran huruf dan tema lewat tombol "Aa"; pilihan diingat di perangkat. Semua huruf tersedia di Google Fonts dan berlisensi SIL OFL.

## 5. Bentuk, jarak, dan komponen

- **Lengkung jendela** sebagai motif tanda tangan: hero berbentuk lengkung atas (radius 195 px pada atas, 14 px pada bawah, tinggi 470 px). Foto utama berita memakai lengkung yang sama dalam skala lebih kecil.
- **Kartu**: latar `surface`, garis `line`, radius 8 px. Kartu unggulan memakai warna aksen penuh.
- **Tombol**: tinggi minimal 48 px, radius 8 px. Utama berwarna aksen, sekunder berbingkai `ink`.
- **Pil**: radius penuh, untuk penanda masa, hitungan hari, dan filter.
- **Jarak**: padding halaman 20 px, jarak antar bagian 36 sampai 48 px, jarak antar kartu 10 px.
- **Ikon**: garis (stroke) sederhana, tidak ada emoji.
- **Navigasi bawah**: lima menu: Beranda, Ibadah, Warta, Renungan, Lainnya.
- **Carousel "Pekan ini"**: kartu bergeser mendatar dengan lebar bervariasi. Kartu ibadah terdekat berwarna aksen.
- **Blok bergelap**: panel renungan penuh warna aksen dengan kalimat kunci besar.

## 6. Foto dan ilustrasi

- Foto kegiatan diberi perlakuan konsisten (nada hangat atau duotone) agar foto berkualitas beragam tetap menyatu.
- Selama foto asli belum ada, tampil blok `stone` berlabel "FOTO KEGIATAN" dan ilustrasi garis. Placeholder ditandai di data dan digantikan otomatis saat aset diunggah.
- Jangan memakai logo atau foto gereja lain sebagai sample. Wajah anak-anak tidak ditonjolkan.

## 7. Suara dan bahasa

- Bahasa Indonesia yang hangat, sopan, dan lugas. Sapaan "Anda" untuk jemaat.
- Judul pendek dan puitis seperti "Batu demi batu, sampai hari ini." Isi tetap jelas dan praktis.
- Istilah gereja dipakai apa adanya: Presbiter, Pelkat, Warta Jemaat, Tata Ibadah.
- Hitungan waktu relatif ditulis wajar: "Hari ini", "Besok", "n hari lagi".
- Teks Alkitab tidak disalin ke dalam aplikasi: tampilkan referensi dan tautan "Baca di SABDA". Kalimat kunci besar berasal dari tulisan penulis renungan.

## 8. Gerak

- Scroll reveal ringan dan transisi halaman yang terasa seperti menyusun batu.
- Hitung mundur ibadah berikutnya dan kalimat kunci yang muncul tenang.
- Semua gerak dimatikan atau disederhanakan bila pengguna memilih kurangi gerak.

## 9. Aksesibilitas

- Target sentuh minimal 44 px (tombol utama 48 px).
- Kontras teks minimal 4,5:1 pada setiap masa liturgi, diuji per masa.
- Ukuran huruf renungan dapat diatur. Elemen interaktif memakai tombol dan tautan asli.
- Warna tidak menjadi satu-satunya penanda: label masa selalu tertulis.

## 10. Admin

Admin memakai tipografi dan palet yang sama, dengan lebih sedikit hiasan: dasbor padat, kartu ringkasan, antrean tinjauan dengan aksi Setujui dan Tinjau, dan versi HP dengan aksi cepat (Tulisan baru, Pengumuman, Atur jadwal, Tambah orang). Navigasi HP: Dasbor, Konten, Jadwal, Orang, Menu. Pemilih "Lihat sebagai" hanya untuk demo RBAC.

## 11. Penerapan di kode

1. Token di atas menjadi tema Tailwind dan variabel CSS: `--aksen`, `--aksen-fg`, `--glow`, diatur dari atribut masa liturgi pada elemen akar.
2. Fraunces dan Instrument Sans dimuat lewat `next/font`.
3. Komponen inti: HeroLengkung, KartuIbadah, PanelRenungan, ModeBaca, KartuBerita, KartuPelayan, NavBawah, PilMasa.
4. Uji kontras otomatis untuk kelima masa sebelum rilis.

## 12. Pertanyaan terbuka

- Apakah majelis memiliki lambang jemaat atau pedoman pemakaian logo GPIB yang harus diikuti?
- Apakah masa liturgi lain (misalnya Paskah) perlu aksen sendiri? Saat ini ada lima masa: Biasa, Adven, Natal, Pra-Paska, Pentakosta.
- Perlu mode gelap untuk publik, atau cukup tema pada mode baca renungan?
