PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id_user INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','pelamar','perusahaan')),
  status TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS alumni (
  id_alumni INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  jurusan TEXT NOT NULL,
  tahun_lulus INTEGER NOT NULL,
  no_hp TEXT,
  email TEXT,
  id_user INTEGER UNIQUE NOT NULL,
  FOREIGN KEY (id_user) REFERENCES users(id_user) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS perusahaan (
  id_perusahaan INTEGER PRIMARY KEY AUTOINCREMENT,
  nama_perusahaan TEXT NOT NULL,
  alamat TEXT,
  email TEXT,
  no_hp TEXT,
  id_user INTEGER UNIQUE NOT NULL,
  approved INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (id_user) REFERENCES users(id_user) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lowongan (
  id_lowongan INTEGER PRIMARY KEY AUTOINCREMENT,
  id_perusahaan INTEGER NOT NULL,
  posisi TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  kualifikasi TEXT NOT NULL,
  tanggal_posting TEXT NOT NULL,
  status_lowongan TEXT NOT NULL DEFAULT 'aktif',
  FOREIGN KEY (id_perusahaan) REFERENCES perusahaan(id_perusahaan) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lamaran (
  id_lamaran INTEGER PRIMARY KEY AUTOINCREMENT,
  id_lowongan INTEGER NOT NULL,
  id_alumni INTEGER NOT NULL,
  tanggal_lamar TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Diproses' CHECK (status IN ('Diproses','Diterima','Ditolak')),
  UNIQUE(id_lowongan,id_alumni),
  FOREIGN KEY (id_lowongan) REFERENCES lowongan(id_lowongan) ON DELETE CASCADE,
  FOREIGN KEY (id_alumni) REFERENCES alumni(id_alumni) ON DELETE CASCADE
);