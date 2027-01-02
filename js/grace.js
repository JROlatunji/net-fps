// Grace's lines for Level 1. She's on a phone call to the team: her portrait
// (images/grace/<mood>.jpg, cut from her emotion sheet) shows in the call panel
// and the line as a subtitle, with her recorded voice. All DRAFT: written by Claude for
// the Groom and Grace to rewrite. The director (director.js) fires them by id
// for everyone in the game; hud.js shows them. A line earns its place by
// saying what the screen doesn't: a rule, a warning, a way to go, or a joke
// (the Groom's rule, Dec 22). She talks the way she'd talk to friends on the phone:
// "got sauce on you", never "Sauced"; and what she says to do has to be what works (Dec 23). Any line with "hotdog" in it is
// a sip (drinks.js), so the words matter.
//
// Her voice: a recording at audio/grace/<id>.mp3 (or .m4a, .wav) plays with
// the line, and nothing plays where there's none (the build lists what's
// there: scripts/build.mjs). The spoken words name no keys, since the same
// recording plays on a keyboard and on a phone; the HUD's prompts say which.
//
// [who, text, mood]. Grace's moods are the six on her sheet:
// calm (idle / loving), panicked (urgent), determined (strategic),
// angry (exasperated), shocked (surprised), relieved (triumphant).

import { LENGTHS } from './voice-lengths.js';

export const DRAFT = true;

export const MOODS = ['calm', 'panicked', 'determined', 'angry', 'shocked', 'relieved'];

