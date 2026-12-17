/* Pośrednik Świata Eko Efki: dokłada klucz Pl@ntNet, którego nie wolno trzymać w publicznej apce.
   Klucz to sekret PLANTNET_KEY ustawiony w Cloudflare – nie ma go w tym pliku ani w repozytorium. */
const SITE = 'https://anitka8.github.io';
const API = 'https://my-api.plantnet.org/v2/';
const PATHS = {
  '/identify': 'identify/all?lang=pl&nb-results=5',
  '/diseases': 'diseases/identify?lang=pl&nb-results=4&include-related-images=true'
};
const MAX = 3 * 1024 * 1024;

/* „oglądanie” zdjęcia: model z Cloudflare wskazuje objawy z listy apki (klucze i nazwy jak w js/data.js) */
const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const SYMPTOMS = [
  ["yellow", "🟡 Żółte liście"],
  ["brown", "🟤 Brązowe końce lub plamy"],
  ["drop", "🌸 Opadają kwiaty lub pąki"],
  ["soft", "🥀 Miękka, więdnie"],
  ["pale", "⬜ Blada, wyciągnięta"],
  ["bugs", "🕷️ Robaczki, pajęczynki, naloty"],
  ["wrinkle", "💦 Pomarszczona (kaktus, sukulent)"],
  ["powder", "🤍 Biały mączysty nalot"],
  ["spots", "⚫ Czarne lub brunatne kropki"],
  ["holes", "🕳️ Dziury i obgryzione brzegi"],
  ["flies", "🦟 Muszki nad ziemią"],
  ["rot", "🟫 Gnije u nasady"],
  ["fall", "🍂 Opadają liście"],
  ["curl", "🌀 Zwinięte lub pofalowane liście"],
  ["crisp", "🏜️ Suche, chrupiące liście"],
  ["sticky", "🍯 Lepkie liście"],
  ["sunburn", "☀️ Jasne, wypalone plamy"],
  ["mold", "🍄 Pleśń lub grzybki na ziemi"],
  ["stunted", "🐌 Nie rośnie"],
  ["nobloom", "🌷 Nie chce kwitnąć"],
  ["crack", "💥 Pęka łodyga, liść lub kaktus"],
  ["red", "🔴 Czerwienieje lub fioletowieje"],
  ["veins", "🍃 Żółte liście, zielone żyłki"],
  ["mosaic", "🎨 Dziwne wzory, mozaika na liściach"],
  ["silver", "🌫️ Srebrzyste smugi i plamki"],
  ["cotton", "☁️ Białe kłaczki jak wata"],
  ["whitefly", "🦋 Białe muszki podrywają się z liści"],
  ["scale", "🐚 Brązowe tarczki na łodydze"],
  ["bite", "🐱 Nadgryziona przez zwierzaka"],
  ["smell", "👃 Brzydki zapach z doniczki"],
  ["rootsout", "🌱 Korzenie wychodzą z doniczki"],
  ["water", "🚰 Woda stoi albo od razu przelatuje"],
  ["lean", "↗️ Przechyla się lub przewraca"],
  ["smallleaf", "🔎 Nowe liście małe lub zniekształcone"],
  ["cork", "🌵 Kaktus drewnieje, brązowa skorupa"],
  ["budsdry", "🥀 Pąki i kwiaty szybko schną"]
];
const ASK = 'You are a plant doctor looking at a photo. First write two short sentences in English: which colours do the LEAVES have (look at every part of the plant, also the edges and lower leaves), and is there any damage, pest or wilting. ' +
  'Then, on the last line, answer with JSON {"objawy":["key"]} choosing from the list below only what you just described (at most 4, most obvious first; empty list if the plant looks healthy). ' +
  'Background, pot, floor, fruits, flowers, spines and bark are not symptoms. List (keys = Polish labels):\n' + SYMPTOMS.map(s => s[0] + ' = ' + s[1]).join('\n');

async function look(photo, env) {
  const bytes = new Uint8Array(await photo.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
  const out = await env.AI.run(MODEL, {
    messages: [{ role: 'user', content: [{ type: 'text', text: ASK }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + btoa(bin) } }] }],
    max_tokens: 500, temperature: 0, chat_template_kwargs: { enable_thinking: false }
  });
  const text = String(out?.choices?.[0]?.message?.content ?? out?.response ?? '');
  const answer = JSON.parse((text.match(/\{[^{}]*\}(?![\s\S]*\{)/) || ['null'])[0]); /* zdrowa roślina: {} */
  if (!answer || typeof answer !== 'object') throw new Error('odpowiedź: ' + text.slice(0, 200));
  const found = Array.isArray(answer.objawy) ? answer.objawy : [];
  return reply(200, JSON.stringify({ objawy: SYMPTOMS.map(s => s[0]).filter(k => found.includes(k)).slice(0, 4) }));
}

function reply(status, body) {
  return new Response(body || '{}', { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': SITE, 'Cache-Control': 'no-store' } });
}

export default {
  async fetch(request, env) {
    const name = new URL(request.url).pathname, path = PATHS[name], seeing = name === '/look';
    if (!path && !seeing) return reply(404);
    if (request.headers.get('Origin') !== SITE) return reply(403);
    if (request.method !== 'POST') return reply(405);
    if (+request.headers.get('Content-Length') > MAX) return reply(413);
    if (!seeing && !env.PLANTNET_KEY) return reply(503);
    if (env.LIMIT) {
      const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || '?' });
      if (!success) return reply(429);
    }
    let photo;
    try { photo = (await request.formData()).get('images'); } catch (e) { return reply(400); }
    if (!photo || typeof photo === 'string' || photo.size > MAX) return reply(400);

    if (seeing) {
      try { return await look(photo, env); } catch (e) { console.log(String(e)); return reply(502); }
    }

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
