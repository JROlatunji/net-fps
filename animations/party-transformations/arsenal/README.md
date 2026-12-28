# The Wedding Arsenal

Download [Wedding-Arsenal.html](Wedding-Arsenal.html) and open it in a WebGL 2 browser. The file contains the scene, character portraits, weapon models and sound effects. It works offline.

Choose a character along the bottom or use the left and right arrow keys. All 13 players are represented, with separate weapons for the Mother of the Groom’s two forms.

- **Inspect** lets you drag to rotate and scroll to zoom.
- **Firing range** automatically targets the nearest Kneeler in the centre lane. Hold the scene, the fire button or Space to shoot. Reload with R or the button.
- The range compares weapon handling and effects. The side lanes provide moving scenery. The test has no player damage or mission progression.

## Weapon assignments

| Character | Weapon | Mechanism |
| --- | --- | --- |
| Jamal the Groom | Royal Vows | Champagne auto rifle with a cork reload |
| Best Man | The Toast | Solar triple burst |
| Father of the Bride | First Dance | Winged heavy rifle |
| Wedding Crasher | Uninvited | Five-shot scattergun |
| Caterer | À la Flamme | Rotary burner |
| Ex-Girlfriend | Parting Gift | Paired crimson bolts |
| Ring Bearer | Perfect Orbit | Three rotating bands |
| Bartender | Last Call | Six-shot hand cannon |
| Photographer | Long Exposure | Precision rifle with rotating iris |
| Wedding DJ | Floor Filler | Equaliser and speaker cones |
| Mother of the Groom, Rage | Objection | Seven crystal shards |
| Maid of Honour | Silk Oath | Twisting ribbons and triple burst |
| Mother of the Groom, Calm | Home Fire | Copper lever rifle |
| Florist | Winter Bouquet | Rotating petals and frost particles |

## Source

Edit the Three.js models, decals, effects and firing logic in [lab.js](lab.js) or the controls and styling in [layout.html](layout.html). Install the repository dependencies with `npm ci` at the root, then run `node build.cjs` in this folder to regenerate the standalone HTML. The build reads the original roster stills, shared palettes and game swarm code. It does not modify the game.