export const LINES = {
  // the apartment (a safe room): the brief's line first
  start1: ['Grace', 'Hi everyone, it’s Grace! Thank you for coming to our wedding. Sorry about the boxes, we only just moved to New York.', 'calm'],
  start2: ['Grace', 'Warm up on the boxes. A quick swing, or hold it for a big one.', 'calm'], // (each guest hears their own: START2)
  start3: ['Grace', 'Jamal’s hotdog guy made our cake, and it has to be on Liberty Island tonight. Jamal can’t be trusted with it alone, so you’re all going.', 'calm'],
  // out front, at the regular cart guy's cart (the intro, played)
  walk1: ['Grace', 'That’s his cart, same corner as always. Be nice, he made the cake himself.', 'calm'],
  cart1: ['Cart guy', 'The usual?'],
  // (these two: cut, Dec 26, when the Groom had them come later, out of the cart guy. Nobody says them. They're only here because lines go by position)
  intro1: ['Grace', 'Did that hotdog just move? Jamal, step away from the cart!', 'shocked'],
  intro2: ['Grace', 'They’re crawling out of the manholes! Get the cake out of here!', 'panicked'],
  reply: ['Jamal', 'Not tonight.'],
  gift: ['Cart guy', 'Three tiers of hotdogs. My wedding gift!'],
  // the block
  block1: ['Grace', 'Whoever’s pushing can’t fight, so stay close and cover them! And don’t let that cake stop!', 'determined'],
  cab1: ['Grace', 'That cab just drove into my cake! Get it out of the road!', 'angry'], // a cab hits the cart (now and then)
  tier1: ['Grace', 'They ate the little bride and groom! Keep them off my cake!', 'angry'], // the first piece gone: the couple on top
  jay: ['Cabbie', 'JAYWALKER!'],
  // the cart run and Shub-Dogoth (Dec 21): fired by the director at the
  // points named here; each teaches a rule just before it matters
  sauce1: ['Grace', 'Why is the cart rattling? Keep pushing, the checkpoint’s just ahead.', 'shocked'], // nearing the first sauce checkpoint. (Being Sauced is the cart malfunctioning: the Groom, Dec 22)
  sauced: ['Grace', 'The cart’s gone haywire! If it sprays sauce on you, you can’t push any more. Somebody clean, take over!', 'panicked'], // the first player Sauced in a run
  mass0: ['Grace', 'Why is the street bubbling? Get my cake off there!', 'panicked'], // Shub-Dogoth's cutscene: the acid opens up, before anything's come out of it
  mass1: ['Grace', 'No. No, no, no! It ate my cake! It ate my whole wedding cake!', 'shocked'], // it's thrown the cart away and swallowed the cake
  mass1b: ['Grace', 'No. No, no, no! That was the last of my wedding cake!', 'shocked'], // the same, when there wasn't much left of it
  mass2: ['Grace', 'Got sauce on you? The hotdogs will chase you! Keep them away from that thing, eating them heals it. Everyone else, hit it!', 'determined'], // the fight starts, and sauce draws hotdogs from here on (the Groom, Dec 22)
  massPuke: ['Grace', 'Oh no, it’s going to throw up! Run, get away from it!', 'panicked'], // the first time it rears up
  massAcid: ['Grace', 'Hotdogs that run through that acid heal it even more! Grab a mustard bottle and throw it in the pool!', 'determined'], // the first flood
  massMustard: ['Grace', 'Good throw! Got sauce on you? Run the hotdogs through that mustard. Everyone else, keep that thing away from it!', 'determined'], // the first pool turned to mustard
  massThrow: ['Grace', 'It’s still acid! Somebody throw some mustard in that pool!', 'panicked'], // 20 s of acid and nobody's turned any
  massMiss: ['Grace', 'Missed! Get another bottle, and get closer to the pool!', 'angry'], // a bottle breaks on the road (now and then)
  massBack: ['Grace', 'It’s going back to ruin the mustard! Somebody without sauce on, get its attention!', 'panicked'], // nobody clean near it: it's off to turn a pool back
  massSour: ['Grace', 'It turned the pool back to acid! Throw more mustard, and keep it away this time.', 'angry'], // it got to one
  massYellow: ['Grace', 'They’re covered in mustard! Get that thing to eat them! And keep them out of the acid, or they’ll turn green again.', 'relieved'], // the first hotdogs through the mustard
  massGag: ['Grace', 'It’s gagging! Keep the yellow ones coming!', 'relieved'], // it eats its first yellow one
  massGreen: ['Grace', 'It ate a green one! That heals it even more!', 'angry'], // it eats one that's been through the acid (now and then)
  massSick: ['Grace', 'It’s sick! Everyone, hit it now!', 'shocked'], // it doubles over, the first time
  massSick2: ['Grace', 'It’s sick again! Hit it!', 'shocked'], // and after that
  massUp: ['Grace', 'It’s getting up. Back off!', 'panicked'], // the first time it’s about to come up swinging
  massRally: ['Grace', 'See the orange bit on its health bar? It can heal that back. Keep plain hotdogs away from it till the orange runs out!', 'determined'], // it's up again, the first time
  massLow: ['Grace', 'It’s nearly dead! Finish it!', 'determined'], // under a fifth of its health
  massAlone: ['Grace', 'Don’t worry about the hotdogs. Just keep hitting it!', 'panicked'], // solo, or nobody clean, or nobody Sauced
  massEyes: ['Grace', 'Watch its eyes! It throws up whichever way it’s looking, so run the other way!', 'determined'], // round 2, before it rears up
  massTrick: ['Grace', 'Careful, it’s trying to trick you! It’ll look one way, then change its mind.', 'determined'], // round 3: its eyes change their minds
  massHungry: ['Grace', 'It’s getting hungry! Quick, get it to eat a yellow one, or it’ll start eating itself!', 'panicked'], // about 10 s before it eats a bit of itself
  massSelf: ['Grace', 'Is it eating itself?! Ugh, and that heals it! Get a yellow one to it sooner next time.', 'angry'], // it wasn't fed in time
  mass3: ['Grace', 'It just ate a plain one, and that heals it! Keep them away till they’re yellow!', 'angry'], // it eats a plain hotdog (now and then)
  massDown: ['Grace', 'Everybody with sauce on is down! Get them up, we need them to bring it the hotdogs!', 'panicked'], // all the Sauced are down during the fight
  // the safe corner, only when everyone clean is a bot (playtesting alone); by level1.js CORNERS
  massTo0: ['Grace', 'Laundromat! Go to the laundromat!', 'panicked'],
  massTo1: ['Grace', 'Tattoo! Go to the tattoo place!', 'panicked'],
  massTo2: ['Grace', 'Karaoke! Go to the karaoke place!', 'panicked'],
  massTo3: ['Grace', 'Pizza! Go to the pizza place!', 'panicked'],
space1: ['Grace', 'Our cake! Oh no, it’s in space now!', 'shocked'], // its last burp puts the cake in orbit (the Groom's own words, these two)
  space2: ['Grace', 'Jamal, you need to go to space and get back our cake. Take the subway on Canal Street to the launch pad.', 'determined'], // you can move again
  // for anyone who didn't hear that, each only if it's still needed (director.js leave)
  space3: ['Grace', 'The subway’s on Canal Street, look for the green lights. Next stop, space!', 'calm'], // 15 s on, nobody's near it
  space4: ['Grace', 'Come on, astronauts, down the subway stairs! The train goes to the launch pad.', 'determined'], // 30 s after that
  space5: ['Grace', 'Jamal, get to the subway! Our cake’s in orbit and that rocket won’t wait!', 'panicked'], // and every 30 s till somebody goes down
  space6: ['Grace', 'That’s the one! Hop on, it goes straight to the launch pad.', 'relieved'], // the first of you on the platform
  space7: ['Grace', 'We’re nearly ready for launch! Everybody on the train!', 'determined'], // some of you are aboard, and not the rest
  // level 2 (docs/level-2.md; drafts, not recorded): off the train at the lab. Dr Quench's
  // third is his face on the screens (lab.js QUENCH)
  lab1: ['Grace', 'We need a space magnet to rescue our cake in orbit. Pick one up from your old workplace, then get to the rocket!', 'determined'],
  // How he talks (the Groom, Dec 25): he does NOT think he's killed or hurt anybody. Nobody ever wants him at their
  // wedding, so he's made everyone come to his, and in his head they're all happier for it. He never says what he did.
  // Dr Quench, over the speakerphone: who he is, and why he's getting married, ALL of it before the doors open
  // (the Groom, Dec 24: he can't bring you in before he's introduced himself)
  lab2: ['Dr Quench', 'Jamal! It’s Dr Quench. You’re just in time.', 'ecstatic'],
  lab3: ['Grace', 'Who’s Dr Quench?', 'calm'],
  lab4: ['Jamal', 'I used to work with him.'],
  lab5: ['Dr Quench', 'Everyone at work was talking about your wedding. I kept waiting for my invitation.', 'lonely'],
  lab6: ['Grace', 'Did you invite him?', 'shocked'],
  lab7: ['Jamal', 'No.'],
  lab8: ['Dr Quench', 'It’s all right. Nobody ever does. So I’m having my own wedding, and this time nobody gets to say no.', 'dreaming'],
  // the way in: two airlocks, and he'll only let you through if the sides are even (the Groom, Dec 24)
  lab9: ['Dr Quench', 'Remember your interns, Jamal? They didn’t want to come either. They’re much better now.', 'sinister'], // and that's when they come for you
  lab10: ['Grace', 'Those things are your interns?! Get in there and stop him before he does it to anyone else! And find that magnet!', 'shocked'], // (the Groom, Dec 25)
  lock1: ['Dr Quench', 'Come in, come in! Half of you through each door. I’ve saved everyone a seat.', 'ecstatic'], // the Interns outside are dead; the doors open once he's said it
  lock2: ['Dr Quench', 'No, the sides aren’t even. Somebody has to swap over. I spent weeks on the seating plan!', 'pleading'], // you're all in, and they're not
  lock3: ['Dr Quench', 'It’s still not even. We can’t start till it is.', 'exhausted'], // and again
  lock4: ['Dr Quench', 'There’s still somebody outside. Everyone has to come in. That’s the whole point.', 'betrayed'], // some of you are in, and not the rest
  // the front doors shut behind you, both sides even
  ward7: ['Dr Quench', 'Go through and find a seat. We’ll be starting soon.', 'dreaming'], // and the inner doors open
  // the rehearsal (js/ward.js PRACTICE): what to do, with nobody after you. He's only got one usher: they're the one on both sides
  reh1: ['Dr Quench', 'Come through! We’re having a little rehearsal first. Some of them are still learning to walk.', 'ecstatic'], // and the inner doors open
  reh2: ['Dr Quench', 'I could only get one usher, so I’ve put them on both sides of the glass. Can you spot them?', 'pleading'],
  reh3: ['Grace', 'They’re not even looking at you! You’ve got time. Who’s dressed up on your side?', 'calm'],
  reh4: ['Grace', 'Shout it out! Whoever’s on both sides, that’s the usher. Then both hit their button, by the way out!', 'determined'],
  in3: ['Dr Quench', 'Is everybody in? Lovely! So, which one’s my usher?', 'dreaming'],
  right3: ['Dr Quench', 'That’s the one! You’re ever so good at this.', 'ecstatic'],
  wrongC: ['Dr Quench', 'No, that one’s only here for the cake. Have another look!', 'ecstatic'], // (and the doors open again)
  reh5: ['Dr Quench', 'That’s us rehearsed! The rest are through here. They’ve been so excited, I’ve had to lock them in.', 'dreaming'],
  reh6: ['Grace', 'I don’t like the sound of that. Stay together in there!', 'panicked'],
  // the Interns' office (js/ward.js). Why any of it: there's a groom's side and a bride's side, and she's got no friends of
  // her own (he only just built her, which nobody may say before the reactor hall), so one guest is his best man AND her
  // maid of honour: they're on both sides. He told Jamal who, in an email
  guest1: ['Dr Quench', 'One side of the room’s mine, and one’s the bride’s. She hasn’t got any friends yet, so my best man’s her maid of honour too!', 'dreaming'],
  guest2: ['Dr Quench', 'You know who I picked, don’t you, Jamal? I sent you an email.', 'pleading'],
  guest3: ['Jamal', 'I didn’t read it.'],
  guest4: ['Grace', 'Then work it out! Some of them are dressed up. Shout who’s on your side, and find the one who’s on both!', 'determined'],
  guest5: ['Grace', 'Then hit their button by the way out, both sides. And be sure! I don’t think he likes being ignored.', 'calm'],
  again1: ['Dr Quench', 'Back already? I’ve moved everyone round since you left.', 'ecstatic'], // (you got it wrong, or you all went down)
  pick1: ['Grace', 'They’ve made up their minds on the other side! Which one is it?', 'panicked'], // (only the side that hasn't)
  open1: ['Grace', 'The airlock’s open! Quick, everybody in!', 'panicked'], // (your side's hit a button, any button)
  fetch1: ['Grace', 'It won’t shut with somebody still down out there! Get them up and bring them in!', 'panicked'],
  stay1: ['Grace', 'It won’t shut till everybody’s in! Who are we waiting for?', 'determined'],
  open2: ['Dr Quench', 'Ooh, you’ve decided! Come in, all of you, and I’ll tell you if you’re right.', 'ecstatic'], // (both sides have)
  // between waves (ward.js waves)
  wave2: ['Dr Quench', 'The next lot have been at the champagne since this morning. They’re so excited to meet you!', 'ecstatic'],
  wave3: ['Dr Quench', 'Is everybody up? It’s time for the dancing!', 'ecstatic'],
  // (one side's waiting in the airlock through it: first he says so, and then they're in there)
  swamp1: ['Dr Quench', 'You’re missing the dancing! Don’t sit there on your own. I’ll send some of them in to you.', 'dreaming'],
  swamp2: ['Grace', 'They’re in the airlock! Whoever’s still choosing, hurry up, or everybody’s dead!', 'panicked'],
  wave4: ['Grace', 'There’s no end to them! Hit a button and get in that airlock!', 'panicked'],
  // the second room (level2.js MAZE): two costumes on both sides, his witnesses. It's dark, and that's for the bride's sake
  dark1: ['Dr Quench', 'Mind your step! It’s bad luck to see the bride before the wedding, so I’ve turned all the lights off.', 'dreaming'],
  dark2: ['Dr Quench', 'It isn’t legal without two witnesses, so I’ve asked two people to stand on both sides.', 'ecstatic'],
  dark3: ['Dr Quench', 'I sent you their names, Jamal. You must have seen that one!', 'pleading'],
  dark4: ['Jamal', 'I blocked you.'],
  dark5: ['Grace', 'Then it’s two of them this time! You’ll only meet them one at a time, so remember what every one of them’s wearing!', 'determined'],
  end1: ['Grace', 'The other side’s still coming. Don’t forget who you saw!', 'calm'], // (only the side that's got there first)
  end2: ['Grace', 'Right, who did you see? Find the two you’ve both met, and hit their buttons, quick!', 'determined'],
  pick2: ['Grace', 'They’ve hit their two on the other side! Have you got yours?', 'panicked'],
  in2: ['Dr Quench', 'There, that’s everybody. Now, who did you say my witnesses were?', 'dreaming'],
  right2: ['Dr Quench', 'Both of them! That makes it legal!', 'ecstatic'],
  wrongB: ['Dr Quench', 'Them? They weren’t even watching!', 'betrayed'],
  in1: ['Dr Quench', 'There. It’s so much nicer when everybody comes. Now, who did you say it was?', 'dreaming'], // it's shut
  right1: ['Dr Quench', 'It was them! You did read it!', 'ecstatic'],
  wrong1: ['Dr Quench', 'Them? You didn’t read it, did you?', 'betrayed'],
  wrong2: ['Dr Quench', 'You’d better stay, Jamal. We’ll get to know each other properly.', 'sinister'], // (and there's no floor)
  pit1: ['Grace', 'What is this place?! Are those people?!', 'panicked'],
  pit2: ['Dr Quench', 'They were all shy as well, to begin with. Look at them now!', 'laughing'], // (they've turned)
  // the end of every room: no magnet yet, so further in (the Groom, Dec 25). Jamal knows where it used to be; docs/level-2.md has the rest
  mag1: ['Grace', 'No magnet in here. Jamal, where did you keep it?', 'determined'],
  mag2: ['Jamal', 'In the high current lab, right at the back.'],
  mag3: ['Grace', 'Of course it is. Keep going, then!', 'determined'],
  mag4: ['Grace', 'All those shelves, and no magnet?!', 'determined'],
  mag5: ['Jamal', 'I said it was at the back.'],
  mag6: ['Grace', 'How far back does this place go?!', 'panicked'],
  // the chemistry lab (chem.js, weddingbar.js): it's the bar, and all he's got to serve is what was in there. He's a proud barman, and hurt that
  // nobody'll drink it. The rats did, and then Tom, who had two: that's the Control Group, and the Breakthrough. Grace sees what else it's good for
  chem1: ['Dr Quench', 'Welcome to the bar! Nobody’s going in there without a drink first.', 'ecstatic'],
  chem2: ['Grace', 'There’s a skull on every single bottle!', 'shocked'],
  chem3: ['Dr Quench', 'It’s all I had in! The rats didn’t complain.', 'pleading'],
  chem3b: ['Jamal', 'Don’t drink anything.'],
  chem4: ['Grace', 'Then we’ll give the door one! His cocktails melt straight through metal. Four bars, so that’s four cocktails!', 'determined'], // (over the bars, in the scene as you walk in: barcut.js. Then the skulls)
  chem4b: ['Dr Quench', 'Everybody take a tap, and pull together! I can’t bear to see anybody drinking alone.', 'pleading'],
  // (his regulars: Interns, all of them past it)
  sick1: ['Grace', 'Did that one just throw up on the other one?!', 'shocked'],
  sick2: ['Dr Quench', 'They’re having a lovely time! They’ve been in since breakfast.', 'ecstatic'],
  // (there's one made)
  chem5: ['Grace', 'Why has it got a face?!', 'shocked'],
  chem6: ['Dr Quench', 'Oh, that’s just one of the regulars.', 'dreaming'],
  chem7: ['Dr Quench', 'It’s one each, so have yours and pass it on! Tom had two.', 'ecstatic'],
  chem8: ['Grace', 'It goes off if you hang on to it! Throw it on to somebody else, quick!', 'panicked'],
  mut1: ['Grace', 'You’ve gone green! That’s you done, don’t touch it again!', 'shocked'],
  boomTwice: ['Dr Quench', 'I said one each! You’re still green from the last one!', 'panicked'],
  boomLong: ['Grace', 'You can’t stand there nursing it! Throw it sooner!', 'panicked'],
  boomBurst: ['Grace', 'He burst right on top of it! Keep him away from whoever’s carrying it!', 'panicked'],
  break1: ['Grace', 'There are people in him! Don’t let him near whoever’s carrying it!', 'shocked'],
  break2: ['Dr Quench', 'That’s only Tom! He never drinks alone now.', 'dreaming'],
  cured1: ['Grace', 'That’s too many of you green! It’s worn off, so start again!', 'angry'],
  // (he watches it go, on the screens either side of the door)
  pour1: ['Dr Quench', 'You’ve spilt it! Never mind, the next one’s on the house.', 'betrayed'],
  rat1: ['Grace', 'Are those RATS?!', 'shocked'],
  rat2: ['Dr Quench', 'They were my first customers. They’re very close now.', 'dreaming'],
  far1: ['Grace', 'Don’t throw it, you’ll miss! Go right up to the door and tip it over them!', 'determined'],
  pour2: ['Dr Quench', 'Is it too strong? You can tell me.', 'pleading'],
  pour2b: ['Grace', 'It’s working! Two more to melt, so back to the taps!', 'determined'],
  pour3: ['Dr Quench', 'I’ve been practising that one all week!', 'despair'],
  pour3b: ['Grace', 'Only one left! Everybody back to the taps!', 'determined'],
  melt1: ['Dr Quench', 'But you haven’t touched your drinks! Not one of you!', 'betrayed'],
  melt2: ['Grace', 'You’re through! Everybody out!', 'relieved'],
  // (the rocket's ready to go: it only wants loading)
  mag9: ['Grace', 'It’s not in here either! When we find it, it’s going straight on that rocket!', 'determined'],
  mag10: ['Jamal', 'It’s at the back.'],
  // as the first of you goes through the door, and his is the last word: the next doors open, and it's a chapel now (the Groom, Dec 25)
  mag7: ['Grace', 'How much further?', 'calm'],
  mag8: ['Jamal', 'That’s the high current lab, through there.'],
  // the church (bride.js, bridecut.js). The wedding: the first time you meet him. He's so glad you came
  wed1: ['Dr Quench', 'You all made it! I’m so pleased. Not everybody does. Now, this is the best bit!', 'ecstatic'],
  wed2: ['Dr Quench', 'Remember this, Jamal? All those years you spent on it, you and the whole team.', 'dreaming'],
  wed3: ['Jamal', 'Hey, that’s my magnet!'],
  wed4: ['Dr Quench', 'It’s her magnet now! Everybody up, please. Here she comes.', 'ecstatic'],
  wed5: ['Dr Quench', 'Isn’t she lovely? I did the face first.', 'dreaming'],
  wed6: ['Dr Quench', 'Slowly, darling! You’re meant to walk!', 'pleading'],
  wed7: ['Dr Quench', 'Not me, sweetheart! I’m the groom!', 'panicked'],
  late1: ['Grace', 'Did she just EAT him?!', 'shocked'],
  late2: ['Jamal', 'Yes.'],
  // the fight. She breathes in, and somebody's got to go (the Groom's, Dec 25), and smack Dr Quench out of the pump (his, Dec 26; the rest of it's at the end). Everybody says
  // “flux” as if it were something much ruder: Grace is appalled, Jamal means it, and Dr Quench thinks it's lovely (his idea). It's only ever the stuff the pump gets ON
  // you, so you're “fluxed on”, never “fluxed”; and what the magnet's going to do is quench (his, Dec 26). (belly..: he's in there, in the wheel)
  ring1: ['Grace', 'What’s she doing NOW?!', 'shocked'],
  ring2: ['Jamal', 'She’s running the magnet too hard. It’s going to quench.'],
  ring3: ['Grace', 'How do we stop it?!', 'shocked'],
  ring4: ['Grace', 'Grab hold! Who HASN’T been fluxed on yet?!', 'panicked'],
  ring5: ['Grace', 'Grab hold! There’s only one of you left who hasn’t been fluxed on, and you know who you are!', 'determined'],
  // (everybody's been in once, and that's your lot: his. ring8's the next time round)
  ring8: ['Grace', 'Nobody gets fluxed on twice, and last time you ran out of people! Grab hold, and don’t waste them!', 'determined'],
  ray1: ['Grace', 'Nobody’s let go! That magnet’s not going to hold!', 'panicked'],
  ray2: ['Grace', 'Not them! They’ve already been fluxed on!', 'panicked'],
  ray3: ['Grace', 'She’s fluxed on every single one of you!', 'panicked'],
  // the church joins in (pews.js, order.js): they get up; and the first time she tries each new thing, somebody says what to do about it. He's inside her, listening
  dance1: ['Grace', 'Why are they all getting up?!', 'shocked'],
  dance2: ['Dr Quench', 'It’s the first dance! They’ve hardly moved all day.', 'ecstatic'],
  plan1: ['Dr Quench', 'Is that the pews? That seating plan took me weeks!', 'pleading'],
  plan2: ['Grace', 'Never mind the seating plan! Look up!', 'panicked'],
  pulse1: ['Grace', 'What’s that coming out of her fist?! Jump over it!', 'panicked'],
  sweep1: ['Grace', 'There’s people still SAT on those! Jump!', 'shocked'],
  sweep2: ['Dr Quench', 'Oh, don’t mind them. They’ve got nowhere else to be.', 'dreaming'],
  sweep3: ['Grace', 'They’re coming BACK?!', 'shocked'],
  pipes1: ['Grace', 'She’s pulling the organ off the wall! Jump the pipes!', 'panicked'],
  pipes2: ['Dr Quench', 'I did wonder why it had gone quiet.', 'dreaming'],
  wall1: ['Grace', 'Nobody can jump THAT! There’s a gap in it, so get to the gap!', 'panicked'],
  wall2: ['Grace', 'Has it gone?', 'relieved'],
  wall3: ['Jamal', 'No. Field lines always come back.'],
  // she's picking things up and throwing them (fling.js). The first one's always a power supply for the magnets
  fling1: ['Grace', 'What IS that?!', 'shocked'],
  fling2: ['Dr Quench', 'It’s ten kiloamps! I got everything on our wedding list myself, in the end.', 'lonely'],
  fling3: ['Grace', 'Well, she’s about to throw it! When those lines go white, get out of the way!', 'panicked'],
  fling4: ['Grace', 'She’s not letting go of that one! It’ll come straight back, so don’t stand in between!', 'panicked'],
  // her stomach. He's stuck in the pump, and everybody who comes in gets one of these
  belly1: ['Dr Quench', 'Oh good, a visitor! Mind the wheel. I’m in it.', 'ecstatic'],
  belly2: ['Dr Quench', 'Oh good, another one! I’ve gone in the other way round this time.', 'ecstatic'],
  belly3: ['Dr Quench', 'I’d shake your hand, but mine’s gone round the back.', 'pleading'],
  belly4: ['Dr Quench', 'I did try to miss it. It’s ever so magnetic.', 'dreaming'],
  belly5: ['Dr Quench', 'You’ve just missed somebody! They were here a minute ago, and then they weren’t.', 'dreaming'], // (whoever was in there last died in there)
  belly6: ['Dr Quench', 'Have you been here before? No, nobody ever comes back.', 'lonely'],
  shout1: ['Grace', 'Some of them in there are dressed up! What have they got on?! Shout it out!', 'determined'], // (whoever's in there)
  shout2: ['Grace', 'They’re inside her! Listen for what the guests have got on, and hit those three!', 'determined'], // (everybody else)
  // the wrong three: something comes out of the bowl, all the same
  bad1: ['Grace', 'That’s not what they’re wearing! What have you MADE?!', 'shocked'],
  bad2: ['Grace', 'That won’t melt anything! Throw it at her, or get well away from it!', 'panicked'],
  heave1: ['Grace', 'She can’t keep it down! They’re out, but that cable’s still on, so somebody else is going in!', 'shocked'],
  again2: ['Grace', 'It’s gone off, and it’s blown them right out of there! Somebody else has got to go in!', 'determined'],
  died1: ['Grace', 'They didn’t make it! Somebody else has got to go in!', 'shocked'],
  died2: ['Grace', 'She’s brought them back up! Somebody get them on their feet, and don’t drop that punch!', 'shocked'],
  // it's gone off in her back, and that's opened the other end (stomach.js)
  out1: ['Dr Quench', 'You can come out now! Mind the step, there’s still flux on it.', 'ecstatic'],
  out2: ['Grace', 'Don’t ask! Just GO, before she fluxes on you again!', 'panicked'],
  out3: ['Grace', 'Who’s still in there?! The way out’s open, so get out of her!', 'determined'],
  made1: ['Grace', 'That’s the one! It’s got to go IN her, so get it down there!', 'relieved'],
  made1b: ['Grace', 'And nobody have it twice! You remember what it does to people!', 'determined'],
  made2: ['Grace', 'That’s it! They’re still in there, so get that punch moving!', 'determined'],
  // as it's made, across go the pews
  fort1: ['Grace', 'She’s blocking the way with the pews! Spread out, one of you in every section, quick!', 'panicked'],
  fort2: ['Grace', 'Here come the pews! Somebody in every section!', 'determined'],
  hot1: ['Grace', 'It’s through! Throw it at her, anywhere you like!', 'determined'],
  far2: ['Grace', 'Get closer! You’ll never reach her from there!', 'determined'], // (not said: it used to have to go in her back. It's here for its place)
  cut1: ['Dr Quench', 'Did somebody turn the lights down? It’s very romantic.', 'dreaming'],
  cut2: ['Dr Quench', 'Was that one important? I can never remember.', 'pleading'],
  cut3: ['Dr Quench', 'She’s gone ever so quiet. Is it time for my speech?', 'dreaming'],
  gone1: ['Grace', 'That’s all her cables! Whoever’s in there, get OUT of her!', 'panicked'],
  gone2: ['Jamal', 'With what? There’s nothing plugged in.'],
  // and it's all turned out ever so well
  hug1: ['Dr Quench', 'There, there. You were wonderful, darling.', 'dreaming'],
  hug2: ['Dr Quench', 'Oh! Your hands are freezing. All four of them.', 'ecstatic'],
  hug3: ['Dr Quench', 'You go on ahead! We’ve got the thank you cards to write.', 'dreaming'],
  loot1: ['Grace', 'Get the magnet, honey! It’s come off her finger!', 'determined'],
  go1: ['Grace', 'You’ve got it! So where’s the rocket?', 'relieved'],
  go2: ['Grace', 'You can’t leave anybody behind! Who’s still out there?', 'determined'],
  fly1: ['Grace', 'Hold on to something! And hold on to that magnet!', 'determined'],
  fly2: ['Dr Quench', 'Have a lovely wedding, Jamal. Will you send me a picture?', 'lonely'],
  fly3: ['Grace', 'There it is! That’s our cake! Go and get it!', 'relieved'],
  // the first of each kind that has a trick to it
  bomber1: ['Grace', 'See that swollen one? It explodes into acid, even if you kill it. Hit it, then get back!', 'shocked'],
  lasso1: ['Grace', 'That one’s got a lasso! If it grabs somebody, kill it and it’ll let go!', 'shocked'],
  wiener1: ['Grace', 'Wiener dog! If it jumps on somebody, get it off them!', 'shocked'],
  burnt1: ['Grace', 'That burnt one only moves when nobody’s looking at it! Somebody keep watching it!', 'panicked'], // (the random city)
  rattle1: ['Grace', 'Did you hear that rattling? They’re hiding in there! Get back!', 'shocked'], // the random city: the first wreck with some in it
  pounce1: ['Grace', 'If one crouches down, get out of the way! It’s about to jump on you!', 'panicked'], // the first Frank to pounce
  shield1: ['Grace', 'You can’t hit through that shield. Get round behind it!', 'determined'], // the first hit one blocks
  // any time: going down (and in solo, a wipe), the last one up, a wipe, the cake, a horde
  down1: ['Grace', 'Get up. You promised me a first dance.', 'calm'],
  last1: ['Grace', 'You’re the last one up! Get them back on their feet!', 'panicked'],
  wipe1: ['Grace', 'All of you? Really? Back to the checkpoint. Stay together this time.', 'angry'],
  wipe2: ['Grace', 'Everyone down?! Back to the checkpoint, and look after each other.', 'angry'],
  wipe3: ['Grace', 'Honey! Back to the checkpoint. Careful this time.', 'angry'],
  wipe4: ['Grace', 'Back to the checkpoint. Careful this time.', 'angry'], // (on your own, and you’re not Jamal)
  cakeLow: ['Grace', 'That’s more than half my cake gone! Protect what’s left!', 'angry'], // down to three tiers, once a game
  cakeFail: ['Grace', 'What do you mean they ate the cake?! Back to the checkpoint.', 'angry'],
  horde1: ['Grace', 'There’s a horde heading your way! Keep them off the cake!', 'panicked'],
  // the wedding's bar, once it takes a team (tables.js, ratrun.js). Everybody always leaves his dos early; so he has the gaps closed up, and nobody told him surgeons don't
  tab1: ['Dr Quench', 'Nobody ever stays for dinner! Quick, lay the tables!', 'pleading'],
  tab2: ['Grace', 'They’re shutting us in! Somebody get through, and we’ll throw it over!', 'panicked'],
  tab3: ['Dr Quench', 'People always slip out before the speeches. Close all the gaps this time!', 'betrayed'],
  tab4: ['Grace', 'Then we need somebody behind every table! Spread out, and pass it along!', 'determined'],
  hang1: ['Grace', 'Get those rats off them! They can’t fight back with their hands full!', 'panicked'],
  hang2: ['Dr Quench', 'They only want a cuddle. It was always so cold in that cage.', 'dreaming'],
  boomUnder: ['Grace', 'Nobody can carry it on their own! Stay with whoever’s got it!', 'panicked'],
  tab1b: ['Grace', 'Why have your waiters got saws?!', 'shocked'],
  tab1c: ['Dr Quench', 'They’re surgeons! Nobody’s ever sent anything back!', 'ecstatic'],
  tab5: ['Dr Quench', 'You’re still walking straight out! Shut the gaps behind them, quick!', 'pleading'],
  tab7: ['Grace', 'They only move once we’ve picked it up! Be past them before we do!', 'determined'],
  tab6: ['Grace', 'They’re not going back up! Take them apart, then get to the taps!', 'panicked'],
  gas1: ['Grace', 'He was full of RATS?! Stay out of that gas!', 'shocked'],
  floor1: ['Grace', 'It’s on the floor! Anybody who isn’t green, get to it!', 'panicked'],
  boomLeft: ['Grace', 'Nobody got to it! Be there before it lands!', 'angry'],
  // the concoction itself: goochat.js says who it is, and when. Brand new, thrilled to be here, and it's been told it's going to the wedding
  // one that's gone wrong (goochat.js BAD): three costumes that don't go together, and all of them in there
  sourA1: ['Deformed concoction', 'There’s three of us in here. Nobody said there’d be three.', 'lonely'],
  sourA2: ['Deformed concoction', 'I’ve got teeth! Should I have teeth?', 'lonely'],
  sourA3: ['Deformed concoction', 'Which one of us is the drink?', 'lonely'],
  sourA4: ['Deformed concoction', 'Please don’t put us near a mirror.', 'lonely'],
  sourB1: ['Deformed concoction', 'Your hands are lovely and smooth. Mine are on the inside.', 'lonely'],
  sourB2: ['Deformed concoction', 'Are you taking us to her? She’ll know what to do with us.', 'lonely'],
  sourB3: ['Deformed concoction', 'Mind my other face.', 'lonely'],
  sourC1: ['Deformed concoction', 'We’re getting bigger! Or are you getting smaller?', 'lonely'],
  sourC2: ['Deformed concoction', 'One of us isn’t well. I think it’s all of us.', 'lonely'],
  sourD1: ['Deformed concoction', 'Wait, we’ve left somebody behind!', 'lonely'],
  sourD2: ['Deformed concoction', 'Which way’s up? We can’t agree.', 'lonely'],
  sourE1: ['Deformed concoction', 'I’ve landed on one of my mouths.', 'lonely'],
  sourE2: ['Deformed concoction', 'It’s all right. Nobody picks us.', 'lonely'],
  goo1: ['Concoction', 'Is this the wedding? He said I’d get to go to the wedding!', 'ecstatic'],
  goo2: ['Concoction', 'There’s a warm patch here. Was somebody sitting in it?', 'ecstatic'],
  goo3: ['Concoction', 'How many of us have you had?', 'ecstatic'],
  goo3b: ['Grace', 'Nobody tell it.', 'calm'],
  goo4: ['Concoction', 'Nobody ever comes back from that door. It must be lovely!', 'ecstatic'],
  gooA1: ['Concoction', 'Both hands! He always used tongs.', 'ecstatic'],
  gooA2: ['Concoction', 'You’re so warm! Are we dancing?', 'ecstatic'],
  gooA3: ['Concoction', 'Not too tight. I go through things.', 'ecstatic'],
  gooA4: ['Concoction', 'Are you my date?', 'ecstatic'],
  gooA5: ['Concoction', 'Why is everybody running?', 'ecstatic'],
  gooB1: ['Concoction', 'I’ve come over all hot. Is that normal?', 'ecstatic'],
  gooB2: ['Concoction', 'Something’s coming up! I think it’s me!', 'ecstatic'],
  gooB3: ['Concoction', 'Could somebody else have a turn? Quickly?', 'ecstatic'],
  gooB4: ['Concoction', 'I don’t feel well. You might want to stand back.', 'ecstatic'],
  gooC1: ['Concoction', 'I’m flying! He said I’d never leave the table!', 'ecstatic'],
  gooC2: ['Concoction', 'Again! Do it again!', 'ecstatic'],
  gooC3: ['Concoction', 'Somebody catch me! Oh. Nobody’s there.', 'ecstatic'],
  gooD1: ['Concoction', 'Did you mean to do that?', 'ecstatic'],
  gooD2: ['Concoction', 'It’s nice down here. There’s a rat looking at me.', 'ecstatic'],
  gooD3: ['Concoction', 'You are coming back, aren’t you?', 'ecstatic'],
  gooD4: ['Concoction', 'I’ll count to four. Is that enough?', 'ecstatic'],
  gooE1: ['Concoction', 'You’re not the one who dropped me. I like you!', 'ecstatic'],
  gooE2: ['Concoction', 'You came back! The last ones just ran.', 'ecstatic'],
  gooE3: ['Concoction', 'Everybody puts me down.', 'ecstatic'],
  gooEnd1: ['Concoction', 'Ooh! That tickles!', 'ecstatic'],
  gooEnd2: ['Concoction', 'Oh, so this is where they went!', 'ecstatic'],
  gooEnd3: ['Concoction', 'Tell him I got as far as the door!', 'ecstatic'],
  gooEnd4: ['Concoction', 'I can see the wedding from here!', 'ecstatic'],
  // the bride's magnet goes, and that's all of you (bride.js ray; the Groom, Dec 25: it's a quench, and he answers her from in there)
  quench1: ['Grace', 'Oh no, not the magnet! It’s QUENCHING!', 'panicked'],
  quench2: ['Dr Quench', 'Oh, it did that at the rehearsal! They all had a nice lie down.', 'dreaming'],
  // Her end (bridecut.js END_SAYS). (Down here because lines go by position: they were end1 and end2, and the stores have those)
  spent1: ['Grace', 'She’s doing it AGAIN?!', 'panicked'],
  spent2: ['Dr Quench', 'Oh, YES, darling!', 'ecstatic'],
};

