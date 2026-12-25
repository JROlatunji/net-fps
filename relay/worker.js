// A Cloudflare Worker: gives the game's page a login to Cloudflare's TURN relay that lasts a day (js/relay.js asks for it).
// The key that makes them stays here, in the Worker's secrets: TURN_KEY_ID and TURN_KEY_TOKEN. Setting it up: README.md.
const SITES = ['https://jrolatunji.github.io', 'https://localhost:8081'];
const TTL = 86400; // s: longer than any party

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    // (keeps other sites' pages off it. It can't stop somebody faking the header)
    if (!SITES.includes(origin)) return new Response('Not from here', { status: 403 });
    const headers = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (request.method !== 'GET') return new Response(null, { status: 405, headers });
    const res = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.TURN_KEY_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: TTL }),
    });
    if (!res.ok) {
      console.error('turn:', res.status, await res.text());
      return Response.json({ error: 'no relay' }, { status: 502, headers });
    }
    // (browsers won't use port 53, and waiting on it slows the link down)
    const iceServers = [(await res.json()).iceServers].flat()
      .map((s) => ({ ...s, urls: [s.urls].flat().filter((u) => !/:53(\?|$)/.test(u)) }))
      .filter((s) => s.urls.length);
    return Response.json({ iceServers }, { headers });
  },
};
