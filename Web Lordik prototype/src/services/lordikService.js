export const createLordikService = (db) => {
  const findUserByUsername = (username) =>
    db.prepare('SELECT id_user, username, password, role, status FROM users WHERE username = ?').get(username);

  const listLowonganAktif = (posisiFilter = '', status = 'aktif') =>
    db
      .prepare(
        `SELECT l.*, p.nama_perusahaan
         FROM lowongan l
         JOIN perusahaan p ON p.id_perusahaan = l.id_perusahaan
         WHERE l.status_lowongan = ? AND lower(l.posisi) LIKE ?
         ORDER BY l.id_lowongan DESC`,
      )
      .all(status, `%${String(posisiFilter).toLowerCase()}%`);

  const createLamaranPelamar = (idUser, idLowongan) => {
    const alumni = db.prepare('SELECT id_alumni FROM alumni WHERE id_user = ?').get(idUser);
    const lowongan = db
      .prepare('SELECT id_lowongan FROM lowongan WHERE id_lowongan = ? AND status_lowongan = ?')
      .get(idLowongan, 'aktif');

    if (!alumni || !lowongan) return { ok: false, code: 404, message: 'Data alumni/lowongan tidak ditemukan.' };

    const existing = db
      .prepare('SELECT id_lamaran FROM lamaran WHERE id_lowongan = ? AND id_alumni = ?')
      .get(idLowongan, alumni.id_alumni);

    if (existing) return { ok: false, code: 409, message: 'Anda sudah pernah melamar pada lowongan ini.' };

    db.prepare("INSERT INTO lamaran (id_lowongan, id_alumni, tanggal_lamar, status) VALUES (?, ?, datetime('now'), ?)").run(
      idLowongan,
      alumni.id_alumni,
      'Diproses',
    );

    return { ok: true, code: 201, message: 'Lamaran berhasil dikirim.' };
  };

  const listRiwayatLamaranPelamar = (idUser) =>
    db
      .prepare(
        `SELECT la.id_lamaran, la.tanggal_lamar, la.status, lo.posisi, pr.nama_perusahaan
         FROM lamaran la
         JOIN alumni al ON al.id_alumni = la.id_alumni
         JOIN lowongan lo ON lo.id_lowongan = la.id_lowongan
         JOIN perusahaan pr ON pr.id_perusahaan = lo.id_perusahaan
         WHERE al.id_user = ?
         ORDER BY la.id_lamaran DESC`,
      )
      .all(idUser);

  const createLowonganPerusahaan = (idUser, payload) => {
    const profile = db.prepare('SELECT id_perusahaan FROM perusahaan WHERE id_user = ?').get(idUser);
    if (!profile) return { ok: false, code: 404, message: 'Profil perusahaan tidak ditemukan.' };

    db.prepare(
      'INSERT INTO lowongan (id_perusahaan, posisi, deskripsi, kualifikasi, tanggal_posting, status_lowongan) VALUES (?, ?, ?, ?, datetime("now"), ?)',
    ).run(profile.id_perusahaan, payload.posisi, payload.deskripsi, payload.kualifikasi, 'aktif');

    return { ok: true, code: 201, message: 'Lowongan berhasil ditambahkan.' };
  };

  const listPelamarPerusahaan = (idUser) =>
    db
      .prepare(
        `SELECT la.id_lamaran, la.status, la.tanggal_lamar, al.nama AS nama_alumni, lo.posisi
         FROM lamaran la
         JOIN alumni al ON al.id_alumni = la.id_alumni
         JOIN lowongan lo ON lo.id_lowongan = la.id_lowongan
         JOIN perusahaan p ON p.id_perusahaan = lo.id_perusahaan
         WHERE p.id_user = ?
         ORDER BY la.id_lamaran DESC`,
      )
      .all(idUser);

  const updateStatusPelamarPerusahaan = (idUser, idLamaran, status) => {
    const result = db
      .prepare(
        `UPDATE lamaran
         SET status = ?
         WHERE id_lamaran = ?
           AND id_lowongan IN (
             SELECT lo.id_lowongan
             FROM lowongan lo
             JOIN perusahaan p ON p.id_perusahaan = lo.id_perusahaan
             WHERE p.id_user = ?
           )`,
      )
      .run(status, idLamaran, idUser);

    if (result.changes === 0) return { ok: false, code: 404, message: 'Lamaran tidak ditemukan.' };
    return { ok: true, code: 200, message: 'Status berhasil diperbarui.' };
  };

  const getAdminRingkasan = () => {
    const count = (table) => db.prepare(`SELECT COUNT(*) AS total FROM ${table}`).get().total;
    return {
      users: count('users'),
      alumni: count('alumni'),
      perusahaan: count('perusahaan'),
      lowongan: count('lowongan'),
      lamaran: count('lamaran'),
    };
  };

  return {
    findUserByUsername,
    listLowonganAktif,
    createLamaranPelamar,
    listRiwayatLamaranPelamar,
    createLowonganPerusahaan,
    listPelamarPerusahaan,
    updateStatusPelamarPerusahaan,
    getAdminRingkasan,
  };
};