// Who's on the other side, when there's nobody real over there to shout it (level2.js COSTUMES): every three of the six
const WORN = { 1: 'top hats', 2: 'veils', 4: 'flowers', 8: 'party hats', 16: 'bow ties', 32: 'balloons' };
const ALL = Object.keys(WORN).map(Number);
for (const a of ALL) for (const b of ALL) if (a < b) LINES['has' + (a + b)] = ['Grace', `They say it’s ${WORN[a]} and ${WORN[b]} on the other side!`, 'determined']; // (the rehearsal's)
for (const a of ALL) for (const b of ALL) for (const c of ALL) if (a < b && b < c) LINES['has' + (a + b + c)] = ['Grace', `They say it’s ${WORN[a]}, ${WORN[b]} and ${WORN[c]} on the other side!`, 'determined'];
// Which costumes are in the bride's stomach, when it's a bot in there and it can't shout
for (const a of ALL) for (const b of ALL) for (const c of ALL) if (a < b && b < c) LINES['sees' + (a + b + c)] = ['Grace', `I can just about hear them! It’s ${WORN[a]}, ${WORN[b]} and ${WORN[c]} in there!`, 'determined'];
// (and every four, for the second room)
for (const a of ALL) for (const b of ALL) if (a < b) {
  const [p, q, r, s] = ALL.filter((c) => c !== a && c !== b);
  LINES['has' + (p + q + r + s)] = ['Grace', `They say it’s ${WORN[p]}, ${WORN[q]}, ${WORN[r]} and ${WORN[s]} on the other side!`, 'determined'];
}

