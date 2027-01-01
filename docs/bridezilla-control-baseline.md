# Bridezilla control baseline

Approved by Jamal on Jan 1, 2027 ("That's the one… this is the control scheme I want to baseline moving forward"), after playtesting **Bridezilla-Stride-2.html**.

- Repo: `JROlatunji/net-fps`, branch `claude/bridezilla-prep`
- Built from commit `7e9c959` ("Give Bridezilla the stride practice's full step length, and test it")
- Build:
  ```sh
  npm run build
  node scripts/build-practice.mjs boss Bridezilla-Stride-2.html
  ```

Treat every value below as the baseline. Change one only when Jamal asks for a change to how she moves, and re-run `scripts/test-stride.mjs` afterwards.

## Jamal's rules

- Joystick only. No extra buttons, no "press X to do Y".
- The legs need coordination. Walking takes both legs working together, and jumping takes the crew crouching and then straightening together.
- No tap to jump, no hidden push along the ground, and no directional leg aiming for players.
- No automatic walking. Bots only fill empty seats, and only with the same stick inputs a player could send.
- Knee motion ignores sideways thumb drift on touchscreens (`js/free-practice.js`, `bindStick` with the boss knee filter).
- Grace is not a player seat. She is a bot who bends at the waist.
- The three modes stay separately reachable from the Bridezilla menu (`js/bride-modes.js`): 01 Combine animation, 02 Walking & jumping tutorial, 03 Boss fight.
- Jamal adds new attacks himself, one at a time. Cues stay short and strongly telegraphed. There are no explainer captions on screen (see `CLAUDE.md`).
- Player ownership of joints and arm-assisted recovery after a fall are both preserved.

## Seats and stick directions

The seats are listed in `js/limbs.js` (`seats`). Stick input reaches the game through `pilotMovement(seat, forward, side, paired, boss=true)`, and `WASD` or the arrow keys do the same on a keyboard.

| # | Seat | Stick up | Stick down | Sideways | Release |
|---|---|---|---|---|---|
| 0 | Right arm | Aims the shoulder in the stick's direction (a heading) | same | same | Arm rests |
| 1 | Sword | Aims the blade pitch in the stick's direction | same | same | Blade rests level |
| 2 | Shield | Aims the shoulder (shield arm) in the stick's direction | same | same | Rests |
| 5 | Left arm | Aims the shoulder in the stick's direction | same | same | Rests |
| 3 | Right knee | Bend: lifts the right boot (shin swings back) | Straighten: plants the boot | Toe up or down on keyboard; ignored on touch | Knee rests slightly bent |
| 4 | Left knee | Bend: lifts the left boot | Straighten: plants it | as above | as above |
| 6 | Right hip | Swing the right thigh forward | Swing it back | nothing | Thigh rests under her |
| 7 | Left hip | Swing the left thigh forward | Swing it back | nothing | as above |

Leg joint goals in boss mode are set in `js/ragdoll.js`, `Brawl.drive()`:
- **Hip:** forward goes to `0.12 + 0.71 = 0.83` rad, back to `0.12 − 0.71 = −0.59` rad, rest to `0.12` rad. The limits are −1 to 1.24, torque 2600.
- **Knee:** bend goes to `−0.23 − 1.14 = −1.37` rad, straight to `0`, rest to `−0.23`. The limits are −1.91 to 0.04, torque 1800, speed up to 2.4 rad/s.
- **Arms:** both boss arms have locked straight elbows and swing from the shoulder.

The mobile default seat is the left knee (4) in the lesson and the shield (2) in the fight (`enter()` in `js/bride-modes.js`).

## How the stride works

Bridezilla walks with the same bot rhythm as the ordinary mech's stride practice (Stride.html). That rhythm lives in `followKnee()` in `js/limbs.js` and is called from `Drill.freeStep()` in `js/drill.js`.

When you pilot a knee (seat 3 or 4), the empty seats respond every tick, with no delay:

