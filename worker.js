// ═══════════════════════════════════════════════════════
//  CLOUDFLARE WORKER — Roblox CORS Proxy for DonoCatalog
//
//  HOW TO DEPLOY:
//  1. Go to https://workers.cloudflare.com → Sign up (free)
//  2. Workers & Pages → Create application → Create Worker
//  3. Name it "roblox-proxy" → Deploy
//  4. Click "Edit code" → delete all → paste this whole file
//  5. Click "Save and Deploy"
//  6. Copy the URL: https://roblox-proxy.YOURNAME.workers.dev
//  7. Open index.html → find: const WORKER_URL = 'YOUR_WORKER_URL_HERE'
//     Replace with your copied URL → Save
// ═══════════════════════════════════════════════════════

const ALLOWED = [
  'users.roblox.com',
  'thumbnails.roblox.com',
  'catalog.roblox.com',
];

addEventListener('fetch', e => e.respondWith(handle(e.request)));

async function handle(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: cors() });
  }

  const target = new URL(req.url).searchParams.get('url');
  if (!target) {
    return json({ error: 'Missing ?url=' }, 400);
  }

  let u;
  try { u = new URL(target); }
  catch { return json({ error: 'Invalid URL' }, 400); }

  if (!ALLOWED.includes(u.hostname)) {
    return json({ error: 'Host not allowed' }, 403);
  }

  const resp = await fetch(target, {
    headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0' }
  });
  const text = await resp.text();
  return new Response(text, {
    status: resp.status,
    headers: { ...cors(), 'Content-Type': 'application/json' }
  });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...cors(), 'Content-Type': 'application/json' }
  });
}

function cors() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}
