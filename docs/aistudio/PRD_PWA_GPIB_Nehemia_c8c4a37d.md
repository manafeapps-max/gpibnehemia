# PRD: PWA GPIB Nehemia

Dec 5, 2026 · @amanpro

PWA mobile first untuk GPIB Jemaat Nehemia dengan Halaman Publik yang ekspresif dan dinamis, serta Halaman Admin yang sederhana dan berbasis peran. Dokumen ini menetapkan tujuan, cakupan, persyaratan, dan tahapan rilis.

## 1. Latar belakang dan tujuan

Jemaat membutuhkan satu tempat resmi untuk jadwal ibadah, warta, renungan, dan profil pelayan. Saat ini informasi tersebar di cetakan dan pesan berantai. Produk ini menjadi sumber informasi tunggal yang diisi lewat Admin dan tampil otomatis di halaman publik.

**Tujuan**

1. Jemaat menemukan ibadah terdekat dan bahan ibadah dalam hitungan detik dari ponsel.
2. Pengurus memperbarui konten sendiri tanpa bantuan pengembang.
3. Konten publik selalu mengikuti data di Admin.
4. Identitas jemaat tampil kuat dan berbeda dari situs gereja pada umumnya.

**Bukan tujuan (tahap ini)**: pembayaran atau donasi online, direktori jemaat penuh, aplikasi native.

## 2. Pengguna

| Pengguna | Kebutuhan utama |
| --- | --- |
| Jemaat (termasuk lansia) | Jadwal, renungan harian, warta, kontak sekretariat. Huruf besar, mudah dibaca, tetap bisa dibuka saat sinyal lemah |
| Pengunjung baru | Profil, sejarah, lokasi, dan cara bergabung |
| Pengisi konten (orang teknis) | Input cepat, pratinjau, penjadwalan terbit |
| Penulis renungan (pendeta dan presbiter) | Menulis renungan dan mengirimnya untuk ditinjau |
| Editor Pelkat dan Komisi | Mengelola konten unit sendiri |
| Sekretariat dan Majelis | Menyetujui, menerbitkan, mengelola pengguna |

## 3. Cakupan

Desain delapan papan sudah ada (Beranda, Sejarah, Renungan, Jadwal, Presbiter dan Pengurus, Warta dan Berita, Admin desktop, Admin HP). Pembangunan dilakukan bertahap.

| Fase | Isi |
| --- | --- |
| 1 (MVP) | Beranda dinamis, Jadwal Ibadah, Berita dan artikel, Profil dan Sejarah, Admin dengan RBAC dasar |
| 2 | Presbiter dan Pelkat, Renungan, kalender kegiatan, PWA offline |
| 3 | Warta Jemaat, tata ibadah, notifikasi, permohonan doa dan pelayanan, galeri |
| 4 | Pencarian global, analitik sederhana, penyempurnaan |

## 4. Persyaratan fungsional: Halaman Publik

| Modul | Persyaratan | Fase |
| --- | --- | --- |
| Beranda | Hero berisi tanggal ibadah terdekat, masa liturgi, hitungan relatif otomatis (hari ini, besok, n hari lagi), tombol Tata Ibadah dan Petunjuk Arah. Ringkasan renungan, kartu "Pekan ini", berita terbaru, para pelayan, tautan Kisah Kita | 1 |
| Jadwal Ibadah | Tujuh hari ke depan dengan filter kategori (Ibadah Raya, PA, PT, GP, PKP, PKB, PKLU, Ibadah Keluarga). Catatan perubahan pekan ini. Pola mingguan tetap. Tombol "Tambah ke kalender" dan pengingat | 1 |
| Berita dan artikel | Daftar, kategori (kegiatan, artikel, Pelkat), halaman baca, tulisan unggulan | 1 |
| Profil dan Sejarah | Profil jemaat, sejarah per era yang bisa digeser, arsip foto, pendeta dari masa ke masa, makna nama Nehemia | 1 |
| Presbiter dan Pengurus | Pendeta, Penatua, Diaken, pengurus Pelkat dan Komisi dengan periode. Profil singkat, bidang pelayanan, arsip periode lama. Kontak pribadi tidak ditampilkan; hubungan lewat sekretariat | 2 |
| Renungan | Satu renungan per hari: judul, penulis, kalimat kunci, isi, bacaan sebagai referensi dengan tautan SABDA, bahan untuk direnungkan, doa. Mode baca dengan pengaturan ukuran huruf dan tema yang diingat di perangkat, navigasi kemarin dan besok, simpan untuk offline, bagikan | 2 |
| Kalender | Gabungan ibadah, rapat, acara, filter per unit | 2 |
| Warta Jemaat | Edisi mingguan (web dan PDF), pengumuman, arsip edisi, formulir kirim tulisan ke sekretariat | 3 |
| Tata ibadah | Susunan ibadah, nyanyian, bacaan, nas khotbah | 3 |
| Permohonan doa dan pelayanan | Formulir masuk ke inbox Admin | 3 |
| Notifikasi | Pengingat ibadah dan renungan harian, opt-in | 3 |
| Pencarian | Ibadah, berita, orang, renungan | 4 |

## 5. Persyaratan fungsional: Halaman Admin