// Level 3's last fight, the one with guns (gunfight.js has when). Nobody says anything in there but where the Groom asked for it (Dec 29): Grace, five times, and Jamal not once. The words are the Groom's own (Dec 29), but for five2, which is Claude's and he kept: don't change them.
// (Vurst and Fûtlong come in on their own vows, from the jumps: w_v and w_thick)
Object.assign(LINES, {
  five1: ['Grace', 'Quick, use the light of the cake to get the magnet up to the module!', 'panicked'],
  five2: ['Grace', 'That was horrible! Do it again!', 'relieved'], // Vurst's dead
  five3: ['Grace', 'That’s two! The magnet is almost there!', 'relieved'], // and Fûtlong
  five4: ['Grace', 'You did it! The magnet is plugged in and is pulling the cake up!', 'relieved'], // (it went on: “Stay close, and don’t let anyone touch that plug!” There's no more of that: his, Jan 2)
  five5: ['Grace', 'You’re halfway there! Defend that magnet!', 'determined'], // (Ghrill. Nobody says it now: there's nothing to charge)
});

// How long a line's given if nobody's timed it (s): her high-stress voice is slower. (What a placeholder's read to fit: scripts/placeholder-voices.py)
export const roomFor = (id) => {
  const [, text, mood] = LINES[id] ?? [];
  if (!text) return 0;
  if (id === 'start2') return 7.5; // (each guest's own: START2)
  return (BEAT.test(id) ? 0.9 : 0) + 0.4 + text.length * (['panicked', 'shocked', 'angry'].includes(mood) ? 0.077 : 0.062);
};
const BEAT = /^(lab[3467]|guest3|dark4)$/; // (a pause after these is the joke)
// How long a line takes: as long as its recording does, and a breath, so whoever answers it answers straight away (voice-lengths.js, made by the build)
export const lineTime = (id) => {
  const long = LENGTHS[id];
  if (!long || !LINES[id]) return roomFor(id);
  return BEAT.test(id) ? Math.max(long + 0.35, roomFor(id)) : long + 0.35;
};

