import {
  handleListActiveSessions,
  handleSessionAction,
  readJsonBody,
} from './_backend.js';

function sendJson(res, statusCode, data) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  if (typeof res.status === 'function') {
    const r = res.status(statusCode);
    if (typeof r.json === 'function') {
      return r.json(data);
    }
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  try {
    const authHeader =
      typeof req.headers.authorization === 'string' ? req.headers.authorization : undefined;

    if (req.method === 'GET') {
      const result = await handleListActiveSessions(authHeader);
      return sendJson(res, result.status, result.body);
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const result = await handleSessionAction(authHeader, body);
      return sendJson(res, result.status, result.body);
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    console.error('[api/sessions fatal]', err);
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Kesalahan internal server sesi aktif.',
    });
  }
}