| Kemampuan | Persyaratan | Fase |
| --- | --- | --- |
| Dasbor | Sapaan, cakupan unit pengguna, aksi cepat (Tulisan baru, Pengumuman, Atur jadwal, Tambah orang), ringkasan (menunggu tinjauan, draf, terbit bulan ini, ibadah pekan ini), antrean tinjauan, jadwal pekan ini, aktivitas terbaru | 1 |
| Alur konten | Draft, review, publish untuk berita, warta, renungan, pengumuman. Penjadwalan terbit dan riwayat revisi | 1 |
| Jadwal | Aturan berulang (misalnya mingguan) dengan pengecualian untuk libur dan ibadah khusus. Tidak perlu membuat jadwal satu per satu | 1 |
| Orang dan jabatan | Profil, foto, jabatan per unit dengan periode, riwayat tersimpan, visibilitas per field | 2 |
| Media | Unggah foto dengan caption dan kredit, penanda placeholder agar aset asli menggantikan sample tanpa mengubah kode | 1 |
| Pengguna dan peran | Undang pengguna, tetapkan peran dan unit | 1 |
| Audit | Catatan siapa mengubah apa dan kapan | 1 |
| Inbox | Permohonan doa dan pelayanan, tulisan kiriman jemaat | 3 |

### Peran (RBAC berlingkup unit)

| Peran | Cakupan |
| --- | --- |
| Super Admin | Sistem dan pengguna |
| Admin Majelis / Sekretariat | Seluruh konten, menyetujui dan menerbitkan |
| Editor Pelkat/Komisi | Konten unit sendiri |
| Penulis | Membuat draft, tidak dapat menerbitkan |
| Penulis Renungan | Hanya modul renungan |
| Viewer / Pengurus | Hanya baca |

## 6. Persyaratan non-fungsional

- **Mobile first dan PWA**: dapat diinstal, tata letak 390 px sebagai acuan, bottom navigation lima menu (Beranda, Ibadah, Warta, Renungan, Lainnya).
- **Offline**: jadwal dan renungan hari ini dapat dibaca tanpa sinyal (strategi stale-while-revalidate).
- **Kinerja**: halaman publik di-render dari server dengan revalidasi saat Admin menyimpan, sehingga cepat dan ramah SEO.
- **Aksesibilitas**: target sentuh minimal 44 px, kontras teks minimal 4,5:1 pada setiap masa liturgi, ukuran huruf renungan dapat diubah, hormati pengaturan kurangi gerak.
- **Privasi (UU PDP)**: foto, telepon, dan alamat orang memiliki kontrol visibilitas per field dan catatan persetujuan. Permohonan doa dan pengumuman duka melalui moderasi.
- **Keamanan**: Supabase Auth dan RLS, audit log, tanpa pemrosesan pembayaran.
- **Bahasa**: Bahasa Indonesia; struktur siap multi-bahasa.

## 7. Konten dan hukum

- Renungan ditulis oleh pendeta dan presbiter jemaat. Konten Sabda Bina Umat tidak disalin karena izin belum ada.
- Teks Alkitab bersumber dari SABDA. Aplikasi menyimpan dan menampilkan referensi ayat dengan tautan ke SABDA, bukan salinan teks. Penampilan teks ayat di dalam aplikasi menunggu izin dan cara resmi dari YLSA.
- Logo GPIB dipakai sesuai pedoman resmi setelah mendapat persetujuan majelis. Sampai aset asli ada, aplikasi memakai wordmark teks dan foto placeholder.

## 8. Arsitektur dan stack

Next.js (App Router) dan React, Tailwind CSS, shadcn/ui, Supabase (Docker) untuk Auth, Postgres, RLS, dan Storage, Drizzle untuk skema dan migrasi, Tiptap untuk editor, Serwist untuk PWA, Web Push (VAPID) untuk notifikasi.

**Entitas inti**: `organization_units`, `people`, `roles_in_unit`, `services`, `service_occurrences`, `posts`, `devotionals`, `pages`, `media`, `settings`, `memberships`, `audit_log`. Pemetaan tampilan ke data ada di dokumen "Spesifikasi Mockup Beranda GPIB Nehemia v2".

## 9. Indikator keberhasilan

Angka target ditetapkan bersama majelis sebelum rilis. Indikator yang diukur:

- Jemaat yang membuka Beranda dan Jadwal setiap pekan.
- Renungan yang dibuka dan disimpan offline.
- Waktu dari draft ke terbit untuk satu berita.
- Jumlah konten yang diperbarui langsung oleh pengurus tanpa pengembang.
- Permohonan doa dan pelayanan yang diterima dan ditindaklanjuti.

## 10. Risiko

| Risiko | Penanganan |
| --- | --- |
| Izin teks Alkitab dan SBU belum ada | Hanya referensi ayat dan tautan SABDA; hubungi YLSA |
| Konten tidak rutin diisi | Jadwal penulis renungan, pengingat tenggat, aturan jadwal berulang agar Beranda tetap hidup |
| Data pribadi pelayan | Visibilitas per field, kontak lewat sekretariat |
| Aset visual belum ada | Placeholder bertanda, wordmark teks |
| Perhitungan masa liturgi (Paskah bergerak) | Modul kalender gerejawi dengan pengujian per masa |

## 11. Pertanyaan terbuka

- Siapa yang menghubungi YLSA soal izin dan cara resmi mengambil teks Alkitab?
- Siapa yang berwenang menyetujui penggunaan logo GPIB dan foto gedung?
- Jadwal pada mockup hanyalah contoh. Siapa yang mengonfirmasi jam ibadah sebenarnya?
- Siapa pemilik tinjauan akhir konten (Sekretariat atau Majelis)?
