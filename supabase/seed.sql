-- Seed data generated from src/data/initialData.ts + demo admin users

INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-4111-8111-111111111101'::uuid,
  'authenticated',
  'authenticated',
  'super@gpibnehemia.local',
  extensions.crypt('nehemia2026', extensions.gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Pnt. Hendra Wijaya (Super Admin)","role":"super"}'::jsonb,
  now(), now(), '', '', '', ''
) ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.identities (
  id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
) VALUES (
  '11111111-1111-4111-8111-111111111101'::uuid,
  '11111111-1111-4111-8111-111111111101'::uuid,
  '{"sub":"11111111-1111-4111-8111-111111111101","email":"super@gpibnehemia.local"}'::jsonb,
  'email',
  'super@gpibnehemia.local',
  now(), now(), now()
) ON CONFLICT DO NOTHING;
INSERT INTO public.admin_profiles (id, email, display_name, role, unit_code)
VALUES ('11111111-1111-4111-8111-111111111101'::uuid, 'super@gpibnehemia.local', 'Pnt. Hendra Wijaya (Super Admin)', 'super', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-4111-8111-111111111102'::uuid,
  'authenticated',
  'authenticated',
  'sekretariat@gpibnehemia.local',
  extensions.crypt('nehemia2026', extensions.gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Sekretariat PHMJ","role":"sekretariat"}'::jsonb,
  now(), now(), '', '', '', ''
) ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.identities (
  id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
) VALUES (
  '11111111-1111-4111-8111-111111111102'::uuid,
  '11111111-1111-4111-8111-111111111102'::uuid,
  '{"sub":"11111111-1111-4111-8111-111111111102","email":"sekretariat@gpibnehemia.local"}'::jsonb,
  'email',
  'sekretariat@gpibnehemia.local',
  now(), now(), now()
) ON CONFLICT DO NOTHING;
INSERT INTO public.admin_profiles (id, email, display_name, role, unit_code)
VALUES ('11111111-1111-4111-8111-111111111102'::uuid, 'sekretariat@gpibnehemia.local', 'Sekretariat PHMJ', 'sekretariat', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-4111-8111-111111111103'::uuid,
  'authenticated',
  'authenticated',
  'editor@gpibnehemia.local',
  extensions.crypt('nehemia2026', extensions.gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Pdt. Maria Hutabarat","role":"editor"}'::jsonb,
  now(), now(), '', '', '', ''
) ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.identities (
  id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
) VALUES (
  '11111111-1111-4111-8111-111111111103'::uuid,
  '11111111-1111-4111-8111-111111111103'::uuid,
  '{"sub":"11111111-1111-4111-8111-111111111103","email":"editor@gpibnehemia.local"}'::jsonb,
  'email',
  'editor@gpibnehemia.local',
  now(), now(), now()
) ON CONFLICT DO NOTHING;
INSERT INTO public.admin_profiles (id, email, display_name, role, unit_code)
VALUES ('11111111-1111-4111-8111-111111111103'::uuid, 'editor@gpibnehemia.local', 'Pdt. Maria Hutabarat', 'editor', NULL)
ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-4111-8111-111111111104'::uuid,
  'authenticated',
  'authenticated',
  'pelkat@gpibnehemia.local',
  extensions.crypt('nehemia2026', extensions.gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Pengurus GP","role":"pelkat"}'::jsonb,
  now(), now(), '', '', '', ''
) ON CONFLICT (id) DO NOTHING;
INSERT INTO auth.identities (
  id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
) VALUES (
  '11111111-1111-4111-8111-111111111104'::uuid,
  '11111111-1111-4111-8111-111111111104'::uuid,
  '{"sub":"11111111-1111-4111-8111-111111111104","email":"pelkat@gpibnehemia.local"}'::jsonb,
  'email',
  'pelkat@gpibnehemia.local',
  now(), now(), now()
) ON CONFLICT DO NOTHING;
INSERT INTO public.admin_profiles (id, email, display_name, role, unit_code)
VALUES ('11111111-1111-4111-8111-111111111104'::uuid, 'pelkat@gpibnehemia.local', 'Pengurus GP', 'pelkat', 'GP')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.church_settings (
  id, church_name, address, city, secretariat_hours, secretariat_phone, secretariat_email,
  maps_query, weekly_notice, active_period_label, founding_year, family_count, active_masa, auto_detect_masa
) VALUES (
  1, 'GPIB Jemaat Nehemia', 'Jl. Raya Cibogo, Cisarua, Kabupaten Bogor', 'Cibogo, Bogor', 'Selasa–Sabtu, 09.00–16.00 WIB',
  '(0251) 825-1978', 'sekretariat@gpibnehemia.or.id', 'GPIB+Nehemia+Cibogo+Bogor', 'Ibadah Minggu 6 Desember memasuki Minggu Adven II dengan penyalaan lilin Adven kedua. Persiapan paduan suara berlangsung seusai Ibadah Raya.',
  '2022 – 2027', '1978', 78, 'adven', FALSE
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-raya', 'Raya', 'Ibadah Raya', 'Ibadah Minggu Jemaat', 'raya',
  0, 'MINGGU', 'Setiap Minggu, 08.00', '08.00', 'Gedung Gereja', NULL, 0
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-pa', 'PA', 'PA', 'Persekutuan Anak', 'pelkat',
  0, 'MINGGU', 'Setiap Minggu, 08.00', '08.00', 'Ruang Sekolah Minggu', 'pa', 1
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-pklu', 'PKLU', 'PKLU', 'Persekutuan Kaum Lanjut Usia', 'pelkat',
  2, 'SELASA', 'Setiap Selasa, 10.00', '10.00', 'Gedung Gereja', 'pklu', 2
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-pkp', 'PKP', 'PKP', 'Persekutuan Kaum Perempuan', 'pelkat',
  3, 'RABU', 'Setiap Rabu, 18.30', '18.30', 'Gedung Gereja', 'pkp', 3
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-pkb', 'PKB', 'PKB', 'Persekutuan Kaum Bapak', 'pelkat',
  4, 'KAMIS', 'Setiap Kamis, 19.00', '19.00', 'Gedung Gereja', 'pkb', 4
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-gp', 'GP', 'GP', 'Gerakan Pemuda', 'pelkat',
  5, 'JUMAT', 'Setiap Jumat, 19.00', '19.00', 'Gedung Gereja', 'gp', 5
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-kel', 'Kel.', 'Ibadah Keluarga', 'Ibadah Keluarga Sektor', 'keluarga',
  5, 'JUMAT', 'Setiap Jumat, 19.30, per wilayah', '19.30', 'Rumah keluarga per wilayah', NULL, 6
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_rules (
  id, abbr, name, full_name, category, day_of_week, day_label, pola, time, place, unit_code, sort_order
) VALUES (
  'rule-pt', 'PT', 'PT', 'Persekutuan Teruna', 'pelkat',
  6, 'SABTU', 'Setiap Sabtu, 16.00', '16.00', 'Gedung Gereja', 'pt', 7
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-pt', 'rule-pt', '2026-12-05', 'SAB', '5',
  'pelkat', '16.00', 'PT', 'Persekutuan Teruna', 'Gedung Gereja',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-raya', 'rule-raya', '2026-12-06', 'MIN', '6',
  'raya', '08.00', 'Ibadah Raya', 'Ibadah Minggu Adven II', 'Gedung Gereja',
  TRUE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-pa', 'rule-pa', '2026-12-06', 'MIN', '6',
  'pelkat', '08.00', 'PA', 'Persekutuan Anak', 'Ruang Sekolah Minggu',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-pklu', 'rule-pklu', '2026-12-08', 'SEL', '8',
  'pelkat', '10.00', 'PKLU', 'Persekutuan Kaum Lanjut Usia', 'Gedung Gereja',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-pkp', 'rule-pkp', '2026-12-09', 'RAB', '9',
  'pelkat', '18.30', 'PKP', 'Persekutuan Kaum Perempuan', 'Gedung Gereja',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-pkb', 'rule-pkb', '2026-12-10', 'KAM', '10',
  'pelkat', '19.00', 'PKB', 'Persekutuan Kaum Bapak', 'Gedung Gereja',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-gp', 'rule-gp', '2026-12-11', 'JUM', '11',
  'pelkat', '19.00', 'GP', 'Gerakan Pemuda', 'Gedung Gereja',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.service_occurrences (
  id, rule_id, date_iso, dow, day_num, category, time, name, subtitle, place, is_highlighted, is_cancelled, exception_note
) VALUES (
  'occ-kel', 'rule-kel', '2026-12-11', 'JUM', '11',
  'keluarga', '19.30', 'Ibadah Keluarga', 'Per wilayah', 'Rumah keluarga per wilayah',
  FALSE, FALSE, NULL
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-11-30', '2026-11-30', 'Senin, 30 November', 'SEN', '30',
  'Menjaga Pelita di Tengah Kesibukan', 'Pnt. Hendra Wijaya', 'Penatua Jemaat', 4,
  'Penantian yang setia bukanlah duduk diam, melainkan merapikan langkah agar tetap searah dengan panggilan kasih.', 'Di awal masa Adven, kita belajar menyisihkan ruang hening sebelum suara-suara akhir tahun memenuhi hari kita.', '["Awal minggu selalu datang membawa daftar tugas yang seakan tidak pernah selesai. Namun dalam kalender gereja, hari-hari ini mengundang kita menata ulang pusat perhatian.","Menantikan kedatangan Kristus berarti belajar hadir sepenuhnya bagi keluarga dan sesama hari ini. Pelayanan kecil yang dilakukan dengan ketulusan menjadi kesaksian nyata.","Biarlah doa singkat di pagi hari menjadi jangkar yang menjaga hati tetap teduh di tengah padatnya pekerjaan."]'::jsonb, 'Kesetiaan dimulai dari hal-hal kecil di depan pintu rumah kita sendiri.',
  '[{"label":"Bacaan utama","book":"Yesaya","chapter":2,"verseStart":1,"verseEnd":5},{"label":"Bacaan tambahan","book":"Roma","chapter":13,"verseStart":11,"verseEnd":14},{"label":"Mazmur","book":"Mazmur","chapter":122,"verseStart":1,"verseEnd":9}]'::jsonb, '["Kebiasaan apa yang paling sering menyita ketenangan hati Anda pekan ini?","Siapa di lingkungan terdekat yang perlu Anda sapa dengan penuh perhatian hari ini?"]'::jsonb, 'Tuhan, ajari kami berjaga dalam kasih dan menata hari ini dengan hati yang bersyukur. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-01', '2026-12-01', 'Selasa, 1 Desember', 'SEL', '1',
  'Rumah yang Terbuka untuk Damai', 'Pdt. Maria Hutabarat', 'Pendeta Jemaat', 5,
  'Damai sejahtera bertumbuh ketika meja makan dan ruang tamu kita menjadi tempat orang lain merasa diterima.', 'Memasuki bulan Desember, persekutuan keluarga menjadi ruang pertama untuk menghidupi pengharapan Adven.', '["Bulan Desember kerap identik dengan keramaian persiapan acara. Di balik semua agenda itu, Tuhan memanggil kita memelihara kehangatan di dalam rumah.","Ketika keluarga berkumpul sejenak untuk membaca firman dan saling mendengarkan, di sanalah pengharapan baru ditanamkan.","Kiranya rumah tangga jemaat menjadi saksi kesabaran dan kelemahlembutan bagi sesama."]'::jsonb, 'Rumah yang berdoa bersama belajar menaruh beban di tangan Tuhan.',
  '[{"label":"Bacaan utama","book":"Matius","chapter":8,"verseStart":5,"verseEnd":13},{"label":"Bacaan tambahan","book":"Yesaya","chapter":11,"verseStart":1,"verseEnd":10},{"label":"Mazmur","book":"Mazmur","chapter":72,"verseStart":1,"verseEnd":7}]'::jsonb, '["Kapan terakhir kali keluarga Anda duduk bersama tanpa gawai untuk saling mendoakan?","Langkah sederhana apa yang bisa membawa suasana damai di rumah malam ini?"]'::jsonb, 'Ya Allah sumber damai, hadirilah keluarga kami dan jadikannya tempat berlindung yang hangat. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-02', '2026-12-02', 'Rabu, 2 Desember', 'RAB', '2',
  'Batu demi Batu dalam Kesabaran', 'Dkn. Ruth Situmorang', 'Diaken Jemaat', 4,
  'Tidak ada tembok yang selesai dalam semalam; Tuhan menghargai setiap tangan yang bekerja dengan tekun hari ini.', 'Belajar dari semangat Nehemia yang menata ulang tembok kota dengan kebersamaan tiap keluarga.', '["Dalam kitab Nehemia, pembangunan kembali bukan kerja satu orang tokoh saja, melainkan barisan keluarga yang bahu-membahu mengerjakan bagian di depan rumahnya.","Sering kali kita ingin melihat hasil besar secara instan. Padahal pelayanan jemaat tumbuh perlahan melalui kesetiaan kita hadir, mengunjungi yang sakit, dan merawat kebersamaan.","Jangan berkecil hati jika bagian kita tampak sederhana. Di tangan Tuhan, batu kecil ikut menguatkan seluruh bangunan."]'::jsonb, 'Setiap pelayanan yang tulus meletakkan satu batu harapan bagi generasi berikut.',
  '[{"label":"Bacaan utama","book":"Nehemia","chapter":2,"verseStart":17,"verseEnd":20},{"label":"Bacaan tambahan","book":"1 Korintus","chapter":3,"verseStart":9,"verseEnd":15},{"label":"Mazmur","book":"Mazmur","chapter":127,"verseStart":1,"verseEnd":5}]'::jsonb, '["Di bagian pelayanan mana Anda merasa Tuhan sedang memanggil Anda terlibat saat ini?","Bagaimana kita dapat saling menguatkan rekan sepelayanan yang sedang lelah?"]'::jsonb, 'Tuhan yang membangun rumah kami, kuatkan tangan kami untuk melayani dengan setia. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-03', '2026-12-03', 'Kamis, 3 Desember', 'KAM', '3',
  'Suara Lembut di Tengah Hiruk Pikuk', 'Pnt. Daniel Pattinama', 'Penatua Jemaat', 5,
  'Iman menolong kita mendengar bisikan penghiburan Tuhan bahkan ketika berita sekitar terdengar bising.', 'Saat kekhawatiran datang silih berganti, firman Tuhan memanggil kita kembali pada dasar yang teguh.', '["Setiap hari kita dibanjiri kabar yang menguji ketenangan hati. Namun umat percaya dipanggil memiliki pegangan yang tidak mudah goyah oleh keadaan.","Mengambil waktu membaca firman sebelum membuka layar ponsel memberi ruang bagi Tuhan berbicara lebih dulu.","Dengan hati yang tenang, kita mampu mengambil keputusan yang adil dan penuh belas kasih."]'::jsonb, 'Ketenangan bukanlah tiadanya badai, melainkan kesadaran bahwa Tuhan berjalan bersama kita.',
  '[{"label":"Bacaan utama","book":"Yesaya","chapter":26,"verseStart":1,"verseEnd":6},{"label":"Bacaan tambahan","book":"Matius","chapter":7,"verseStart":24,"verseEnd":27},{"label":"Mazmur","book":"Mazmur","chapter":118,"verseStart":1,"verseEnd":9}]'::jsonb, '["Kekhawatiran apa yang perlu Anda serahkan dalam doa sebelum tidur malam ini?","Bagaimana firman Tuhan menolong Anda merespons situasi sulit pekan ini?"]'::jsonb, 'Bapa yang setia, jadilah batu karang yang menopang langkah kami sepanjang hari ini. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-04', '2026-12-04', 'Jumat, 4 Desember', 'JUM', '4',
  'Saling Menanggung dalam Persekutuan', 'Pdt. Maria Hutabarat', 'Pendeta Jemaat', 4,
  'Persekutuan sejati tampak saat kita bersedia hadir bukan hanya dalam sukacita, tetapi juga saat saudara kita berduka.', 'Ibadah Keluarga setiap Jumat mengingatkan bahwa kita tidak berjalan sendirian sebagai warga jemaat.', '["Perjalanan iman tidak pernah dimaksudkan untuk dijalani seorang diri. Tuhan menempatkan kita dalam satu jemaat agar saling meneguhkan.","Kehadiran sederhana—sebuah pesan singkat, kunjungan, atau doa yang disebut nama demi nama—dapat menyalakan kembali harapan seseorang.","Hari ini marilah kita peka melihat siapa di sekitar kita yang membutuhkan bahu untuk bersandar."]'::jsonb, 'Kasih Kristus menjadi nyata ketika jemaat hadir sebagai keluarga bagi satu sama lain.',
  '[{"label":"Bacaan utama","book":"Galatia","chapter":6,"verseStart":1,"verseEnd":5},{"label":"Bacaan tambahan","book":"Yesaya","chapter":29,"verseStart":17,"verseEnd":24},{"label":"Mazmur","book":"Mazmur","chapter":27,"verseStart":1,"verseEnd":6}]'::jsonb, '["Siapa anggota jemaat atau tetangga yang sudah lama tidak Anda temui dan bisa Anda sapa?","Bentuk kepedulian praktis apa yang bisa Anda lakukan akhir pekan ini?"]'::jsonb, 'Tuhan Yesus, lembutkan hati kami agar selalu peka mengasihi sesama seperti Engkau mengasihi kami. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-05', '2026-12-05', 'Sabtu, 5 Desember', 'SAB', '5',
  'Menyiapkan Jalan di Hati yang Sunyi', 'Pdt. Maria Hutabarat', 'Pendeta Jemaat', 5,
  'Pengharapan Adven tidak lahir dari keadaan yang serba mudah, melainkan dari hati yang berani percaya bahwa Tuhan tetap bekerja.', 'Menjelang Minggu Adven II esok pagi, mari meneduhkan hati dan meratakan jalan bagi kasih Allah.', '["Isi renungan hari ini ditulis sebagai persiapan rohani menjelang Ibadah Minggu Adven II esok hari. Dalam ketenangan hari Sabtu, kita diajak menengok ke dalam batin: masih adakah ruang yang perlu dirapikan bagi kedatangan Tuhan?","Pengaturan huruf dan tema bacaan pada halaman ini dapat disesuaikan lewat tombol Aa di kanan atas, dan pilihan Anda otomatis tersimpan di perangkat agar nyaman dibaca kapan saja.","Ketika suara dunia mengajak kita tergesa-gesa, seruan nabi di padang gurun justru mengundang kita berhenti sejenak dan meluruskan arah hidup bersama keluarga.","Renungan hari ini tersimpan otomatis untuk dibaca tanpa sinyal, sehingga tetap dapat dibuka di ruang ibadah, di perjalanan, maupun saat mendampingi orang tua di rumah."]'::jsonb, 'Meratakan jalan bagi Tuhan dimulai dengan kejujuran hati dan kerelaan mengampuni.',
  '[{"label":"Bacaan utama","book":"Yesaya","chapter":40,"verseStart":1,"verseEnd":11},{"label":"Bacaan tambahan","book":"Markus","chapter":1,"verseStart":1,"verseEnd":8},{"label":"Mazmur","book":"Mazmur","chapter":85,"verseStart":8,"verseEnd":13}]'::jsonb, '["Hal apa dalam relasi keluarga atau pekerjaan yang perlu Anda serahkan agar hati kembali damai menjelang ibadah Minggu?","Bagaimana Anda dapat menjadi pembawa penghiburan bagi orang lain pekan depan?","Satu langkah kecil ketaatan apa yang akan Anda lakukan bersama keluarga hari ini?"]'::jsonb, 'Tuhan Allah yang penuh kasih, siapkanlah hati kami menyambut firman-Mu esok hari. Jadikanlah hidup kami jalan bagi damai dan pengharapan-Mu. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.devotionals (
  id, date_iso, date_label, day_short, day_num, title, author, author_role, read_minutes,
  key_quote, excerpt, paragraphs, highlighted_mid_quote, readings, questions, closing_prayer, status
) VALUES (
  'dev-2026-12-06', '2026-12-06', 'Minggu, 6 Desember', 'MIN', '6',
  'Lilin Kedua: Damai yang Memulihkan', 'Pdt. Maria Hutabarat', 'Pendeta Jemaat', 5,
  'Damai Kristus tidak meniadakan pergumulan, tetapi memampukan kita melangkah bersama sebagai satu tubuh tanpa rasa takut.', 'Pada Minggu Adven II, nyala lilin kedua mengingatkan panggilan gereja menjadi pembawa damai.', '["Hari ini jemaat berkumpul dalam Ibadah Minggu Adven II. Nyala lilin kedua melambangkan damai sejahtera yang Allah karuniakan di tengah dunia yang penuh ketegangan.","Kabar baik Injil mengundang setiap kita—dari anak-anak di Persekutuan Anak hingga kaum lanjut usia di PKLU—untuk saling merangkul dan memelihara kesatuan.","Sepulang dari gedung gereja nanti, biarlah nyala damai itu tetap dibawa masuk ke percakapan keluarga sepanjang pekan."]'::jsonb, 'Damai yang kita terima di altar ibadah diutus untuk dibagikan di jalan kehidupan.',
  '[{"label":"Bacaan utama","book":"Lukas","chapter":3,"verseStart":1,"verseEnd":6},{"label":"Bacaan tambahan","book":"Filipi","chapter":1,"verseStart":3,"verseEnd":11},{"label":"Mazmur","book":"Mazmur","chapter":126,"verseStart":1,"verseEnd":6}]'::jsonb, '["Pesan firman apa dari ibadah hari ini yang paling menyentuh pergumulan Anda?","Siapa yang dapat Anda doakan secara khusus dalam pekan Adven kedua ini?"]'::jsonb, 'Terima kasih Tuhan atas persekutuan hari Minggu ini. Berkatilah langkah kami di pekan yang baru. Amin.', 'published'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-1', 'BERITA', 'berita', 'KEGIATAN', '2026-12-03',
  '3', 'DES', 'Persiapan Natal Jemaat: Panitia dan Jadwal Latihan Paduan Suara', 'Panitia Natal Jemaat telah menyusun jadwal latihan paduan suara gabungan serta pembagian tugas pelayan perayaan Natal 2026.', '["Menyambut perayaan Natal tahun ini, Panitia Natal GPIB Jemaat Nehemia mengajak seluruh warga jemaat dari berbagai unit Pelkat untuk ambil bagian dalam persiapan ibadah dan paduan suara gabungan.","Latihan paduan suara jemaat dilaksanakan setiap hari Minggu pukul 10.15 WIB di ruang serbaguna seusai Ibadah Raya, serta latihan tambahan setiap Kamis malam pukul 19.30 WIB.","Informasi mengenai pembagian tugas penyambutan jemaat dan tata ruang ibadah akan diperbarui secara berkala melalui Warta Jemaat."]'::jsonb,
  'Sekretariat Majelis', 'majelis', 3, 'published', TRUE,
  '#D9CFBB', 'media-natal-prep', '2 jam lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-2', 'BERITA', 'berita', 'KEGIATAN', '2026-11-28',
  '28', 'NOV', 'Ibadah Pembukaan Masa Adven dan Penyalaan Lilin Pertama', 'Jemaat memasuki tahun gerejawi baru dengan suasana khidmat pada Ibadah Minggu Adven I.', '["Pada Minggu, 29 November lalu, GPIB Jemaat Nehemia merayakan pembukaan Masa Adven I dengan penyalaan lilin pengharapan di ruang ibadah utama.","Ibadah berlangsung khidmat dan dihadiri oleh perwakilan keluarga, anak-anak Persekutuan Anak, teruna, pemuda, hingga kaum lanjut usia."]'::jsonb,
  'Tim Multimedia', 'majelis', 2, 'published', FALSE,
  '#DCD1BC', NULL, '6 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-3', 'ARTIKEL', 'artikel', 'ARTIKEL', '2026-11-24',
  '24', 'NOV', 'Menanti dengan Setia: Makna Adven bagi Keluarga', 'Bagaimana keluarga masa kini memaknai empat pekan penantian Adven tanpa terjebak kesibukan semata.', '["Masa Adven bukan sekadar hitungan mundur menuju tanggal 25 Desember, melainkan waktu bagi keluarga untuk kembali merenungkan kesetiaan Allah sepanjang tahun.","Orang tua dapat mengajak anak-anak berdoa singkat sebelum makan malam dan membagikan cerita tentang syukur harian."]'::jsonb,
  'Pdt. Maria Hutabarat', 'pendeta', 5, 'published', FALSE,
  '#E4DAC7', NULL, '10 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-4', 'BERITA', 'berita', 'PELKAT', '2026-11-20',
  '20', 'NOV', 'Pemuda Gelar Bakti Sosial Akhir Tahun', 'Gerakan Pemuda menghimpun bingkisan sembako dan kunjungan kasih bagi warga lansia di sekitar gereja.', '["Rekan-rekan Gerakan Pemuda GPIB Nehemia menyelenggarakan bakti sosial akhir tahun dengan mengunjungi warga lanjut usia di wilayah pelayanan.","Kegiatan ini melibatkan kerja sama dengan Diaken dan pengurus PKLU untuk memastikan bantuan tepat sasaran."]'::jsonb,
  'Pengurus GP', 'gp', 3, 'published', FALSE,
  '#D3C8B2', NULL, '2 pekan lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-5', 'BERITA', 'berita', 'MAJELIS', '2026-11-14',
  '14', 'NOV', 'Rapat Majelis Jemaat Bahas Program Kerja Tahun Depan', 'Pelaksana Harian Majelis Jemaat dan komisi-komisi menyelaraskan program pelayanan tahun 2027.', '["Majelis Jemaat bersama pengurus Pelkat dan Komisi telah meninjau rancangan program kerja dan anggaran pelayanan tahun 2027.","Fokus pelayanan diarahkan pada pembinaan keluarga, pendampingan generasi muda, serta keteraturan komunikasi jemaat."]'::jsonb,
  'Sekretariat Majelis', 'majelis', 4, 'published', FALSE,
  '#DCD1BC', NULL, '3 pekan lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-6', 'ARTIKEL', 'artikel', 'ARTIKEL', '2026-11-10',
  '10', 'NOV', 'Membangun Kebiasaan Berdoa di Rumah', 'Langkah praktis memulai mezbah keluarga selama sepuluh menit setiap malam.', '["Doa bersama di rumah tidak menuntut kata-kata yang panjang. Sepuluh menit yang konsisten jauh lebih bermakna untuk membentuk kepekaan rohani anak dan orang tua."]'::jsonb,
  'Pnt. Hendra Wijaya', 'majelis', 6, 'published', FALSE,
  '#E4DAC7', NULL, '1 bulan lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-7', 'ARTIKEL', 'artikel', 'ARTIKEL', '2026-11-02',
  '2', 'NOV', 'Mengapa Kita Memberi Persembahan?', 'Memahami persembahan sebagai ungkapan syukur dan tanggung jawab bersama menopang pelayanan.', '["Persembahan jemaat adalah bagian dari ibadah yang mencerminkan kesadaran bahwa segala sesuatu yang kita miliki berasal dari kemurahan Tuhan."]'::jsonb,
  'Dkn. Ruth Situmorang', 'majelis', 5, 'published', FALSE,
  '#D3C8B2', NULL, '1 bulan lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-review-1', 'BERITA', 'berita', 'KEGIATAN', '2026-12-05',
  '5', 'DES', 'Jadwal Kunjungan Diakonia Natal Wilayah I–IV', 'Rancangan jadwal kunjungan kasih Diaken ke keluarga lansia dan warga yang sakit menjelang Natal.', '["Komisi Diakonia bersama para Diaken sektor telah menyiapkan jadwal kunjungan kasih bagi warga jemaat menjelang perayaan Natal."]'::jsonb,
  'Editor Konten', 'majelis', 3, 'review', FALSE,
  '#DCD1BC', NULL, '2 jam lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-draft-1', 'ARTIKEL', 'artikel', 'ARTIKEL', '2026-12-05',
  '5', 'DES', 'Menyanyikan Nyanyian Adven dengan Penghayatan Baru', 'Catatan kecil mengenai sejarah kidung penantian dalam ibadah jemaat.', '["Nyanyian jemaat pada masa Adven membantu kita memelihara kesabaran dan pengharapan di tengah tantangan."]'::jsonb,
  'Editor Konten', 'majelis', 4, 'draft', FALSE,
  '#E4DAC7', NULL, 'Diubah 1 jam lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.posts (
  id, type, category, category_tag, date_iso, day_num, month_short, title, excerpt, body,
  author, unit_code, read_minutes, status, featured, tone, image_id, created_at_label
) VALUES (
  'post-gp-review', 'BERITA', 'berita', 'PELKAT', '2026-12-04',
  '4', 'DES', 'Latihan Natal Gerakan Pemuda dan Persekutuan Teruna', 'Persiapan malam pujian gabungan GP dan PT menyambut ibadah malam Natal.', '["Gerakan Pemuda dan Persekutuan Teruna berlatih setiap hari Jumat dan Sabtu sore untuk mempersembahkan pujian pada malam Natal."]'::jsonb,
  'Pengurus GP', 'gp', 2, 'review', FALSE,
  '#D3C8B2', NULL, 'Diajukan kemarin'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.announcements (
  id, when_label, text, unit_code, status, author, created_at_label
) VALUES (
  'ann-1', 'SAMPAI 20 DES', 'Pendaftaran Katekisasi Sidi periode 2027 dibuka melalui Sekretariat Gereja.', 'majelis', 'published', 'Sekretariat', '2 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.announcements (
  id, when_label, text, unit_code, status, author, created_at_label
) VALUES (
  'ann-2', 'MINGGU DEPAN', 'Latihan paduan suara Natal gabungan diadakan seusai Ibadah Raya pukul 10.15 WIB.', 'majelis', 'published', 'Panitia Natal', '3 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.announcements (
  id, when_label, text, unit_code, status, author, created_at_label
) VALUES (
  'ann-3', 'AKHIR DESEMBER', 'Pengumpulan persembahan diakonia Natal ditutup pada Minggu, 20 Desember 2026.', 'majelis', 'published', 'Diakonia', '5 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.announcements (
  id, when_label, text, unit_code, status, author, created_at_label
) VALUES (
  'ann-review-1', 'MINGGU, 13 DES', 'Pendaftaran anak peserta Natal Persekutuan Anak dibuka sampai 13 Desember.', 'pa', 'review', 'Pengurus PA', 'Kemarin'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-49', 'No. 49 / Th. XLVIII', '2026-12-06', 'Minggu, 6 Desember 2026', '6',
  'DES', 'Desember', 'Adven II', 'published',
  '["Penyalaan Lilin Adven Kedua oleh perwakilan keluarga sektor pelayanan.","Ibadah Keluarga hari Jumat, 11 Desember 2026 pukul 19.30 WIB di rumah keluarga masing-masing sektor.","Pembukaan pendaftaran Katekisasi Sidi reguler tahun 2027 di Sekretariat Gereja.","Mohon dukungan doa bagi warga jemaat yang sedang dalam pemulihan kesehatan."]'::jsonb, 'Pelayan Firman Ibadah Raya 6 Desember: Pdt. Maria Hutabarat · Pendamping Presbiter: Pnt. Hendra Wijaya & Dkn. Ruth Situmorang.', '[{"bagian":"Saat Teduh & Panggilan Beribadah","keterangan":"Jemaat berdiri menyambut prosesi Alkitab","nyanyian":"KJ 84 : 1-2"},{"bagian":"Penyalaan Lilin Adven II","keterangan":"Lilin Pengharapan & Damai dinyalakan","nyanyian":"PKJ 58"},{"bagian":"Pengakuan Dosa & Berita Anugerah","keterangan":"Doa pengakuan dosa dipimpin oleh Presbiter","nyanyian":"KJ 27 : 1, 4"},{"bagian":"Pembacaan Alkitab & Khotbah","keterangan":"Pembacaan dari Perjanjian Lama dan Injil","referensi":{"label":"Nas Khotbah","book":"Yesaya","chapter":40,"verseStart":1,"verseEnd":11}},{"bagian":"Pengakuan Iman & Doa Syafaat","keterangan":"Pengakuan Iman Rasuli bersama seluruh jemaat"},{"bagian":"Persembahan Syukur","keterangan":"Diiringi kantoria dan pujian jemaat","nyanyian":"KJ 299"},{"bagian":"Pengutusan & Berkat","keterangan":"Jemaat berdiri menerima berkat","nyanyian":"KJ 85 : 1, 3"}]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-50-review', 'No. 50 / Th. XLVIII', '2026-12-13', 'Minggu, 13 Desember 2026', '13',
  'DES', 'Desember', 'Adven III', 'review',
  '["Draf Warta Jemaat Minggu Adven III (Gaudete) menunggu persetujuan Sekretariat.","Jadwal persiapan Sakramen Baptisan Kudus bulan Desember."]'::jsonb, 'Pelayan Firman: Pdt. Maria Hutabarat.', '[{"bagian":"Saat Teduh & Panggilan Beribadah","keterangan":"Jemaat berdiri","nyanyian":"KJ 81 : 1-2"},{"bagian":"Pembacaan Alkitab","keterangan":"Bacaan utama Minggu Adven III","referensi":{"label":"Bacaan Utama","book":"Yesaya","chapter":35,"verseStart":1,"verseEnd":10}}]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-48', 'No. 48 / Th. XLVIII', '2026-11-29', 'Minggu, 29 November 2026', '29',
  'NOV', 'November', 'Adven I', 'published',
  '["Pembukaan Masa Adven dan penyalaan lilin pertama.","Laporan pelayanan pekan keempat November."]'::jsonb, 'Pelayan Firman: Pdt. Maria Hutabarat.', '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-47', 'No. 47 / Th. XLVIII', '2026-11-22', 'Minggu, 22 November 2026', '22',
  'NOV', 'November', 'Minggu Kristus Raja', 'published',
  '["Penutupan Tahun Gerejawi dan doa syukur panen pelayanan."]'::jsonb, 'Pelayan Firman: Pdt. Maria Hutabarat.', '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-46', 'No. 46 / Th. XLVIII', '2026-11-15', 'Minggu, 15 November 2026', '15',
  'NOV', 'November', 'Minggu Biasa XXVI', 'published',
  '["Hasil rapat evaluasi program Pelkat dan Komisi."]'::jsonb, 'Pelayan Firman: Pnt. Hendra Wijaya.', '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-45', 'No. 45 / Th. XLVIII', '2026-11-08', 'Minggu, 8 November 2026', '8',
  'NOV', 'November', 'Minggu Biasa XXV', 'published',
  '["Ibadah syukur HUT Pelkat Gerakan Pemuda."]'::jsonb, 'Pelayan Firman: Pdt. Maria Hutabarat.', '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.warta_editions (
  id, edition_number, date_iso, date_long, day_num, month_short, month_long, liturgical_sunday,
  status, highlights, pelayanan_info, tata_ibadah
) VALUES (
  'warta-44', 'No. 44 / Th. XLVIII', '2026-11-01', 'Minggu, 1 November 2026', '1',
  'NOV', 'November', 'Minggu Biasa XXIV', 'published',
  '["Perjamuan Kudus dan doa bagi para pendahulu jemaat."]'::jsonb, 'Pelayan Firman: Pdt. Maria Hutabarat.', '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pdt-1', 'Pdt. Maria Hutabarat, S.Th.', 'Pendeta', 'PENDETA JEMAAT', 'Ketua Majelis Jemaat',
  '2022 – 2027', 'Teologi & Persidangan Gerejawi', 'Pdt', '#DCD1BC', 'Mari kita melayani bersama, batu demi batu, dengan sukacita dan kerendahan hati.',
  NULL, FALSE, TRUE, 0
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-1', 'Pnt. Hendra Wijaya', 'Penatua', 'PENATUA', 'Wakil Ketua I PHMJ',
  '2022 – 2027', 'Teologi & Ibadah Jemaat', 'Pnt', '#E4DAC7', 'Ibadah yang tertib menolong jemaat mengalami perjumpaan yang hangat dengan firman Tuhan.',
  NULL, FALSE, TRUE, 1
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-2', 'Pnt. Daniel Pattinama', 'Penatua', 'PENATUA', 'Sekretaris PHMJ',
  '2022 – 2027', 'Sekretariat & Informasi Jemaat', 'Pnt', '#D3C8B2', 'Keterbukaan informasi membantu setiap keluarga merasa terhubung dalam satu persekutuan.',
  NULL, FALSE, TRUE, 2
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-3', 'Pnt. Yohana Kusuma', 'Penatua', 'PENATUA', 'Penatua Pendamping PA & PT',
  '2022 – 2027', 'Pembinaan Anak & Teruna', 'Pnt', '#DCD1BC', 'Anak dan teruna adalah gereja masa kini yang berhak bertumbuh dalam kasih.',
  NULL, FALSE, TRUE, 3
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-4', 'Pnt. Samuel Tjahjadi', 'Penatua', 'PENATUA', 'Penatua Wilayah I',
  '2022 – 2027', 'Pengembangan Sumber Daya', 'Pnt', '#E4DAC7', 'Setiap talenta di jemaat menjadi berkat bila dirangkul dan dilayani bersama.',
  NULL, FALSE, TRUE, 4
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-5', 'Pnt. Esther Simanjuntak', 'Penatua', 'PENATUA', 'Penatua Pendamping PKP',
  '2022 – 2027', 'Pelayanan Kategorial', 'Pnt', '#D3C8B2', 'Persekutuan yang ramah membuat pendatang baru cepat merasa berada di rumah sendiri.',
  NULL, FALSE, TRUE, 5
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pnt-6', 'Pnt. Lukas Prasetyo', 'Penatua', 'PENATUA', 'Penatua Wilayah II',
  '2022 – 2027', 'Ibadah Keluarga & Perkunjungan', 'Pnt', '#DCD1BC', 'Perkunjungan dari rumah ke rumah menjaga denyut kebersamaan warga jemaat.',
  NULL, FALSE, TRUE, 6
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'dkn-1', 'Dkn. Ruth Situmorang', 'Diaken', 'DIAKEN', 'Bendahara I PHMJ',
  '2022 – 2027', 'Pelayanan dan Kesaksian (Diakonia)', 'Dkn', '#E4DAC7', 'Diakonia adalah wujud paling nyata dari kasih Kristus kepada sesama.',
  NULL, FALSE, TRUE, 7
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'dkn-2', 'Dkn. Andreas Gunawan', 'Diaken', 'DIAKEN', 'Diaken Diakonia & PKB',
  '2022 – 2027', 'Diakonia Kesehatan & Duka', 'Dkn', '#D3C8B2', 'Hadir mendampingi keluarga saat sakit dan duka adalah panggilan mulia jemaat.',
  NULL, FALSE, TRUE, 8
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'dkn-3', 'Dkn. Naomi Tanuwijaya', 'Diaken', 'DIAKEN', 'Diaken Pendamping PKLU',
  '2022 – 2027', 'Pelayanan Kaum Lanjut Usia', 'Dkn', '#DCD1BC', 'Para lansia adalah penjaga doa yang menopang kehidupan rohani gereja.',
  NULL, FALSE, TRUE, 9
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'dkn-4', 'Dkn. Jonathan Siregar', 'Diaken', 'DIAKEN', 'Diaken Pendamping GP',
  '2022 – 2027', 'Kesaksian Masyarakat & Pemuda', 'Dkn', '#E4DAC7', 'Pemuda yang diberi kepercayaan akan bertumbuh menjadi pemimpin yang tangguh.',
  NULL, FALSE, TRUE, 10
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pdt-hist-1', 'Pdt. Maria Hutabarat, S.Th.', 'Pendeta', 'KETUA MAJELIS JEMAAT', 'Pendeta Jemaat',
  '2022 – sekarang', 'Pelayanan Umum', 'Pdt', '#DCD1BC', '',
  NULL, TRUE, TRUE, 11
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pdt-hist-2', 'Pdt. Paulus Latuheru, S.Th.', 'Pendeta', 'KETUA MAJELIS JEMAAT', 'Pendeta Jemaat',
  '2016 – 2022', 'Pelayanan Umum', 'Pdt', '#E4DAC7', '',
  NULL, TRUE, TRUE, 12
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pdt-hist-3', 'Pdt. Debora Marpaung, M.Th.', 'Pendeta', 'KETUA MAJELIS JEMAAT', 'Pendeta Jemaat',
  '2008 – 2016', 'Pelayanan Umum', 'Pdt', '#D3C8B2', '',
  NULL, TRUE, TRUE, 13
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.people (
  id, name, group_name, role_label, jabatan, periode, bidang, mono, tone, bio_quote,
  unit_id, is_historical, show_photo_public, sort_order
) VALUES (
  'pdt-hist-4', 'Pdt. (Em.) Samuel Tobing', 'Pendeta', 'PENDETA PERINTIS', 'Pendeta Jemaat',
  '1978 – 1995', 'Perintisan Jemaat', 'Pdt', '#DCD1BC', '',
  NULL, TRUE, TRUE, 14
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'pa', 'pelkat', 'PA', 'Persekutuan Anak', 'Kak Elisabeth Rina', '[{"role":"KETUA","name":"Kak Elisabeth Rina"},{"role":"WAKIL KETUA","name":"Kak Kevin Pratama"},{"role":"SEKRETARIS","name":"Kak Nadia Utami"},{"role":"BENDAHARA","name":"Kak Clara Sihombing"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Yohana Kusuma"}]'::jsonb, 0
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'pt', 'pelkat', 'PT', 'Persekutuan Teruna', 'Kak David Manurung', '[{"role":"KETUA","name":"Kak David Manurung"},{"role":"WAKIL KETUA","name":"Kak Grace Pasaribu"},{"role":"SEKRETARIS","name":"Kak Timothy Wibowo"},{"role":"BENDAHARA","name":"Kak Rachel Natalia"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Yohana Kusuma"}]'::jsonb, 1
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'gp', 'pelkat', 'GP', 'Gerakan Pemuda', 'Sdr. Michael Tampubolon', '[{"role":"KETUA","name":"Sdr. Michael Tampubolon"},{"role":"WAKIL KETUA","name":"Sdri. Hanna Wulandari"},{"role":"SEKRETARIS","name":"Sdri. Stefani Lim"},{"role":"BENDAHARA","name":"Sdr. Joshua Hermawan"},{"role":"PENDAMPING (DIAKEN)","name":"Dkn. Jonathan Siregar"}]'::jsonb, 2
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'pkp', 'pelkat', 'PKP', 'Persekutuan Kaum Perempuan', 'Ibu Marta Hutapea', '[{"role":"KETUA","name":"Ibu Marta Hutapea"},{"role":"WAKIL KETUA","name":"Ibu Susi Santoso"},{"role":"SEKRETARIS","name":"Ibu Lidia Gunadi"},{"role":"BENDAHARA","name":"Ibu Veronika Halim"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Esther Simanjuntak"}]'::jsonb, 3
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'pkb', 'pelkat', 'PKB', 'Persekutuan Kaum Bapak', 'Bpk. Antonius Lumban', '[{"role":"KETUA","name":"Bpk. Antonius Lumban"},{"role":"WAKIL KETUA","name":"Bpk. Budi Santosa"},{"role":"SEKRETARIS","name":"Bpk. Roni Panggabean"},{"role":"BENDAHARA","name":"Bpk. Hendri Susanto"},{"role":"PENDAMPING (DIAKEN)","name":"Dkn. Andreas Gunawan"}]'::jsonb, 4
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'pklu', 'pelkat', 'PKLU', 'Persekutuan Kaum Lanjut Usia', 'Bpk. Fransiskus Darmawan', '[{"role":"KETUA","name":"Bpk. Fransiskus Darmawan"},{"role":"WAKIL KETUA","name":"Ibu Rosita Nainggolan"},{"role":"SEKRETARIS","name":"Ibu Emmy Hartono"},{"role":"BENDAHARA","name":"Ibu Ratna Kusumo"},{"role":"PENDAMPING (DIAKEN)","name":"Dkn. Naomi Tanuwijaya"}]'::jsonb, 5
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'k1', 'komisi', '01', 'Komisi Teologi & Ibadah', 'Pnt. Hendra Wijaya', '[{"role":"KETUA","name":"Pnt. Hendra Wijaya"},{"role":"SEKRETARIS","name":"Sdri. Amelia Putri"},{"role":"ANGGOTA","name":"Bpk. Yohanes Setiawan"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Hendra Wijaya"}]'::jsonb, 6
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'k2', 'komisi', '02', 'Komisi Diakonia & Kesehatan', 'Dkn. Ruth Situmorang', '[{"role":"KETUA","name":"Dkn. Ruth Situmorang"},{"role":"SEKRETARIS","name":"Ibu Indah Lestari"},{"role":"ANGGOTA","name":"dr. Samuel Wijaya"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Lukas Prasetyo"}]'::jsonb, 7
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'k3', 'komisi', '03', 'Komisi Musik Gerejawi & Multimedia', 'Sdr. Calvin Nugroho', '[{"role":"KETUA","name":"Sdr. Calvin Nugroho"},{"role":"SEKRETARIS","name":"Sdri. Priscilla Tania"},{"role":"ANGGOTA","name":"Sdr. Kevin Suryadi"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Daniel Pattinama"}]'::jsonb, 8
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.organization_units (
  id, type, abbr, full_name, chair_name, members, sort_order
) VALUES (
  'k4', 'komisi', '04', 'Komisi Rumah Tangga & Pemeliharaan Gedung', 'Bpk. Herman Kusnadi', '[{"role":"KETUA","name":"Bpk. Herman Kusnadi"},{"role":"SEKRETARIS","name":"Bpk. Teguh Santoso"},{"role":"ANGGOTA","name":"Bpk. Rudy Hartanto"},{"role":"PENDAMPING (PENATUA)","name":"Pnt. Samuel Tjahjadi"}]'::jsonb, 9
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.history_eras (
  id, label, year, title, text, stone_count, image_id, sort_order
) VALUES (
  'era-1', 'I · BENIH', '1978', 'Awal mula persekutuan', 'Dimulai oleh dua belas keluarga yang berkumpul setiap Jumat malam dari rumah ke rumah untuk berdoa dan memuji Tuhan di kawasan selatan Jakarta.', 1, 'media-era-1', 0
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.history_eras (
  id, label, year, title, text, stone_count, image_id, sort_order
) VALUES (
  'era-2', 'II · TUMBUH', '1986', 'Dilembagakan menjadi jemaat mandiri', 'Peresmian sebagai jemaat mandiri GPIB, pelantikan majelis pertama, dan terbentuknya unit pelayanan anak, pemuda, hingga kaum ibu.', 2, 'media-era-2', 1
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.history_eras (
  id, label, year, title, text, stone_count, image_id, sort_order
) VALUES (
  'era-3', 'III · RUMAH', '1997', 'Gedung gereja berdiri', 'Peletakan batu pertama hingga pentahbisan gedung ibadah utama melalui gotong royong seluruh keluarga jemaat dan dukungan berbagai pihak.', 3, 'media-era-3', 2
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.history_eras (
  id, label, year, title, text, stone_count, image_id, sort_order
) VALUES (
  'era-4', 'IV · HARI INI', '2026', 'Tembok yang terus dibangun', 'Kini 78 kepala keluarga bertumbuh bersama lewat ibadah, pelayanan Pelkat, dan Komisi—meneruskan semangat Nehemia 2:18 di era digital.', 4, 'media-era-4', 3
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.media_assets (
  id, title, caption, credit, slot_label, is_placeholder, storage_path, data_url, uploaded_at
) VALUES (
  'media-natal-prep', 'Foto Kegiatan Persiapan Natal', 'Suasana latihan paduan suara jemaat dan panitia Natal.', 'Dokumentasi Jemaat', 'FOTO KEGIATAN',
  TRUE, NULL, NULL, 'Placeholder bawaan'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.media_assets (
  id, title, caption, credit, slot_label, is_placeholder, storage_path, data_url, uploaded_at
) VALUES (
  'media-era-1', 'Arsip Foto Era Benih (1978)', 'Dokumentasi awal persekutuan keluarga perintis.', 'Arsip Majelis', 'ARSIP FOTO',
  TRUE, NULL, NULL, 'Placeholder bawaan'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.media_assets (
  id, title, caption, credit, slot_label, is_placeholder, storage_path, data_url, uploaded_at
) VALUES (
  'media-era-2', 'Arsip Foto Era Tumbuh (1986)', 'Ibadah pelembagaan GPIB Jemaat Nehemia.', 'Arsip Majelis', 'ARSIP FOTO',
  TRUE, NULL, NULL, 'Placeholder bawaan'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.media_assets (
  id, title, caption, credit, slot_label, is_placeholder, storage_path, data_url, uploaded_at
) VALUES (
  'media-era-3', 'Arsip Foto Pembangunan Gedung (1997)', 'Peletakan batu pertama gedung gereja.', 'Arsip Majelis', 'ARSIP FOTO',
  TRUE, NULL, NULL, 'Placeholder bawaan'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.media_assets (
  id, title, caption, credit, slot_label, is_placeholder, storage_path, data_url, uploaded_at
) VALUES (
  'media-era-4', 'Arsip Foto Jemaat Hari Ini (2026)', 'Kebersamaan warga jemaat dalam ibadah raya.', 'Tim Multimedia', 'ARSIP FOTO',
  TRUE, NULL, NULL, 'Placeholder bawaan'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.audit_logs (
  id, actor, role, action, when_label
) VALUES (
  'log-1', 'Pnt. Daniel Pattinama', 'sekretariat', 'memperbarui jadwal PKB', '2 jam lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.audit_logs (
  id, actor, role, action, when_label
) VALUES (
  'log-2', 'Sekretariat Majelis', 'sekretariat', 'menerbitkan Warta Jemaat edisi terbaru', 'Kemarin, 16.20'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.audit_logs (
  id, actor, role, action, when_label
) VALUES (
  'log-3', 'Tim Multimedia', 'editor', 'menambahkan slot dokumentasi galeri Adven', 'Kemarin, 10.05'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.audit_logs (
  id, actor, role, action, when_label
) VALUES (
  'log-4', 'Super Admin', 'super', 'mengatur cakupan akses Editor Pelkat', '3 hari lalu'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.inbox_submissions (
  id, kind, sender_name, contact_info, subject, message, created_at_label, status
) VALUES (
  'inb-1', 'doa', 'Kel. Simatupang (Wilayah II)', 'Melalui formulir PWA', 'Pokok Doa Pemulihan Kesehatan',
  'Mohon dukungan doa jemaat bagi pemulihan Ibu M. Simatupang pasca perawatan di rumah sakit.', 'Hari ini, 09.15', 'baru'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO public.inbox_submissions (
  id, kind, sender_name, contact_info, subject, message, created_at_label, status
) VALUES (
  'inb-2', 'tulisan', 'Sdri. Hanna Wulandari (GP)', 'gp@gpibnehemia.or.id', 'Liputan Kunjungan Kasih GP Desember',
  'Ringkasan kegiatan kunjungan kasih pemuda ke panti werdha untuk dimuat di rubrik Warta & Berita.', 'Kemarin, 19.40', 'baru'
) ON CONFLICT (id) DO NOTHING;
