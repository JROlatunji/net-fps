// Every guest's names and descriptions (js/abilities.js), and what the meter says. node scripts/test-abilities.mjs
import assert from 'node:assert/strict';
import { ABILITIES, chargeText, meterText, notYet, readyText } from '../js/abilities.js';
import { charge, roles } from '../js/party.js';

assert.deepEqual(Object.keys(ABILITIES).sort(), Object.keys(roles).sort());
for (const [id, kit] of Object.entries(ABILITIES)) {
  const [attack, does, special, then] = kit;
  assert.equal(kit.length, 4, id);
  for (const name of [attack, special]) assert.ok(name.length <= 20, `${id}: "${name}" is too long`);
  for (const text of [does, then]) {
    assert.ok(text.length <= 130 && /[.?]$/.test(text), `${id}: "${text}"`);
    assert.ok(!/\b(cart|cake|acid|bruisers?|corn dogs?|interns?|bride)\b/i.test(text), `${id}: only in one level: "${text}"`);
    assert.ok(!/undefined|NaN/.test(text), `${id}: "${text}"`);
  }
  assert.ok(roles[id][1].length <= 7, `${id}: "${roles[id][1]}" won't fit on the button`);
  const { min, max } = charge(id);
  assert.equal(chargeText(id), `Special · ${min} hits, full at ${max}`);
  assert.equal(notYet({ role: id, fizz: min - 1 }), '1 more hit first');
  assert.equal(notYet({ role: id, fizz: 0 }), `${min} more hits first`);
}
assert.equal(readyText('bartender', false), 'Press R · Drink on the Job');
assert.equal(readyText('bartender', true), 'Ready · Drink on the Job');
const wine = roles.bartender;
assert.equal(meterText({ role: 'bartender', drinks: 1 }, wine, false, false, false), 'Tipsy · Wine'); // (not a drink that isn't ready)
assert.equal(meterText({ role: 'bartender', drinks: 1 }, wine, true, false, false), 'Tipsy · R · Drink');
assert.equal(meterText({ role: 'groom', sw: 4200 }, roles.groom, false, false, false), 'New bottle in 5s');
assert.equal(notYet({ role: 'ring', cloak: 2, fizz: 0 }), 'You’re still hidden');
assert.equal(meterText({ role: 'mother', rage: 2 }, roles.mother, false, false, true), 'Furious 2.0s');
console.log('ok  every guest’s abilities are named and described');