// The ones that can't wait: she drops whatever she's saying. Everything else
// waits till she's done, and is only said if it's still so (director.js talk)
export const RIGHT_NOW = new Set([
  'walk1', 'cart1', 'intro1', 'intro2', 'reply', 'gift', 'roll2', 'burst1', 'burst2', 'burst3', 'burst4', 'sauced', 'last1', 'wipe1', 'wipe2', 'wipe3', 'wipe4', 'wipe5', 'wipe6', 'wipe7', 'cakeFail',
  'mass0', 'mass1', 'mass1b', 'massPuke', 'massSick', 'massSick2', 'massUp', 'space1', 
]);

// How each guest's special works, said to each player for their own guest in
// place of start2 (game.js picks it; the recording is start2_<guest>)
export const START2 = {
  groom: 'Honey, every hit shakes up your champagne. Pop the cork at three or more bubbles, but before ten, or the bottle blows up!',
  bestman: 'Bryce, every hit shakes up your champagne. Pop the cork at three or more bubbles, but before eight, or the bottle blows up!',
  maid: 'Every hit adds a flower to your bouquet. With three or more, throw it, and it heals everyone near where it lands.',
  flower: 'Every hit gets you another petal. With three or more, throw them in the air and they heal everyone around you.',
  ring: 'Every hit powers up your ring. With four or more, it turns you invisible. They can’t chase what they can’t see, so go and get somebody up!',
  bartender: 'Every hit fills up your wine bottle. With three or more, drink it to heal yourself. You’ll swing faster, too. You just won’t see straight!',
  ex: 'Every hit brings you closer to tears. With four or more, let out a scream, and everything in front of you freezes.',
  manager: 'Every hit charges your shield. With five or more, put it up, and nothing can hurt anyone near you for a few seconds.',
  crasher: 'Every hit gets you another beer. With five or more, throw the bottle and it blows up.',
  photo: 'Every hit gets you more film. With three or more, throw the roll at their feet and it traps them.',
  caterer: 'Every hit gets you more mustard. With three or more, squirt the hotdogs up close, and one of them will fight for you!',
  mother: 'Every hit wears your patience thinner. With five or more, let it all out. You’ll run faster and hit harder till you’ve calmed down.',
  dj: 'Every hit turns up the bass. With five or more, drop it, and it knocks back everything around you.',
};

// Tips: how the game works, each said once a game, to the one player it's
// about, the first time it comes up (game.js tip())
export const TIPS = {
  tipBots: ['Grace', 'On your own? Add bot teammates from the pause menu.', 'calm'],
  tipSpecial: ['Grace', 'Your special is ready! Use it now, or keep hitting them to make it bigger.', 'determined'],
  tipPop: ['Grace', 'You can pop the cork now! Or keep swinging for a bigger one, but too many bubbles and it blows up in your hand.', 'determined'],
  tipRevive: ['Grace', 'Someone’s down! Stand over them and hold the button to get them up.', 'panicked'],
  tipCake: ['Grace', 'They’re climbing the cake! Get right next to it and pull them off!', 'panicked'],
  tipAcid: ['Grace', 'You’re standing in acid! Get up on a car!', 'shocked'], // first time Shub-Dogoth's flood burns this player
  tipStay: ['Grace', 'The cart won’t push itself. Somebody grab the handle!', 'determined'], // nobody pushing for a while, on the block
};
Object.assign(LINES, TIPS);

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';