| Your knee | Your hip (bot) | Other hip (bot) | Other knee (bot) |
|---|---|---|---|
| Up, bend or lift | Forward (2) | Back (1): the standing leg pushes | Straight (2): it carries her |
| Down, straighten or plant | Back (1): your leg pushes | Forward (2): it steps | Bend with toe up (9): it lifts |
| Let go | Rest (0) | Rest (0) | Rest (0) |

Each stroke swings both thighs through their full range, from +0.83 rad to −0.59 rad, about 1.4 rad. That swing is what makes the long, wide step.

When you pilot a hip (seat 6 or 7), your knee's bot bends with toe up (9) while your hip is forward and straightens (2) while it's back. The other leg then follows that knee as in the table above.

Earlier teamwork builds used two other things, and neither is used for walking in the baseline:
- **`crewLegs()` in `js/crew-legs.js`:** the "wait a beat for your boot to take her weight" bots. Walking calls `followKnee` instead, and `crewLegs` now runs only on the jump call.
- **Old bot hip cap:** `shortSwing.on = false` in `js/ragdoll.js`. This is the cap that had held bot hips to 0.75 forward and −0.18 back, and it is what made the steps tiny.

Her steps are long because the upper body is held upright while a boot is on the floor (see Grace below). With the torso held, the hip push turns into a stride instead of tipping her backwards.

## Jumping: crouch, then straighten, together

There is no shove. She leaves the ground only through her knee motors.

- **Spring** (`spring` in `js/ragdoll.js`, used in `drive()`):
  - A knee springs only when both knees are deeper than −0.9 rad, which only happens in a crouch, and that knee is then commanded straight.
  - The spring runs at 2000 torque and up to 8 rad/s, and stays on until that knee is straighter than −0.3 rad.
  - It's off while she is down or getting up.
  - A walking step bends one knee at a time, so it never fires the spring.
- **Boots in a crouch:** when both knee sticks are bent and a boot is on the floor, that boot stays flat, so she sinks onto her heels (`crouch` in `drive()`).
- **Clearing the tail whip** (`impact()` in `js/yog-attacks.js`): at the moment of the strike, no boot may touch the floor and both boots must be above 2.18 m.
- **Timing** (`js/yog-attacks.js`):
  - The whip's warning lasts 4 s (`warnings.whip`).
  - Crouch in the last 2 s (`crouch = 2`). Held much longer, a crouch tips her back.
  - Straighten in the last 1 s (`jumpWindow = 1`). Straightening between about 1.2 s and 0.6 s before the strike has her in the air when it lands.
- **Cue line** (`js/yog-view.js`): "Tail whip · n" with "Legs · Ready", then "Legs · Bend ↑" or "Crouched", then "Straighten ↓", then "Airborne".
- **Solo from a leg seat:** on the jump call, the empty leg seats copy your bend and your straighten (`crewLegs(..., jump = true)`).
- **Lesson:** the jump step sets the same whip call, with the tip "2 / 2   Jump · Hold ↑ then ↓".
- **No leg pilots at all** (for example, only the shield is piloted): the bots crouch in the last 2 s. Everyone pointing up in the last 1 s tells them to go, and they straighten at 0.85 s (`manoeuvre()`).
- **Checked:**
  - A two-knee crouch-and-straighten from standing lifts the boots to about 2.4 m.
  - One knee crouching and springing while the other knee never moves stays under 2.18 m.
  - If both knees crouch and then only one straightens while the other lets go, she can still just clear (about 2.24 m). That still takes both pilots to crouch.
  - A late second knee lowers the jump.

## Grace

