# Level 4 · Aftermath

Standalone single-player drive from Wellington to Eastbourne. Built on the V4 harbour study. The original tour and campaign entry points still work independently.

Run `npm ci` then `node scripts/build-ruins.mjs`. Open `dist/Aftermath.html` in a browser with WebGL 2. The build embeds the two roster models and the rest of the assets. No web server is needed.

Select Drive or press Space. The dinotank accelerates automatically and follows the bends. Steer left and right with A/D or the arrows, boost with W/Shift, brake with S, and use the striped ramps to launch. The guns target approaching road Franks automatically. Space pauses, R retries a crossing, M mutes. On touch devices hold the arrow controls to steer, accelerate or brake.

The drive uses the game's existing dinotank, tank audio, Frank and Fran-Kthulu characters and Yog-Sausoth rig. The chase camera, gun targeting, driving rules and destruction are specific to this prototype. Damage events are scripted by position. Large monsters are environmental actors.

Run `node scripts/test-broken-road.mjs` to simulate the route at cruise and boost and test all retries. The surface cutouts and vehicle simulation share the data in `js/broken-road.js`. The level geometry is in `js/eastbourne.js`, damage and ramps in `js/ruins.js`, actors in `js/harbour-cast.js` and controls in `js/ruins-view.js`.

Route data © OpenStreetMap contributors, adapted and shared under ODbL 1.0. See https://www.openstreetmap.org/copyright and js/harbour-road.js.
