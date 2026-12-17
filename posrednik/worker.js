/* Pośrednik Świata Eko Efki: dokłada klucz Pl@ntNet, którego nie wolno trzymać w publicznej apce.
   Klucz to sekret PLANTNET_KEY ustawiony w Cloudflare – nie ma go w tym pliku ani w repozytorium. */
const SITE = 'https://anitka8.github.io';
const API = 'https://my-api.plantnet.org/v2/';
const PATHS = {
  '/identify': 'identify/all?lang=pl&nb-results=5',
  '/diseases': 'diseases/identify?lang=pl&nb-results=4&include-related-images=true'
};
const MAX = 3 * 1024 * 1024;

function reply(status, body) {
  return new Response(body || '{}', { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': SITE, 'Cache-Control': 'no-store' } });
}

export default {
  async fetch(request, env) {
    const path = PATHS[new URL(request.url).pathname];
    if (!path) return reply(404);
    if (request.headers.get('Origin') !== SITE) return reply(403);
    if (request.method !== 'POST') return reply(405);
    if (+request.headers.get('Content-Length') > MAX) return reply(413);
    if (!env.PLANTNET_KEY) return reply(503);
    if (env.LIMIT) {
      const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || '?' });
      if (!success) return reply(429);
    }
    let photo;
    try { photo = (await request.formData()).get('images'); } catch (e) { return reply(400); }
    if (!photo || typeof photo === 'string' || photo.size > MAX) return reply(400);

    function ask(headers) {
      const f = new FormData(); f.append('organs', 'auto'); f.append('images', photo, 'foto.jpg');
      return fetch(API + path + '&api-key=' + encodeURIComponent(env.PLANTNET_KEY.trim()), { method: 'POST', body: f, headers });
    }
    let r = await ask({});
    /* klucz z zaznaczonym „expose my API key” przyjmuje tylko zapytania z dozwoloną domeną */
    if (r.status === 401 || r.status === 403) r = await ask({ Origin: SITE });
    return reply(r.status, await r.text());
  }
};
