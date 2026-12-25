// The servers a room's links are made through (p2p.js). STUN tells a browser its own public address. When two devices can't
// reach each other directly (a venue's Wi-Fi keeping them apart, a strict router), a TURN relay carries the game between them.
// PeerJS's own free relays, its default, are gone (Dec 25: their names lead nowhere), so this is ours: Cloudflare's, with logins
// that last a day, from the little function in relay/worker.js. How to set it up: relay/README.md.
export const RELAY = 'https://party-relay.olatunji-jamal.workers.dev/'; // the function's address ('': no relay, direct links only)
const STUN = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const WAIT = 5000; // ms for a login, before going on without

// PeerJS's `config`. `?relay=only` goes through the relay even where a direct link would do: to check that it works
export async function linkConfig(url = RELAY, search = globalThis.location?.search ?? '') {
  const only = new URLSearchParams(search).get('relay') === 'only' ? { iceTransportPolicy: 'relay' } : {};
  if (url && globalThis.location) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(WAIT), cache: 'no-store' });
      const { iceServers } = await res.json();
      if (!res.ok || !iceServers?.length) throw new Error(`relay: ${res.status}`);
      return { iceServers: [...STUN, ...iceServers], ...only };
    } catch (error) {
      console.warn('no relay, direct links only:', error);
    }
  }
  return { iceServers: STUN, ...only };
}
