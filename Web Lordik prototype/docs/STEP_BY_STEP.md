# STEP BY STEP PENGERJAAN LORDIK

Dokumen ini dipakai sebagai urutan kerja coding agar implementasi tidak melompat-lompat.

## Step 1 — Setup & Validasi Lingkungan
1. Pastikan Node.js versi modern tersedia.
2. Jalankan server dan test baseline:
   - `npm start`
   - `npm test`

## Step 2 — Database First
1. Buat/cek schema di `db/schema.sql`.
2. Pastikan relasi FK antar tabel sudah benar.
3. Tambahkan constraint:
   - role user terbatas
   - status lamaran terbatas
   - kombinasi `(id_lowongan, id_alumni)` unik
4. Isi `db/seed.sql` untuk akun dummy tiap role.

## Step 3 — Layer Database Bootstrap
1. Implementasi pembuka koneksi DB di `src/db.js`.
2. Jalankan schema otomatis saat startup.
3. Jalankan seed hanya jika tabel users kosong.

## Step 4 — Pisah Service (Business Logic)
1. Tempatkan logic query pada `src/services/lordikService.js`.
2. Pisahkan fungsi per use-case:
   - login lookup
   - list lowongan
   - create lamaran
   - list riwayat pelamar
   - list/update pelamar perusahaan
   - ringkasan admin

## Step 5 — Pisah Route per Modul (Role-Based)
1. `src/routes/auth.js`
2. `src/routes/lowongan.js`
3. `src/routes/pelamar.js`
4. `src/routes/perusahaan.js`
5. `src/routes/admin.js`

Semua route memvalidasi autentikasi dan role sesuai kebutuhan.

## Step 6 — Komposisi App
1. Di `src/app.js`, gabungkan semua route handler modular.
2. Tambahkan static file serving dari `public/`.
3. Sediakan endpoint health check.

## Step 7 — Frontend Integrasi
1. Buat halaman login dan dashboard role-based di `public/index.html`.
2. Integrasikan API dari `public/main.js`.
3. Styling minimal di `public/style.css`.

## Step 8 — Pengujian
1. Uji otomatis di `test/app.test.js` dengan alur utama:
   - health
   - login pelamar
   - apply  duplicate reject
   - login perusahaan  update status
2. Jalankan `npm test` sampai hijau.

## Step 9 — Iterasi Fitur Berikutnya (Lanjutan)
1. CRUD admin lengkap.
2. Export PDF/Excel.
3. Upload CV.
4. Notifikasi email.
5. Hardening security (bcrypt/JWT expiry/rate-limit/audit log).
