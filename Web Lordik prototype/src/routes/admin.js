import { json } from '../utils/http.js';

export const handleAdminRoutes = ({ req, res, url, actor, service }) => {
  if (!url.pathname.startsWith('/api/admin')) return false;

  if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });
  if (actor.role !== 'admin') return json(res, 403, { message: 'Akses ditolak.' });

  if (req.method === 'GET' && url.pathname === '/api/admin/ringkasan') {
    return json(res, 200, service.getAdminRingkasan());
  }

  return false;
};