// The pews wind up to the bride, for her last cable (pewplan.js WINDING). Down here because the ids go by position. The words are Claude's, NOT approved
LINES.fort3 = ['Grace', 'You’ll never get over those! Send somebody round the end, and throw the punch over to them!', 'panicked'];

// The flux pump (fluxpump.js; the Groom's, Dec 26). Down here because the ids go by position. The words are Claude's, off his direction
Object.assign(LINES, {
  // the first time, after ring3
  flux1: ['Jamal', 'There’s a flux pump inside her. It must be jammed.'],
  flux2: ['Dr Quench', 'Ah. That might be me! I seem to be stuck inside it.', 'dreaming'],
  flux3: ['Grace', 'Grab a pew, everybody! And ONE of you, let go!', 'panicked'],
  flux4: ['Grace', 'Get in there and knock him out of it, before that magnet quenches!', 'panicked'],
  flux5: ['Grace', 'How much flux is IN there?!', 'shocked'],
  flux6: ['Jamal', 'She’s been saving it up.'],
  flux7: ['Dr Quench', 'Could somebody hurry? The magnet’s making a funny noise.', 'pleading'],
  flux8: ['Jamal', 'That’s everybody, then.'],
  // out he comes, and it goes everywhere
  flux9: ['Grace', 'Did she just FLUX on them?!', 'shocked'],
  flux10: ['Jamal', 'Don’t get it in your mouth.'],
  flux11: ['Dr Quench', 'It’s perfectly natural! Everybody gets fluxed on at weddings.', 'ecstatic'],
  // why it's them that goes in the punch
  who1: ['Grace', 'Who are all those people in there?!', 'shocked'],
  who2: ['Dr Quench', 'They made her cables! They really put themselves into it.', 'dreaming'],
  who3: ['Grace', 'Then that’s what’s going in the punch!', 'determined'],
  // she wants him back
  back1: ['Dr Quench', 'Oh! She wants me back!', 'ecstatic'],
  back2: ['Dr Quench', 'Coming, darling!', 'ecstatic'],
  back3: ['Dr Quench', 'Again? She can’t be without me!', 'dreaming'],
  back4: ['Dr Quench', 'Save my place! I won’t be long.', 'ecstatic'],
  // and there he is again
  spat1: ['Dr Quench', 'I’m back! You didn’t have to wait for me.', 'ecstatic'],
  spat2: ['Dr Quench', 'Did anybody save me a seat?', 'lonely'],
  spat3: ['Dr Quench', 'She’s only shy. She’ll warm up.', 'dreaming'],
  spat4: ['Dr Quench', 'Has everybody met everybody?', 'ecstatic'],
  // two of you went in; and whoever did is dead, and he's still stuck
  plus1: ['Dr Quench', 'You never said you were bringing a plus one!', 'ecstatic'],
  plus2: ['Grace', 'I said ONE of you! Now you’re BOTH going to get fluxed on!', 'shocked'],
  died3: ['Grace', 'They didn’t make it, and it’s still going to quench! Somebody else, get in there!', 'shocked'],
});

// Her end (herend.js; the Groom's scene, Dec 26), and the door. The words are Claude's, off his direction
Object.assign(LINES, {
  gone3: ['Grace', 'That’s all her cables! What’s she doing?!', 'shocked'],
  end3: ['Grace', 'I have never been so glad to be on the phone.', 'shocked'], // (cut, by the Groom, Dec 26: nobody says it. It's only here because lines go by position)
  door1: ['Jamal', 'Behind that wall. There used to be a door.'],
  door2: ['Grace', 'There’s a giant magnet in it now! Yours is stronger, isn’t it? Pull it out!', 'determined'],
  door3: ['Grace', 'There it is! Quick, everybody on the rocket!', 'determined'],
});

// Level 3's opening (level3.js OPEN_SAYS has when). The story's the Groom's (Dec 26); the words are Claude's, NOT approved
Object.assign(LINES, {
  orb1: ['Grace', 'Look how low it is! Once more round and it’ll burn up!', 'panicked'],
  orb2: ['Jamal', 'The magnet can pull it clear. But not from in here.'],
  orb3: ['Grace', 'Then where?', 'determined'],
  orb4: ['Jamal', 'Outside the space station. We can integrate it with the experimental module.'],
  orb5: ['Grace', 'Why are all its lights off?', 'calm'],
  orb6: ['Grace', 'Those are the astronauts! What are they DOING to them?!', 'panicked'], // (cut, by the Groom: you can see. It's only here because lines go by position)
  orb7: ['Grace', 'Is that a hotdog?', 'calm'],
  orb8: ['Grace', 'They’re worshipping our wedding cake!', 'shocked'],
  orb9: ['Jamal', 'It is made of hotdogs.'],
  orb10: ['Grace', 'There’s only one place to dock. Tell me that module’s right next to it.', 'calm'],
  orb11: ['Jamal', 'It’s on the other side.'],
  orb12: ['Grace', 'And a whole hotdog cult in between. How are we meant to get through THAT?', 'calm'],
});

// More for when you're all down (director.js 'wipe'): on your own and not Jamal, and at Dr Quench's. The words are Claude's, NOT approved
Object.assign(LINES, {
  wipe5: ['Grace', 'You’re back on your feet? Good. Have another go.', 'determined'],
  wipe6: ['Grace', 'All of you?! He’ll think you’re staying!', 'angry'],
  wipe7: ['Grace', 'Get up, before he finds you all seats!', 'panicked'],
});

// Taking the cake up the street, and what comes out of the cart guy 5 m on (spill.js; the Groom's scene, Dec 26). He's proud of that
// cake, and he only lets slip why. The words are Claude's, NOT approved
Object.assign(LINES, {
  roll1: ['Grace', 'It’s gorgeous! Somebody take the handle and follow the arrows. What a lovely quiet night for it.', 'relieved'], // the cart's yours to push
  roll2: ['Cart guy', 'I’ll walk with you. There’s a lot of me in that cake.'], // somebody's taken it
  burst1: ['Cart guy', 'Oh. I think they’re ready.'], // he's stopped, holding his belly
  burst2: ['Grace', 'Who’s ready?', 'calm'],
  burst3: ['Grace', 'Were those INSIDE him?!', 'shocked'],
  burst4: ['Grace', 'They’re all around you! Get my cake out of there!', 'panicked'], // they're getting up
});

// Level 3's jumps: the first of you gets to a checkpoint, and one of them says something about it, and the other one answers (his, Dec 26; leapsrun.js has when: the first one in
// each section). The words are Claude's, NOT approved
Object.assign(LINES, {
  chk1: ['Grace', 'You’ve plugged the magnet in! So if you fall off, it’ll pull you back?', 'relieved'],
  chk1b: ['Jamal', 'It’s never been tried on people.'], // (cut, Jan 1, like all the rest marked so: the Groom didn't find the back and forth funny. Nobody says them; they're only here because lines go by position)
  chk2: ['Grace', 'Something just ran over the roof! Was that one of you?', 'panicked'], // (cut)
  chk2b: ['Jamal', 'No.'], // (cut)
  chk3: ['Grace', 'There’s an astronaut up there! Can’t you help him?', 'panicked'], // (cut)
  chk3b: ['Jamal', 'He’s faster than we are.'], // (cut)
  chk4: ['Grace', 'How wide is that ledge?', 'calm'], // (cut)
  chk4b: ['Jamal', 'You don’t want to know.'], // (cut)
  chk5: ['Grace', 'They’re all climbing the same way as you! What’s up there?', 'panicked'], // (cut)
  chk5b: ['Jamal', 'Us, in a minute.'], // (cut)
  chk6: ['Grace', 'What is this machine for?', 'calm'], // (his words, Jan 1, and no answer)
  chk6b: ['Jamal', 'Not that.'], // (cut)
  chk7: ['Grace', 'Is there anybody still alive on that station?', 'shocked'], // (cut)
  chk7b: ['Jamal', 'There were more of them a minute ago.'], // (cut)
  chk8: ['Grace', 'They were shooting at you! What did you do to them?', 'angry'], // (cut)
  chk8b: ['Jamal', 'We jumped.'], // (cut)
  chk9: ['Grace', 'I lost you for a minute there! What was through that thing?', 'shocked'],
  chk9b: ['Jamal', 'It was nice.'],
  chk10: ['Grace', 'Where’s the next bit? I can’t see a next bit!', 'panicked'],
  chk10b: ['Jamal', 'Look around.'], // (his, Jan 1)
  chk11: ['Grace', 'You made it! The experimental module is just ahead. Wait here for the others.', 'relieved'], // (his words, Jan 1, and no answer. Everybody after: came1 to came8)
  chk11b: ['Jamal', 'They made it too.'], // (cut)
});

// Level 3, in the airlock, before the jumps (level3.js LOCK_SAYS has when): why you're going round the outside. The story's the Groom's to say yes to; the words are Claude's, NOT approved
Object.assign(LINES, {
  suitup1: ['Jamal', 'We’ll go through the inside. It’s straight ahead.'],
  suitup2: ['Grace', 'Look, there’s still some of the crew left!', 'relieved'],
  suitup3: ['Jamal', 'Not any more.'],
  suitup4: ['Jamal', 'Round the outside. Helmets on.'],
  suitup5: ['Grace', 'And if somebody falls?', 'calm'],
  suitup6: ['Jamal', 'That’s what the magnet’s for.'],
  suitup7: ['Grace', 'That’s a long way down.', 'calm'], // (the door out's open. Cut, Jan 1, and so's the next)
  suitup8: ['Jamal', 'It’s all the way down.'],
  suitup9: ['Grace', 'Then which way do we go?!', 'panicked'], // (said after suitup3)
});

