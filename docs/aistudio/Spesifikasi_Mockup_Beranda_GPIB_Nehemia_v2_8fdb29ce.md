# Spesifikasi Mockup Beranda GPIB Nehemia v2

Dec 5, 2026 · @amanpro

Mockup delapan papan dipakai sebagai basis desain, dengan empat perbaikan (konten Alkitab dan SBU, kontras warna liturgi, hitungan hari) sudah diterapkan di berkas v2. Dokumen ini merangkum papan, perbaikan, token desain, pemetaan ke data, dan langkah berikutnya.

## 1. Isi mockup

Delapan papan: Beranda, Sejarah (Kisah Kita), Renungan (mode baca), Jadwal Ibadah, Presbiter dan Pengurus, Warta dan Berita, Admin Dasbor (desktop), Admin Dasbor (HP). Seluruh teks dinamis berupa variabel data, sehingga halaman publik langsung bisa dipetakan ke tabel.

Konsep: "Batu demi batu" (Nehemia 2:18). Hero berbentuk lengkung seperti jendela gereja, angka tanggal raksasa, dan aksen warna yang mengikuti masa liturgi.

## 2. Empat perbaikan pada v2

| # | Masalah | Perbaikan |
| --- | --- | --- |
| 1 | Label "Sabda Bina Umat" tampil di Renungan Beranda, padahal izin SBU belum ada dan isi ditulis pendeta dan presbiter | Label dihapus. Tertulis hanya tanggal. Keterangan di halaman Renungan diganti: renungan ditulis oleh pendeta dan presbiter jemaat |
| 2 | Ayat kunci ditampilkan sebagai teks Alkitab besar, bertentangan dengan keputusan memakai referensi ayat dari SABDA | Teks besar kini **kalimat kunci dari tulisan penulis**. Bacaan ditampilkan sebagai referensi (kitab pasal:ayat) dengan tautan "Baca di SABDA". Di Renungan, "AYAT KUNCI" menjadi "KALIMAT KUNCI · \[NAMA PENULIS\]" dan setiap bacaan punya baris "Buka di SABDA" |
| 3 | Kontras teks hero di atas gradien rendah pada empat masa liturgi (terendah 2,96 pada Masa Biasa) | Titik aksen gradien dimajukan dari 62% ke 37%. Kontras terendah teks hero pada kelima masa kini 4,58 atau lebih |
| 4 | Kartu ibadah menulis "2 hari lagi" untuk Minggu 6 Desember, padahal hari ini Sabtu 5 Desember | Diganti "Besok". Pada sistem sebenarnya hitungan relatif dihasilkan otomatis dari tanggal |

Berkas v2 diperiksa hanya secara struktural (teks lama tidak tersisa, bundel terbaca ulang). Tampilan hasilnya belum dilihat langsung, jadi buka di peramban dan periksa Beranda dan Renungan.

## 3. Token desain

**Tipografi**: Fraunces (judul, angka, kutipan) dan Instrument Sans (isi, label).

**Warna dasar**

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| Latar | `#F3EEE4` | Halaman |
| Permukaan | `#FBF8F2` | Kartu |
| Tinta | `#1C1A17` | Teks utama |
| Teks sekunder | `#615A50` | Label (kontras 5,9 di atas latar) |
| Garis | `#DDD5C6` | Pemisah kartu |

Teks abu `#8A8173` hanya dipakai pada batang ilustrasi, bukan teks. Emas `#B8913A` kontrasnya hanya 2,5 di atas latar, jadi jangan dipakai sebagai warna teks pada latar terang.

**Masa liturgi** (aksen mengikuti kalender gerejawi)

| Masa | Aksen | Teks di atas aksen | Kontras |
| --- | --- | --- | --- |
| Biasa | `#2F5D46` | `#FBF8F2` | 7,1 |
| Adven | `#33306B` | `#FBF8F2` | 11,2 |
| Natal | `#B8913A` | `#1C1A17` | 5,9 |
| Pra-Paska | `#4A2B5E` | `#FBF8F2` | 11,0 |
| Pentakosta | `#A22F28` | `#FBF8F2` | 6,7 |

Masa Natal memakai teks gelap di atas emas, bukan putih. Masa saat ini (5 Desember 2026) adalah Adven, menuju Adven II pada Minggu 6 Desember.

## 4. Pemetaan tampilan ke data

| Tampilan | Sumber data |
| --- | --- |
| Aksen, label masa, label hero | Modul kalender gerejawi |
| Kartu "Pekan ini" dan halaman Jadwal | `services` (aturan berulang) dan `service_occurrences` (perubahan sekali jalan) |
| Renungan: judul, penulis, kalimat kunci, bacaan | `devotionals` dengan referensi bacaan terstruktur (kitab, pasal, ayat awal dan akhir) |
| Para Pelayan, arsip dari masa ke masa | `people` dan `roles_in_unit` (jabatan dan periode, riwayat tidak dihapus) |
| Warta dan Berita, pengumuman | `posts` (jenis, status draft, review, publish) |
| Foto kegiatan, arsip foto | `media` dengan caption, kredit, dan penanda `is_placeholder` |
| Kontak sekretariat, alamat | `settings` |

Contoh jadwal di mockup (belum dikonfirmasi pihak gereja): Ibadah Raya Minggu 08.00, PKLU Selasa 10.00, PKP Rabu 18.30, PKB Kamis 19.00, GP Jumat 19.00, Ibadah Keluarga Jumat 19.30 per wilayah, PT Sabtu 16.00, PA Minggu 08.00.

## 5. Kebijakan konten Alkitab dan renungan

- Renungan ditulis oleh pendeta dan presbiter jemaat lewat editor di Admin. Tidak ada konten SBU yang disalin.
- Teks Alkitab bersumber dari SABDA. Aplikasi menyimpan dan menampilkan **referensi ayat** dengan tautan ke SABDA, bukan salinan teks.
- Pustaka pihak ketiga yang menarik data dari SABDA tidak resmi dan sebagian tidak dipelihara. Jangan dijadikan fondasi.
- Sebelum menampilkan teks ayat di dalam aplikasi, hubungi YLSA (pengelola SABDA) untuk izin dan cara resmi mengambil teks.

## 6. Admin dan RBAC dari mockup

- Dasbor menampilkan cakupan unit pengguna dan sapaan, antrean "Menunggu tinjauan" (setujui atau tinjau), jadwal pekan ini, dan aktivitas terbaru.
- Pemilih "Lihat sebagai (demo)" mensimulasikan peran. Pada sistem sebenarnya ini diganti oleh `memberships (user, unit, role)` dan kebijakan RLS Supabase.
- Versi HP menyediakan aksi cepat: Tulisan baru, Pengumuman, Atur jadwal, Tambah orang. Ringkasannya: menunggu tinjauan, draf, terbit bulan ini, ibadah pekan ini.
- Privasi: halaman presbiter tidak menampilkan kontak pribadi. Hubungan lewat sekretariat.

## 7. Langkah berikutnya

1. Buka berkas v2 dan periksa Beranda dan Renungan secara visual.
2. Turunkan skema Drizzle dan kebijakan RLS dari pemetaan di bagian 4 dan 6.
3. Masukkan token desain (bagian 3) ke tema Tailwind, termasuk lima masa liturgi sebagai variabel CSS.
4. Dapatkan izin atau konfirmasi dari YLSA soal penggunaan teks Alkitab.
5. Kumpulkan logo dan foto gedung asli, lalu ganti placeholder dari Admin.

Pertanyaan terbuka: siapa yang menghubungi YLSA, dan siapa yang berwenang menyetujui penggunaan logo GPIB.
