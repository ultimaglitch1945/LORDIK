import { parseBody, json } from '../utils/http.js';

export const handlePelamarRoutes = async ({ req, res, url, actor, service }) => {
  if (!url.pathname.startsWith('/api/pelamar')) return false;

  if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });
  if (actor.role !== 'pelamar') return json(res, 403, { message: 'Akses ditolak.' });

  if (req.method === 'POST' && url.pathname === '/api/pelamar/lamaran') {
    const body = await parseBody(req);
    const result = service.createLamaranPelamar(actor.id_user, body.id_lowongan);
    return json(res, result.code, { message: result.message });
  }

  if (req.method === 'GET' && url.pathname === '/api/pelamar/riwayat-lamaran') {
    return json(res, 200, service.listRiwayatLamaranPelamar(actor.id_user));
  }

  return false;
};