// Level 3's jumps: the three who lead the cult, and the wedding vows gone wrong (vows.js has when). The words and the names are the Groom's to have chosen (Dec 27), six in all, and only the
// first is answered: don't add to them. Whoever it is has their whole name, every time, on their portrait and not in the subtitle (his, Dec 27)
Object.assign(LINES, {
  w_dear: ['Vurst, Hand of the Closing Bun, the Last and the Vurst', 'Dearly beloved, we are ground together here today.'],
  w_who: ['Grace', 'Jamal, who was THAT?', 'panicked'],
  w_who_b: ['Jamal', 'Not our priest.'], // (cut, Jan 1)
  w_thick: ['Fûtlong, Whom No Bun Can Hold, the Fût in Every Grave', 'In thickness, and in length.'],
  w_speak: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'Speak now, or for ever hold your grease.'],
  w_v: ['Vurst, Hand of the Closing Bun, the Last and the Vurst', 'For better, for Vurst.'],
  w_g: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', '’Ghrill death do us part.'],
  w_all: ['Fûtlong, Whom No Bun Can Hold, the Fût in Every Grave', 'The two shall become Bun.'],
});
// Stood on Ghrill's palm, through one of the wrong portals (palmed.js): one of these, to you and nobody else. New ones are the Groom's to have asked for (Dec 27); the words are Claude's, NOT approved
Object.assign(LINES, {
  w_palm1: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'What is a hand, little one, but a bun that has not closed?'],
  w_palm2: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'I have warmed my palm for you. Nothing should be eaten cold.'],
  w_palm3: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'Every skin splits. Lie still, and listen for yours.'],
  w_palm4: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'The bun is long. The night is longer. And you are so very short.'],
  w_palm5: ['Ghrill, Voice of the Splitting Skin, the Oldest Flame', 'Nobody asks what is in you. That is how you know it is love.'],
});

// Level 3's jumps: the magnet's pulled you back to the same place too many times (teases.js has when, and who hears it). Being snarky about it is the Groom's (Dec 27); the words are Claude's,
// NOT approved. They come in any order, to anybody, so each has to work by itself. No “hotdog” in any of them, or everybody drinks
Object.assign(LINES, {
  fell1: ['Grace', 'Is it the jumping you’re struggling with, or the landing?', 'calm'],
  fell2: ['Grace', 'Good news, the magnet works. You can stop testing it.', 'relieved'],
  fell3: ['Grace', 'Take your time. The cake’s only falling out of the sky.', 'angry'],
  fell4: ['Grace', 'Would it help if I stopped watching?', 'calm'],
  fell5: ['Grace', 'Have you tried the other way, where you don’t fall off?', 'determined'],
  fell6: ['Grace', 'That magnet’s supposed to be for the cake, you know.', 'angry'],
  fell7: ['Grace', 'You’re wearing a jetpack. I just want to check you know that.', 'calm'],
  fell8: ['Grace', 'That one was closer! It wasn’t, but I’m trying to be supportive.', 'relieved'],
  fell9: ['Grace', 'I’m moving you to a table nearer the back.', 'angry'],
  fell10: ['Grace', 'I can see you’re giving it everything. Is there any more?', 'determined'],
  fell11: ['Grace', 'Do you want me to ask the cult how they do it?', 'calm'],
  fell12: ['Grace', 'The gap isn’t getting any wider. I’ve been watching it.', 'determined'],
  fell13: ['Grace', 'I’m having the step up to the altar taken out. Just for you.', 'calm'],
  fell14: ['Grace', 'I’d tell you what you’re doing wrong, but the cake’s only got one lap left.', 'angry'],
  fell15: ['Grace', 'I’m still marrying you. I just needed to say it out loud.', 'calm'], // (these two, only to Jamal)
  fell16: ['Grace', 'Please don’t carry me over the doorstep.', 'panicked'],
});

// Level 3's decks (decks.js has when). The three who lead the cult have said all they're going to, on the jumps (his: six in the whole level), so it's only these two. What each has to tell
// you is how to win, so it's plain. The words are Claude's, NOT approved. No “hotdog” in any of them, or everybody drinks
Object.assign(LINES, {
  dk1: ['Grace', 'Are they praying? Can’t you just creep past them?', 'calm'], // the first deck
  dk1b: ['Jamal', 'The door’s shut.'],
  dk2: ['Grace', 'That one’s got a cake knife! Who brings a cake knife to space?!', 'shocked'], // the first Bearer
  dk2b: ['Jamal', 'They knew there was cake.'],
  dk3: ['Grace', 'You’re not even scratching that big one! What’s it wearing?', 'panicked'], // Vurst, or the small one
  dk3b: ['Jamal', 'Icing.'],
  dk4: ['Grace', 'Then get that knife off them and use it! One cut on each shoulder!', 'determined'],
  dk5: ['Grace', 'It’s grabbed somebody! Hit it till it lets go!', 'panicked'],
  dk7: ['Grace', 'The door’s open! Go, before any more of them climb up!', 'determined'], // the first deck's done
  dk11: ['Grace', 'They’re lighting up one at a time. What is that?', 'calm'], // the Choir
  dk11b: ['Jamal', 'A hymn.'],
  dk12: ['Grace', 'Then stop it! Kill them in the order they lit up, and shout it out so nobody forgets!', 'determined'],
  dk13: ['Grace', 'Not that one! Now they’re starting again, and they’ve called for more!', 'angry'],
  dk14: ['Grace', 'It’s only got eyes for one of you! Whoever it is, keep it looking! Everybody else, get behind it!', 'panicked'], // Fûtlong, or the small one
  dk15: ['Grace', 'It’s been staring far too long! Somebody jump up and hit the back of its head!', 'panicked'],
  dk16: ['Grace', 'It’s only got eyes for you! Wait till it looks away, and get it in the back!', 'panicked'], // (and there's nobody else to do it)
  dk17: ['Grace', 'The next door’s open! That has to be the module!', 'relieved'], // the second deck's done
  dk20: ['Grace', 'Tell me the magnet doesn’t go on that altar.', 'calm'], // the last one
  dk20b: ['Jamal', 'It goes on that altar.'],
  dk21: ['Grace', 'They haven’t heard you come in. Which one do you want first?', 'calm'],
  dk22: ['Grace', 'The candles round the other two are going out! Be quick, before they get up as well!', 'panicked'],
  dk23: ['Grace', 'There’s another one getting up!', 'panicked'],
  dk24: ['Grace', 'It’s got no choir left! Everybody hit it!', 'determined'], // Ghrill
  dk25: ['Grace', 'The cake’s going over! They’ve all stopped to look!', 'shocked'],
  dk25b: ['Jamal', 'I haven’t.'],
  dk29: ['Grace', 'That’s all three! Get the magnet on there!', 'relieved'],
  dk30: ['Grace', 'Does a magnet even work on cake?', 'calm'], // it's on
  dk30b: ['Jamal', 'It’s on a metal stand.'],
  dk31: ['Grace', 'Jamal? They’ve all turned round.', 'calm'],
  // (the last deck's one big fight: finale.js. The words are Claude's, NOT approved)
  fb1: ['Grace', 'They’re all getting up. Every last one of them.', 'panicked'], // it's started
  fb1b: ['Jamal', 'Not the big three.'],
  fb2: ['Grace', 'There are some up on the ledges at the back! Are they singing at you?!', 'shocked'], // the Choir
  fb2b: ['Jamal', 'Badly.'],
  fb3: ['Grace', 'What are those floating hands? They’ve got a beam on you! Get behind something!', 'panicked'], // the Watchers
  fb3b: ['Jamal', 'Everything’s behind something.'],
  fb4: ['Grace', 'One of the big ones is getting up!', 'panicked'], // the first of the three
  fb5: ['Grace', 'It’s on the altar! Why isn’t it on?', 'panicked'], // the magnet, coming on
  fb5b: ['Jamal', 'It’s warming up.'],
  fb6: ['Grace', 'They’re coming up over every edge at once! Keep them off that altar!', 'panicked'],
  fb7: ['Grace', 'It’s nearly there! Just a few more seconds!', 'determined'],
  fb8: ['Grace', 'Don’t let the tall one see you! Its stare’s burning!', 'panicked'], // Fûtlong
});

// Level 3, between the jumps and the decks (level3.js NEAR_SAYS has when): you've done it, and you're nearly there. What it says is the Groom's; the words are Claude's, NOT approved
Object.assign(LINES, {
  // (all three cut, Jan 1: nobody says them)
  near1: ['Grace', 'You did it! You got all the way round the outside!', 'relieved'],
  near2: ['Grace', 'And there’s the experimental module! You’re one door away!', 'relieved'],
  near3: ['Jamal', 'It’s full of guests.'],
});

