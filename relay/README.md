# The relay

When two devices can't link directly, the game goes through Cloudflare's TURN relay. Free up to 1,000 GB a month, then $0.05 a GB.
`worker.js` gives each device a login that lasts a day, so the real key is never in the game or in this repo.

1. In the [Cloudflare dashboard](https://dash.cloudflare.com): **Realtime**, then **TURN**, then create a key. Keep its **ID** and its **API token** (shown once).
2. **Workers & Pages**: create a Worker from the "Hello World" starter, called `party-relay`. Deploy it, choose **Edit code**, replace everything with `worker.js`, and deploy again.
3. In the Worker's **Settings**, **Variables and Secrets**: add two of type **Secret**, `TURN_KEY_ID` and `TURN_KEY_TOKEN`, and deploy.
4. Put the Worker's address (`https://party-relay.….workers.dev`) in `RELAY` in `js/relay.js`, then publish.

**Check it:** open the game with `?relay=only` on both devices. That refuses direct links, so if you can join, the relay works.

`node scripts/test-relay.mjs` tests everything but Cloudflare itself.
