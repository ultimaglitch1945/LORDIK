# LORDIK Fullstack (Frontend  Backend  Database)

LORDIK adalah web app lowongan kerja digital BKK SMKN 10 Surabaya untuk 3 role:
- Admin BKK
- Pelamar (Alumni)
- Perusahaan

## Stack
- Backend  Frontend server: Node.js (HTTP native)
- Database: SQLite (`node:sqlite`)
- Frontend: HTML  CSS  Vanilla JS

## Struktur
- `public/` : frontend web app
- `src/` : backend API  server
- `db/schema.sql` : desain database
- `db/seed.sql` : data awal

## Jalankan
```bash
npm start
```
Akses di: `http://localhost:3000`

## Akun Seed
- admin / admin123
- alumni1 / alumni123
- ptmaju / perusahaan123

## Fitur Sesuai Rancangan
- Login  role session
- Pelamar: lihat/filter lowongan, melamar, riwayat lamaran
- Perusahaan: tambah lowongan, lihat pelamar, ubah status lamaran
- Admin: ringkasan data dashboard

## Testing
```bash
npm test
```

## Tahapan Coding (Step-by-Step) yang Dipakai di Kode

Tahapan implementasi dipisah per modul supaya aman dan mudah dicek:

1. **Database**
   - Definisikan schema relasional (`users`, `alumni`, `perusahaan`, `lowongan`, `lamaran`).
   - Tambahkan constraint penting (role check, status check, unique lamaran).
2. **Auth**
   - Login  pembuatan session token.
   - Endpoint cek user login (`/auth/me`).
3. **Pelamar**
   - Lihat lowongan.
   - Apply lowongan dengan validasi anti-duplikasi.
   - Riwayat lamaran.
4. **Perusahaan**
   - Tambah lowongan.
   - Lihat daftar pelamar.
   - Ubah status lamaran (`Diproses`, `Diterima`, `Ditolak`).
5. **Admin**
   - Ringkasan dashboard.
6. **Frontend**
   - Login page  panel role-based (`admin`, `pelamar`, `perusahaan`).
7. **Testing Integrasi**
   - Jalur utama login → apply → update status.

Dokumen detail tahapan ada di: `docs/STEP_BY_STEP.md`.
