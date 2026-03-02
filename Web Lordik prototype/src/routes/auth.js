import { parseBody, json } from '../utils/http.js';
import { hashPassword, createSession } from '../auth/session.js';

export const handleAuthRoutes = async ({ req, res, url, actor, service }) => {
  if (req.method === 'POST' && url.pathname === '/auth/login') {
    const body = await parseBody(req);
    const user = service.findUserByUsername(body.username);

    if (!user || user.status !== 'active' || user.password !== hashPassword(body.password || '')) {
      return json(res, 401, { message: 'Username/password salah.' });
    }

    const session = createSession(user);
    return json(res, 200, {
      message: 'Login berhasil.',
      token: session.token,
      user: session.actor,
    });
  }

  if (req.method === 'GET' && url.pathname === '/auth/me') {
    if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });
    return json(res, 200, actor);
  }

  return false;
};
