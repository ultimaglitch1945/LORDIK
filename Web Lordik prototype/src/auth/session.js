import crypto from 'node:crypto';

const sessions = new Map();

export const hashPassword = (plain) => crypto.createHash('sha256').update(plain).digest('hex');

export const createSession = (user) => {
  const token = crypto.randomBytes(24).toString('hex');
  const actor = { id_user: user.id_user, username: user.username, role: user.role };
  sessions.set(token, actor);
  return { token, actor };
};

export const getSessionFromRequest = (req) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  return token ? sessions.get(token) : null;
};

export const clearSession = (token) => sessions.delete(token);
