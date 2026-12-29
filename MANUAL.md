# AI Smart Interviewer: Manual & Tutorial

## Fitur (ID)
- **Status**: tulisan "● ..." di atas panel menggantikan lingkaran. Hijau mendengarkan/siap, kuning berpikir, merah jeda/masalah. Ukurannya ikut A−/A+. Geser tulisan itu untuk memindah panel (Android); ketuk 2x untuk keluar dari Simple.
- **Kecilkan**: Android jadi label "● AI" (ketuk = buka, tahan = jeda, geser = pindah). HTML jadi tulisan status (klik = buka).
- **Jawaban AI** selalu OFF saat dibuka. Saat OFF tidak ada request Gemini.
- **Pertanyaan otomatis**: hanya pertanyaan yang dikirim. Basa-basi, dobel, dan suara bacaan jawabanmu disaring. Kotak "Terdengar": tekan lama untuk minta jawaban (HTML: bisa klik kanan).
- **Kepekaan**: 1 Hemat, 2 Seimbang, 3 Sensitif.
- **Bahasa interview**: id-id, id-en, en-id, en-en (pertanyaan-jawaban). Pilih sebelum mulai.
- **Bahasa aplikasi**: tombol "Bahasa aplikasi".

## Features (EN)
- **Status text** at the top replaces the circle: green listening/ready, yellow thinking, red paused/problem. Follows A−/A+. Drag it to move the panel (Android); double tap to leave Simple.
- **Minimize**: a "● AI" label on Android (tap open, hold pause, drag), the status text in HTML.
- **AI answer** starts OFF. No Gemini requests while OFF.
- **Auto detection**: only questions are sent. Long press a "Heard" box to force an answer.
- **Sensitivity**: 1 Saver, 2 Balanced, 3 Sensitive. **Interview language**: choose before starting.

## Pasang / Install
Letak tombol GitHub dan Supabase bisa sedikit berbeda tergantung versi tampilannya.

### 1. Supabase (wajib dulu)
1. Buka supabase.com > **Sign in** (kanan atas) > klik proyekmu.
2. Menu kiri, ikon **Edge Functions** > klik **jawab**.
3. Klik tab **Code** (atas, di samping Overview/Logs/Details).
4. Klik di dalam editor, Ctrl+A, hapus, tempel seluruh isi `jawab.ts`.
5. Klik **Deploy updates** (kanan bawah editor), konfirmasi bila diminta. Database dan Secrets tidak perlu diubah.

### 2. GitHub
1. Ekstrak zip UPGRADE di HP/laptop (hasil: `index.html`, `project.zip`, `jawab.ts`, `MANUAL.md`). **`project.zip` jangan diekstrak.**
2. Buka github.com > foto profil (kanan atas) > **Your repositories** > repo aplikasimu.
3. Di tab **Code**, klik **Add file** (kanan atas daftar file, di samping tombol hijau **Code**) > **Upload files**.
4. Klik **choose your files** (tengah), pilih `index.html`, `project.zip`, `MANUAL.md`.
5. Gulir ke bawah, klik tombol hijau **Commit changes** (di samping **Cancel**).

Zip LENGKAP dipakai kalau mau isi ulang repo: unggah semua isinya dengan cara sama. `build.yml` tempatnya di `.github/workflows/build.yml` (kalau sudah ada, biarkan).

### 3. Ambil APK
1. Tab **Actions** (atas, di samping Pull requests) > klik **build** paling atas, tunggu centang hijau.
2. Gulir ke **Artifacts** (bawah) > klik **apk** > ekstrak > `app-debug.apk`.
3. Di HP ketuk file itu > **Instal / Update**. Kalau merah, buka job **apk**, salin baris error.

### 4. Android
1. Buka aplikasi > isi Email, Password > **LOGIN**.
2. Izinkan overlay lewat **Kasih Izin Overlay**.
3. Di layar yang sama, di bawah CV: tombol **Bahasa: en-en** (ketuk berulang untuk ganti), **Kepekaan**, **Bahasa aplikasi**.
4. Gulir ke atas > **MULAI DENGARKAN** (kalau diminta izin mikrofon, izinkan lalu ketuk lagi).
5. Panel muncul. Status di paling atas. **Jawaban AI: OFF** ada di bawah tombol jeda, di kiri **Auto scroll**. Ketuk untuk ON.
6. Ganti bahasa interview: **Matikan**, ubah, **MULAI DENGARKAN** lagi.

### 5. HTML (laptop, Chrome)
1. Buka alamat github.io kamu, tekan Ctrl+F5.
2. Kolom kiri: **Akun** > Login. Pilih **Bahasa interview** (di atas tombol 1).
3. **1. Buka Overlay** > **2. Tangkap Suara** (tepat di bawahnya) > pilih tab, nyalakan **bagikan audio tab** > **Bagikan**.
4. Di jendela melayang, klik **Jawaban AI: OFF** jadi ON.

### 6. Uji
1. Status: ucapkan sesuatu, tahan tombol jeda (merah), ketuk **A+** (status membesar).
2. AI OFF: ajukan pertanyaan; hanya muncul tulisan.
3. AI ON: "okay thank you" tidak dijawab; "What is your duty as AB?" dijawab otomatis, lamanya tertulis di label jawaban.
4. Coba id-id, id-en, en-id satu per satu.
5. Bahasa: layar aplikasi Android (13+) menampilkan status en dan id. Kalau belum ada: **Setelan HP > Aplikasi > Google > pengenalan suara offline (nama menu beda tiap HP) > Semua > unduh Indonesia**. Di laptop: Chrome **⋮ > Setelan > Bahasa > Tambahkan bahasa**. Setelah update aplikasi tidak ada unduhan bahasa dari aplikasi.

## Scan Live Caption / Interpreter (Android)
1. Perbarui fungsi `jawab` di Supabase (untuk mode Terjemahkan). 2. MULAI DENGARKAN. 3. Ketuk bubble **● AI** (tepi layar) > **Scan Live Caption** / **Scan Interpreter** > izinkan rekam layar (**Mulai sekarang**). 4. Geser kotak dengan **✥** (kiri atas), atur ukuran dengan **↘** (kanan bawah). Panel dan bubble jangan menutupi kotak. 5. Ketuk **Jawaban AI: OFF** jadi ON. 6. Fungsi Jawab/Terjemahkan diganti di menu bubble. **Mikrofon** di menu menghentikan scan.
EN: tap the bubble, choose a scan source, allow screen capture, drag ✥ to move and ↘ to resize the box, turn AI answer ON.

### Kunci & sembunyikan kotak
Tombol **🔓** di kanan atas kotak: ketuk untuk mengunci sekaligus menyembunyikan, ketuk **🔒** untuk membuka. Menu bubble **Kotak terlihat** mengatur 80/50/25%. **Fungsi: Terjemahkan** bekerja walau Jawaban AI OFF dan memakai kuota Gemini.

## v2.2
Fungsi **Terjemahkan**: mesin di perangkat (APK: ML Kit; web laptop: Chrome), tanpa token; paket bahasa diunduh sekali. Fungsi **Jawab**: Gemini mengoreksi, menjawab, dan menerjemahkan dalam satu request. Basa-basi (oke, good, let's move on) tidak dikirim. Web: pilih **Fungsi** di atas **Kepekaan**; APK: menu bubble.