- **Body** (`Brawl.spawn()` in `js/ragdoll.js`, `grace` settings): she is a real body in the heart. She's a 0.9 × 2.5 box, `density 0.8`, on a hinge at the torso's heart point (0, 1.1). The hinge allows ±0.85 rad, with torque 3200 and speed 2.6 rad/s.
- **Waist bend** (`leanGrace()`): when both hip pilots lean the same way, she bends 0.5 rad that way (`follow`). When they disagree, or she is down or getting up, she sits straight. She never catches a fall on her own.
- **On screen:** the heart group tips with her real hinge angle, through `bridezilla.js` `pose(…, lean)` from `brawl-view.js`.
- **Upright hold** (`upright` in `js/ragdoll.js`, in `drive()`):
  - Torque on the upper body: `clamp(−10000·angle − 3000·spin, ±6000)`.
  - It works only while a boot is on the floor, and not while she is down or getting up.
  - This is stronger than the ordinary mech's built-in balance (`−4000·angle − 1960·spin`, ±1930). At that strength her slow-pace steps came out shorter and she fell back.
  - It is the one balance aid kept in the baseline, and it doesn't work in the air.

## Ankles (automatic, not piloted on touch)

All of these are in `drive()`:
- **Standing still:** when every leg stick is at rest, or she is down or getting up, each ankle holds its shin square to the boot (goal 0.11). That way she stands like a statue (`still`).
- **Stepping:** an ankle without a toe command keeps its boot level with the floor. A planted boot adds a small sway toward the weight (`ankle.over 0.3`, `ankle.speed 0.1`, up to ±0.3 rad).
- **Lifted boot:** its toe is raised for clearance (goal 0.8), unless a toe command is given.

## Removed

- **Whip jump shove:** the upward impulse of 6.8 × mass on every part after "tap ↑" votes in `manoeuvre()`.
- **Hidden balance and push:** the torso brace torque and the forward push in `Brawl.plant()`. `plant()` now only tracks knee steps.
- **Bot hip cap:** the 0.75 / −0.18 cap on bot hips (`shortSwing.on = false`).
- **Spring on every step:** the knee spring firing on every walking plant.

The upright hold described under Grace is not removed. It is the same kind of help as the ordinary mech's balance, only stronger.

## The step-length test

`node scripts/test-stride.mjs` uses the same left-knee up/down input on both mechs. It measures:
- how far each boot travels between leaving the floor and landing (step);
- the widest the two boots get apart (gap).

"Mech" is the ordinary mech's stride practice, which is Stride.html's code.

| Press | Mech step | Mech gap | Bridezilla before | Bridezilla baseline |
|---|---|---|---|---|
| Fast (35 ticks, about 0.4 s) | 1.4 m | 2.4 m | 1.5 m step, 1.7 m gap | 2.6 m step, 4.0 m gap |
| Medium (50 ticks, about 0.55 s) | 2.0 m | 4.3 m | 2.0 m step, 1.9 m gap | 3.0 m step, 4.8 m gap |
| Slow (75 ticks, about 0.8 s) | 5.0 m | 5.2 m | 3.6 m step, 2.8 m gap | 5.0 m step, 4.7 m gap |

- **Passing checks:** no falls from either knee. The gap is at least 0.85 × the mech's. Each step is at least 2.5 m, or at least 0.9 × the mech's where the mech's own steps are shorter.
- **Hip swing at the slow press:** mech about 1.4 rad. Bridezilla was about 0.9 rad before the fix and about 1.1 to 1.3 rad now.
- **How it was measured:** in Node, on the same source code the HTML is built from. There is no browser in the build machine.

## Other tests on this baseline

- **Passing:** `test-lesson`, `test-yog`, `test-drill`, `test-sword`, `test-stride`.
  - `test-lesson`: walk, release and crouch-jump at five paces, upright after letting go, and ten-second walks from both knees.
  - `test-yog`: all three attacks, all five eyes, victory and defeat, and getting up after a knock-down.
  - `test-drill` and `test-sword` cover the ordinary mech.
- **Known gaps:**
  - The shield pilot's backward blast dodge no longer clears the column. That check is commented out in `test-yog.mjs`.
  - `test-stand-up` still fails some hard knock-downs, where the bots don't stand her back up.
  - LAN games (`js/brawl-play.js`) still fill empty seats with the old helper bots.