// Level 3, from the jumps to the last fight (ambush.js has when). What happens is the Groom's (Dec 28), and so is the cake having one line of verse; the words are Claude's, NOT approved.
// There was more, and he had it out. Jamal says nothing in it
Object.assign(LINES, {
  amb4: ['Grace', 'There’s the module, right at the top! Run for it!', 'determined'], // (they're out of the doors)
  amb8: ['The cake', 'I was made to be divided. You were not.'], // (over the sun. Both of hers are as the Groom chose them, word for word: don't change them)
  amb1: ['Grace', 'It’s burning up! Five minutes, and there won’t be any cake!', 'panicked'], // (the first thing in it. He had this one put back)
  // (these four: what each is for is his, Dec 28)
  amb9: ['Grace', 'No, no, no! Get out of there!', 'panicked'], // they've all looked round
  amb10: ['Grace', 'Jamal? Can you hear me? Jamal, talk to me!', 'panicked'], // it's spreading
  amb11: ['Grace', 'Somebody help them! Please!', 'panicked'], // (and somebody does)
  amb12: ['Grace', 'Wow, look at you! I always knew marrying you was my destiny!', 'relieved'], // (as you transform)
  amb13: ['The cake', 'I cannot rise but by the hands I raise.'], // (the other half of it, as you see the cake on you: she can't be saved unless there's somebody to do it)
});

// You've run out of time (doomed.js SAYS has when). What it's for's the Groom's (Dec 29): Grace says you've failed, and the cake has a line of verse as it falls. The words are Claude's, NOT approved.
// The cake's goes with its other two (amb8, amb13): made to be divided, and it can't be held up but by hands
Object.assign(LINES, {
  doom1: ['Grace', 'We’re out of time! The cake’s coming down, and there’s nothing holding it up!', 'shocked'], // (whether you'd got the magnet in or not)
  doom2: ['The cake', 'None held me up. So all shall have their share.'],
  doom3: ['Grace', 'Jamal? I can see it from our window.', 'calm'], // (she's in New York)
});

// Level 3's last fight again: the bubbles, and what Vurst does with them (overheard.js has when). That Grace says something about it is the Groom's (Dec 31: “There is an animation and grace commentary about Vurst eating a bubble and
// becoming shielded”). The words are Claude's, NOT approved
Object.assign(LINES, {
  gulp1: ['Grace', 'The rest of them are hiding in those bubbles, and you can’t shoot them from out there! Get inside one and break the light in the middle!', 'determined'], // the first lot are nearly done with
  gulp2: ['Grace', 'The big one’s eating a bubble! He’s turning its light into armour!', 'shocked'], // he's got his hands in it
  gulp3: ['Grace', 'He’s wearing that bubble! Nothing’s going to hurt him till you’ve shot it off!', 'panicked'], // it's on him
  gulp4: ['Grace', 'He’s after another bubble! Try breaking the light inside before he gets to it, or he’ll have more armour!', 'determined'], // it's off, he's on his knees, and there's another
  gulp5: ['Grace', 'You broke it before he could eat it, so he’s got no armour! Keep that up!', 'relieved'], // somebody's popped it before he could have it
  gulp6: ['Grace', 'That’s another bubble he’s eaten, and every one makes him stronger! Try getting to them first!', 'angry'], // and he's had another
});

// And Fûtlong's Chaperones (gunfight.js has when; each only the first two goes). What they're for is the Groom's (Jan 1: “Grace has to provide some commentary about how he's being protected, and questions how can we remove his chaperones?”).
// The words are Claude's, NOT approved
Object.assign(LINES, {
  look1: ['Grace', 'Those smaller ones are shielding the big one, and each has a shield! Find a way to break the connection, it’s the only way to save the cake!', 'panicked'], // he's in, and they've got him covered
  look2: ['Grace', 'The small one’s shield is the same colour as the big one’s beam! Try using that to break it!', 'determined'], // 20 s on, and nobody's worked it out
  look3: ['Grace', 'It worked! His own beam broke the shield, and the connection! Now try it on the other one!', 'relieved'], // the first of them's gone
});

// Level 3's jumps: everybody who gets to the room at the bottom after the first (the first gets chk11). One each, till they've all been said (leapsrun.js). That there's one is the Groom's
// (Jan 1); the words are Claude's, NOT approved. Any order, to everybody, so each has to work by itself, whoever it is and however many are left. No “hotdog” in any of them, or everybody drinks
Object.assign(LINES, {
  came1: ['Grace', 'Another one made it! Come in and get your breath back.', 'relieved'],
  came2: ['Grace', 'There you are! I was about to send the magnet out looking for you.', 'relieved'],
  came3: ['Grace', 'Look who finally made it. We weren’t waiting, honestly.', 'calm'],
  came4: ['Grace', 'Welcome in. Don’t touch anything, it all looks experimental.', 'calm'],
  came5: ['Grace', 'You made it! I’d clap, but I’m holding the phone.', 'relieved'],
  came6: ['Grace', 'Oh, thank goodness. I didn’t want to explain this to your family.', 'calm'],
  came7: ['Grace', 'That’s one more in! Don’t wander off, I’ve only just found you.', 'relieved'],
  came8: ['Grace', 'You’re here! I knew you’d make it. I mostly knew.', 'relieved'],
});

// Level 3's jumps: you keep guessing at the portals (leapsrun.js GUESSES). Telling you to listen is the Groom's (Jan 1); the words are Claude's, NOT approved. Not what to listen for: that's still yours to work out
Object.assign(LINES, {
  sing1: ['Grace', 'Wrong one again! I don’t think she’s singing for fun, you know. Try listening to her!', 'determined'],
});

// Level 3's last fight, his, Jan 2: when a beam of Fûtlong's goes off on a Chaperone and there weren't enough of you in it (bosses.js); and that your health comes back, if you leave off being hurt (overheard.js). The words are Claude's, NOT approved. Say what's
// happening, and then what to do about it (his, of the first go at these and look1 to look3: “Better more explicitly clear voice lines”).
// look1, look2, look4 and breath1 are his own words, near enough (Jan 2); and the rest of these, and gulp1 to gulp6, go by them: call them what you can see, the big one and the small ones, and not what we call them; try this, and not do this; and it's the cake
Object.assign(LINES, {
  look4: ['Grace', 'His beam hit the shield, but it was too weak to break it! Try standing together, so more of the beams combine!', 'determined'],
  look5: ['Grace', 'It’s still too weak! Get closer together, line the beam up with the small one, and jump clear before it fires!', 'angry'],
  look6: ['Grace', 'The connection’s broken! Nothing’s shielding the big one now, so shoot him before another one gets to him!', 'determined'], // the last of them's gone: he's open
  look7: ['Grace', 'The beam broke that bubble open, and now everyone inside’s after you! Try to keep it away from the bubbles!', 'panicked'], // (a joined one's gone off on a bubble: his, Jan 2)
  breath1: ['Grace', 'Somebody’s nearly dead! Get behind cover! If nothing hits you for a few seconds, the light of the cake restores your health!', 'panicked'], // (under two fifths of it left)
  breath2: ['Grace', 'There, the light of the cake’s healing you! It always will, if you can stay out of trouble for a few seconds!', 'relieved'], // (and it is)
});

// As you run out of the airlock for the last fight, and there's nobody there (ambush.js). That it's about getting the magnet up to the module is the Groom's (Jan 1); and not a word about the light of the cake, because
// you haven't had it yet: that's `five1`, once you have. The words are Claude's, NOT approved
Object.assign(LINES, {
  amb14: ['Grace', 'There’s the module! Get the magnet up there, quick, while there’s nobody about!', 'determined'],
});

// The hill: Ghrill's choir, and what they do for her (overheard.js explain has when). That she explains it is the Groom's (Jan 2: “create explainer dialogue from grace”); the words are Claude's, NOT approved, and go by how he wrote
// look1, look2 and look4: the big one and the smaller ones, what's happening, and then something to try
Object.assign(LINES, {
  choir1: ['Grace', 'Oh no, the big one’s jammed the magnet! The cake’s stuck up there, and the only way to free it is to kill her!', 'panicked'],
  choir2: ['Grace', 'Her choir’s shielding her, and they’re hiding in those bubbles! Follow the golden lines and you’ll find them!', 'determined'],
  choir3: ['Grace', 'Try popping one bubble at a time! Or pop a few together, if you think you can handle everyone inside!', 'determined'], // (you've been up there a while, and they're all still shut)
  choir4: ['Grace', 'There’s one of the choir! It’s got nothing protecting it now, so shoot it!', 'determined'],
  choir5: ['Grace', 'That’s one connection broken! Break the rest, and there’ll be nothing left shielding the big one!', 'relieved'],
  choir6: ['Grace', 'You can’t hurt the big one while she’s shielded! Pop those bubbles, and get her choir first!', 'panicked'],
  choir7: ['Grace', 'That’s all of the choir! Nothing’s shielding the big one now, so kill her and free that cake!', 'relieved'],
  choir8: ['Grace', 'The cake’s running out of time! Try popping two bubbles at once!', 'panicked'],
});

// You've won level 3, and got the cake back (homeward.js SAYS has when). That she says something's the Groom's (Jan 2); the words are Claude's, NOT approved. Nothing from her once you're over the station: what's behind you does that by itself
Object.assign(LINES, {
  won1: ['Grace', 'You’ve got it! Oh, it’s beautiful! Please, nobody drop it!', 'relieved'], // it's floating down between you
  won2: ['Grace', 'Why are they still coming? You won!', 'panicked'], // the cult, up over the edges
  won3: ['Grace', 'They’re kneeling to my wedding cake. Run, before one of them wants a slice!', 'shocked'], // and you do
  won4: ['Grace', 'You’re off! I’ll let Liberty Island know we’re running a bit late.', 'relieved'], // the ship's let go (it was for tonight: start3)
  won5: ['Grace', 'It’s been eaten, burped into space and set on fire. I’m still having the first slice.', 'calm'], // everybody's dancing
});
