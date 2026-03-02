INSERT INTO users (username,password,role,status) VALUES
('admin','240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9','admin','active'),
('alumni1','21f9625281286b202ff70fd512c9731c8ca5182ad3cc8daccd999491615210a2','pelamar','active'),
('ptmaju','eecdadc457aad3cd638f24992c76f941e1a078932b982c71f4ec6dcb22da3432','perusahaan','active');

INSERT INTO alumni (nama,jurusan,tahun_lulus,no_hp,email,id_user)
VALUES ('Budi Santoso','RPL',2023,'081234567890','budi@alumni.com',2);

INSERT INTO perusahaan (nama_perusahaan,alamat,email,no_hp,id_user,approved)
VALUES ('PT Maju Jaya','Surabaya','hrd@ptmaju.co.id','082222222222',3,1);

INSERT INTO lowongan (id_perusahaan,posisi,deskripsi,kualifikasi,tanggal_posting,status_lowongan)
VALUES (1,'Junior Web Developer','Membangun dan memelihara aplikasi web internal.','Lulusan SMK RPL, paham dasar JavaScript.',datetime('now'),'aktif');