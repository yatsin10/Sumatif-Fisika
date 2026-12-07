import { processGradeEssays, readJsonBody } from './_backend.js';

function sendJson(res, statusCode, data) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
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
    if (req.method !== 'POST') {
      return sendJson(res, 405, { error: 'Method not allowed' });
    }

    const body = await readJsonBody(req);
    const result = await processGradeEssays(body);
    return sendJson(res, result.status, result.body);
  } catch (err) {
    console.error('[api/grade-essays fatal]', err);
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Kesalahan internal server penilaian AI.',
    });
  }
}
