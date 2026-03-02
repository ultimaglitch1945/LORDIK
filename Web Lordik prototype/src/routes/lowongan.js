import { json } from '../utils/http.js';

export const handleLowonganRoutes = ({ req, res, url, actor, service }) => {
  if (req.method === 'GET' && url.pathname === '/api/lowongan') {
    if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });

    const status = url.searchParams.get('status') || 'aktif';
    const posisi = url.searchParams.get('posisi') || '';
    const data = service.listLowonganAktif(posisi, status);
    return json(res, 200, data);
  }

  return false;
};
