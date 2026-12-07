import {
  handleDeleteSubmission,
  handleListSubmissions,
  handleSubmitAttempt,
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

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const result = await handleSubmitAttempt(body);
      return sendJson(res, result.status, result.body);
    }

    if (req.method === 'GET') {
      const result = await handleListSubmissions(authHeader);
      return sendJson(res, result.status, result.body);
    }

    if (req.method === 'DELETE') {
      const rawId = req.query?.attemptId;
      let attemptId = Array.isArray(rawId) ? rawId[0] || '' : rawId || '';
      if (!attemptId && req.url) {
        const parsedUrl = new URL(req.url, 'http://localhost');
        attemptId = parsedUrl.searchParams.get('attemptId') || '';
      }
      const result = await handleDeleteSubmission(authHeader, attemptId);
      return sendJson(res, result.status, result.body);
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    console.error('[api/submissions fatal]', err);
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Kesalahan internal server submissions.',
    });
  }
}
