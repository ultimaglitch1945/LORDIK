import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createDb } from './db.js';
import { getSessionFromRequest } from './auth/session.js';
import { json } from './utils/http.js';
import { createLordikService } from './services/lordikService.js';
import { handleAuthRoutes } from './routes/auth.js';
import { handleLowonganRoutes } from './routes/lowongan.js';
import { handlePelamarRoutes } from './routes/pelamar.js';
import { handlePerusahaanRoutes } from './routes/perusahaan.js';
import { handleAdminRoutes } from './routes/admin.js';

const publicDir = path.join(process.cwd(), 'public');

const serveStatic = (urlPath, res) => {
  const target = urlPath === '/' ? '/index.html' : urlPath;
  const filePath = path.join(publicDir, target);
  if (!filePath.startsWith(publicDir) || !fs.existsSync(filePath)) return false;

  const ext = path.extname(filePath);
  const contentType =
    ext === '.html'
      ? 'text/html'
      : ext === '.css'
        ? 'text/css'
        : ext === '.js'
          ? 'application/javascript'
          : 'text/plain';

  res.writeHead(200, { 'Content-Type': contentType });
  res.end(fs.readFileSync(filePath));
  return true;
};

export const createApp = (db = createDb()) => {
  const service = createLordikService(db);

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const actor = getSessionFromRequest(req);

    if (!url.pathname.startsWith('/api') && !url.pathname.startsWith('/auth') && serveStatic(url.pathname, res)) {
      return;
    }

    if (req.method === 'GET' && url.pathname === '/health') {
      return json(res, 200, { status: 'ok', app: 'LORDIK Fullstack' });
    }

    const ctx = { req, res, url, actor, service };

    if ((await handleAuthRoutes(ctx)) !== false) return;
    if (handleLowonganRoutes(ctx) !== false) return;
    if ((await handlePelamarRoutes(ctx)) !== false) return;
    if ((await handlePerusahaanRoutes(ctx)) !== false) return;
    if (handleAdminRoutes(ctx) !== false) return;

    if (req.method === 'GET' && url.pathname === '/api/dashboard') {
      if (!actor) return json(res, 401, { message: 'Token tidak valid atau tidak ditemukan.' });
      return json(res, 200, { message: `Selamat datang di dashboard ${actor.role}.`, role: actor.role });
    }

    return json(res, 404, { message: 'Endpoint tidak ditemukan.' });
  });
};
