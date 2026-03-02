import { parseBody, json } from '../utils/http.js';

const allowedStatus = ['Diproses', 'Diterima', 'Ditolak'];

export const handlePerusahaanRoutes = async ({ req, res, url, actor, service }) => {
  if (!url.pathname.startsWith('/api/perusahaan')) return false;

  if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });
  if (actor.role !== 'perusahaan') return json(res, 403, { message: 'Akses ditolak.' });

  if (req.method === 'POST' && url.pathname === '/api/perusahaan/lowongan') {
    const body = await parseBody(req);
    if (!body.posisi || !body.deskripsi || !body.kualifikasi) {
      return json(res, 400, { message: 'Field wajib belum lengkap.' });
    }

    const result = service.createLowonganPerusahaan(actor.id_user, body);
    return json(res, result.code, { message: result.message });
  }

  if (req.method === 'GET' && url.pathname === '/api/perusahaan/pelamar') {
    return json(res, 200, service.listPelamarPerusahaan(actor.id_user));
  }

  if (req.method === 'PATCH' && /^\/api\/perusahaan\/pelamar\/\d\/status$/.test(url.pathname)) {
    const body = await parseBody(req);
    if (!allowedStatus.includes(body.status)) {
      return json(res, 400, { message: 'Status tidak valid.' });
    }

    const idLamaran = Number(url.pathname.split('/')[4]);
    const result = service.updateStatusPelamarPerusahaan(actor.id_user, idLamaran, body.status);
    return json(res, result.code, { message: result.message });
  }

  return false;
};
