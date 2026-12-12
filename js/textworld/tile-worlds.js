// ─── Tile worlds — DATA for the big ASCII overhead engine (tileworld.js) ────
//
// Each is a LARGE, gentle, always-solvable overhead world (One Rule — never a
// frustrating maze). Grounded in research/wiki/tech/ascii-overhead-world-
// conventions.md: roughly-a-terminal-screen-sized maps CHAINED MegaZeux-style via
// edge exits, a roguelike lit/dark fog of war (the engine discovers as you go), a
// themed glyph vocabulary well past the old five symbols, and authored riddle
// CREATURES (no LLM, no free text — fixed data) whose gentle, always-solvable
// riddle opens a bonus way. Reaching the far `*` triggers the "surprisingly
// amazing" reveal.
//
// RIDDLE POOLS (2026-07-18, Trevor): every creature carries a POOL — a flat
// primary riddle plus a `more:[…]` list of extras. The engine rotates through the
// pool on each engagement (tileworld.js openRiddle `_ri`), so coming BACK to a
// character gives a NEW puzzle ("different each time"). Solving ANY riddle in the
// pool satisfies the creature (opens its gate, if it holds one). The riddles are
// logic / word-play / children's-lit / kid-safe tech-culture puzzles — NOT
// "what am I" — sourced and citation-verified in research/act6-riddle-bank.md
// (Tolkien's Riddles in the Dark, Grace Hopper's moth, the ONE→GONE trick, etc.).
// Every answer is a SINGLE letters-only word: the answer input allowlists a-z
// only (tileworld.js), so a multi-word/digit alternate is dead, unreachable data
// (the old 'the river' / 'a fox' / '7' alternates are cleaned out below).
//
// SOLVABILITY CONTRACT (One Rule floor): in every world an open corridor runs the
// full length of row 8 across every screen and straight to the goal, so the goal
// is reachable WITHOUT solving a single riddle or opening a single gate. Riddles
// and gates are always bonus. (Verified by BFS in the test suite — INV-55.)
//
// map markers: '@' start · '*' goal · '1'..'9' an NPC slot · 'G' a gate;
// every other char is a glyph looked up in `glyphs` (unknown → wall). Rows are
// padded to a rectangle with the world's wallChar, so a short row just grows more
// wall on its right — never place a walkable EDGE-exit tile past the intended width.

// The palette keys tileworld.js reads (PAL.<key>) — every world's `palette` must define
// each one, so a world can never silently fall back to a hard-coded colour.
export const TILE_PALETTE_KEYS = ['bg', 'you', 'glint', 'accent', 'dim', 'hint', 'title', 'floor', 'wall', 'friend'];

// ── THE GLIMMER DEEP — a dark cave that opens into a cavern of crystals ──────
export const GlimmerDeep = {
  id: 'cave',
  title: 'THE GLIMMER DEEP',
  wallChar: '#',
  gates: 'G',
  palette: {
    bg: '#05080e', you: '#ffd23f', glint: '#8fe3ff', accent: '#ffd23f',
    dim: '#4a6a8a', hint: '#6f90b6', title: '#8fe3ff',
    // hint: readable cues, 6.0:1 on bg
    floor: '#2a3a4e', wall: '#3a4a5e', friend: '#7fffbf',
  },
  glyphs: {
    '#': { ch: '#', color: '#3a4a5e', walkable: false, opaque: true },
    '.': { ch: '·', color: '#2a3a4e', walkable: true, opaque: false, alpha: 0.45 },
    '~': { ch: '~', color: '#2f6bd0', walkable: false, opaque: false, glow: 4, alpha: 0.85 },
    '"': { ch: '"', color: '#3f8f5a', walkable: true, opaque: false, alpha: 0.8 },
    '^': { ch: '^', color: '#6a7688', walkable: false, opaque: true },
    '%': { ch: '%', color: '#b98fff', walkable: false, opaque: true, glow: 8 },
    ',': { ch: ',', color: '#4a5568', walkable: true, opaque: false, alpha: 0.6 },
    '=': { ch: '=', color: '#b08a5a', walkable: true, opaque: false },
    'o': { ch: 'o', color: '#7fffd4', walkable: true, opaque: false, glow: 8 },
    'G': { ch: '|', color: '#c98a3a', glow: 6 },
  },
  npcs: [
    { slot: 1, char: 'w', color: '#7fffd4', name: 'Glim the glow-worm',
      riddle: 'I sleep in the rock, cold and hard, until a light finds me — then I shine blue and bright. I am what this whole deep is full of. What am I?',
      answers: ['crystal', 'crystals', 'gem', 'gems'],
      hint: 'It shines blue in the dark, and it starts with the letter C.',
      reward: 'Glim glows brighter. "A CRYSTAL — yes! Go deeper. A whole sky of them is waiting for you."',
      more: [
        { riddle: 'Here is a trickier one: which letter of the whole alphabet holds the most water?',
          answers: ['c'],
          hint: 'Say the letter out loud — it sounds just like a great big body of salt water.',
          reward: 'Glim ripples with light. "The letter C — it sounds just like SEA! Clever, clever."' },
        { riddle: 'Every letter you type turns into a number inside a machine. Long ago, people agreed on which number means which letter. Its short name is five capital letters. What is it?',
          answers: ['ascii'],
          hint: 'It is the secret code hiding behind every key on the board. It starts with A.',
          reward: 'Glim flickers like a little screen. "ASCII! Every letter you ever typed passed through it, in a way."' },
      ] },
    { slot: 2, char: 'x', color: '#8fe3ff', name: 'Newt the cave-newt', gate: 'G',
      riddle: 'I flow in the dark and never rest. I am cold, I am wet, and you crossed me on the bridge. What am I?',
      answers: ['water', 'river', 'stream'],
      hint: 'You walked over me on the log bridge — it starts with W.',
      reward: 'Newt claps its little feet. "WATER, of course! Here — I will pull the old gate aside for you."',
      more: [
        { riddle: 'I am alive but I never breathe, cold as a stone but never dead. I drink and drink, yet I am never thirsty. What am I?',
          answers: ['fish', 'fishes'],
          hint: 'One is swimming right beside you in the cold river. It starts with F.',
          reward: 'Newt points a webbed toe at the water. "A FISH! You looked right at the answer. The gate is yours."' },
        { riddle: 'There is a secret set of numbers every computer in the world can call to reach exactly one place: itself. What is that place, in one warm word?',
          answers: ['home', 'localhost'],
          hint: 'It is the place you always come back to, however far you wander. It starts with H.',
          reward: 'Newt smiles a small newt smile. "HOME. The deep is a kind of home too. In you go."' },
      ] },
    { slot: 3, char: 't', color: '#c9a3ff', name: 'Sella the stone turtle',
      riddle: 'A rainbow bends across the sky in bands of color. Count them for me — how many colors does a rainbow have?',
      answers: ['seven'],
      hint: 'It is one more than six.',
      reward: 'Sella nods slowly. "Seven. Just so. You count as well as you walk."',
      more: [
        { riddle: 'I have a face and two hands, but no arms and no legs at all. What am I?',
          answers: ['clock', 'clocks'],
          hint: 'I tell you when it is time to go. I start with C.',
          reward: 'Sella taps her shell, slow and steady. "A CLOCK. Slow and steady — just like me."' },
        { riddle: 'I eat up birds and beasts and trees, and even the tallest mountain, bite by bite — and nothing can ever hide from me. What am I?',
          answers: ['time', 'years'],
          hint: 'You cannot see me or hold me, but you always know when I have passed. I start with T.',
          reward: 'Sella\'s ancient eyes gleam. "TIME. I have known a great deal of it down here."' },
      ] },
    { slot: 4, char: 'm', color: '#ffb86b', name: 'Ora the ember-moth',
      riddle: 'Long ago, a real little flying creature got stuck inside a giant computer and stopped it cold. Someone taped it into the logbook: "first actual case of a bug." What was it?',
      answers: ['moth', 'bug'],
      hint: 'It has wings, it loves the light, and it started the whole word "debugging." It starts with M.',
      reward: 'Ora flutters toward your torch, proud. "A MOTH! We have been finding trouble in machines ever since."',
      more: [
        { riddle: 'I speak without a mouth and hear without ears. I have no body, but I come alive whenever you shout in a cave like this. What am I?',
          answers: ['echo', 'echoes'],
          hint: 'Shout hello in here and listen for what shouts it back. It starts with E.',
          reward: 'Ora answers in your own voice. "An ECHO — I only ever borrow other people\'s words."' },
        { riddle: 'Some old games hid a secret code: up, up, down, down, left, right, left, right, B, and one last button. What is the very last letter of that code?',
          answers: ['a'],
          hint: 'It is the last button in the famous code — and the first letter of the alphabet.',
          reward: 'Ora\'s wings flare bright. "The letter A! Thirty stars, small one — no extra lives needed."' },
      ] },
    { slot: 5, char: 'g', color: '#b98f6b', name: 'Boulder the rock-golem',
      riddle: 'You cannot see me, touch me, hear me, or smell me — yet I am everywhere the light has not reached. I was here before your torch, and I will be here after. What am I?',
      answers: ['dark', 'darkness', 'night'],
      hint: 'It is what your torch is pushing back right now. It starts with D.',
      reward: 'Boulder rumbles. "The DARK — you have been standing in the answer this whole cave."',
      more: [
        { riddle: 'I have a head and a tail, but no body at all. You drop me into arcade machines. What am I?',
          answers: ['coin', 'coins'],
          hint: 'Flip me — heads or tails? I start with C.',
          reward: 'Boulder flips a little stone chip. "A COIN! Insert to continue, eh?"' },
        { riddle: 'I have keys but open no locks. I have space, but no room to stand in. You can enter me, but never go inside. What am I?',
          answers: ['keyboard', 'keyboards'],
          hint: 'Your fingers are resting on one right now. It starts with K.',
          reward: 'Boulder chuckles, a slow landslide sound. "A KEYBOARD — you held the answer the whole time."' },
      ] },
    { slot: 6, char: 'b', color: '#9fd3ff', name: 'Deep the echo-bat',
      riddle: 'A giant thinking-machine once thought for millions of years about Life, the Universe, and Everything. Its answer was one number, spelled as a single word. What is the word?',
      answers: ['fortytwo'],
      hint: 'It is the number between forty-one and forty-three, spelled as one long word. It starts with F.',
      reward: 'Deep swoops once around the cavern. "FORTY-TWO. Deep Thought took millions of years. You took one guess."',
      more: [
        { riddle: 'In the very first computer adventure game, one strange five-letter word did absolutely nothing — but everyone who played typed it anyway. What is the word?',
          answers: ['xyzzy'],
          hint: 'It is not a real word at all — just five letters in a row, and it starts with X.',
          reward: 'Deep giggles, upside-down. "XYZZY! Nothing happens — and yet here you are, having typed it."' },
        { riddle: 'I have words but I never speak, and pages but I am not a tree. What am I?',
          answers: ['book', 'books'],
          hint: 'You are reading one right now, in a way. It starts with B.',
          reward: 'Deep folds a wing like a cover. "A BOOK! Even a deep dark cave needs a library."' },
      ] },
  ],
  screens: [
    // Screen 0 — THE CAVE MOUTH (east → screen 1). Glim (slot 1) lives here.
    { exits: { east: 1 }, map: [
      '##############################################',
      '#@...,,,....^^.....%.......o.....^^....,,....#',
      '#.......^....%%......~~~.........^^..........#',
      '#..^^...........o...~~~~~........,,,....%%...#',
      '#.......%%..........~~~~~~...........o.%%....#',
      '#...1.......^^^.....~~~~~~....o..............#',
      '#...........,,,.....~~~~~........^^..........#',
      '#.....o.........................,,,....o.....#',
      '#.............................................',
      '#......""......===.......%%.......^^.........#',
      '#....""""......===..........o...........%....#',
      '#.....""......===.....^^^........,,,....%%...#',
      '#.........,,,.....%%.........o...............#',
      '#......o.......^^....%%....,,,.....o....%%...#',
      '#....^^.......,,,.........o.....^^...........#',
      '##############################################',
    ] },
    // Screen 1 — THE UNDERGROUND RIVER (west → 0, east → 2). Newt's gate 'G' is a
    // bonus. Ora (slot 4) and Boulder (slot 5) wait off the river.
    { exits: { west: 0, east: 2 }, map: [
      '##############################################',
      '#.....,,,....~~~~.......%%.......^^....,,....#',
      '#...^^.......~~~~~..........4.........%%.....#',
      '#....o.......~~~~~....===........,,,.........#',
      '#.......%%...~~~~~....===...^^^..............#',
      '#..^^........~~~~.....===........o......%....#',
      '#............~~~~~..........2............%...#',
      '#.....,,,....~~~~~.......GG..................#',
      '............====..............................',
      '#............~~~~~....%%.....,,,....^^.......#',
      '#....5.......~~~~~..........o................#',
      '#.......^^...~~~~.......%%.......,,,....o....#',
      '#............~~~~~...^^..............%%......#',
      '#...,,,......~~~~~.........o.....^^..........#',
      '#.....%......~~~~....,,,.........o......%%...#',
      '##############################################',
    ] },
    // Screen 2 — THE CRYSTAL HALL (west → 1). Goal '*' on the row-8 corridor.
    // Sella (slot 3) and Deep (slot 6) hide among the crystals.
    { exits: { west: 1 }, map: [
      '##############################################',
      '#...%%....%%.....%%%....%%.....%%....%%%.....#',
      '#.%%...%%....%%......%%....%%%.....%%....%%..#',
      '#....%%...%%....%%%....%%....%%.....%%%......#',
      '#.%%....%%....%%....%%%...%%....%%.....%%....#',
      '#...%%....%%%....%%....%%....%%%....%%.......#',
      '#.%%...%%....%%....%%%....%%....%%....%%%....#',
      '#....%%....%%..3.%%....%%%....%%....%%.......#',
      '.........................................*...#',
      '#.6%%....%%%....%%....%%....%%%....%%....%%..#',
      '#.%%...%%....%%....%%%....%%....%%....%%%....#',
      '#....%%...%%%....%%....%%....%%.....%%.......#',
      '#.%%....%%....%%....%%%...%%....%%%....%%....#',
      '#...%%....%%....%%%....%%....%%....%%....%%..#',
      '#.%%...%%%....%%....%%....%%%....%%....%%%...#',
      '##############################################',
    ] },
  ],
  intro: 'You hold up your torch. The Glimmer Deep is dark and wide — but something glints, far off to the east. Type a direction to move: up, down, left, right.',
  wallLine: 'Cold rock. You feel along the wall for another way.',
  crossLine: 'The passage opens into a new cavern.',
  reveal: {
    kind: 'crystals',
    colors: ['#8fe3ff', '#c9a3ff', '#ffffff', '#7fffd4', '#ffd6f5', '#a3d5ff'],
    message: 'You step out onto a ledge — and stop, and stare. The Deep OPENS into a vast cavern, its walls and ceiling crusted with glowing crystals, a whole night sky brought underground. It was here the entire time, waiting for you to walk all this way and find it.',
  },
};

// ── THE WHISPERWOOD — an old forest that opens into a glade of fireflies ─────
export const Whisperwood = {
  id: 'forest',
  title: 'THE WHISPERWOOD',
  wallChar: 'T',
  gates: 'G',
  palette: {
    bg: '#040a06', you: '#ffd23f', glint: '#eaff8f', accent: '#eaff8f',
    dim: '#5a7a4a', hint: '#7a9c66', title: '#a3e08f',
    // hint: readable cues, 6.4:1 on bg
    floor: '#16281a', wall: '#1e3a22', friend: '#ffb84d',
  },
  glyphs: {
    'T': { ch: 'T', color: '#2f6b3a', walkable: false, opaque: true },
    '.': { ch: '·', color: '#4a3a24', walkable: true, opaque: false, alpha: 0.5 },
    '"': { ch: '"', color: '#3f8f4a', walkable: true, opaque: false, alpha: 0.8 },
    '~': { ch: '~', color: '#3f8fd0', walkable: false, opaque: false, glow: 4, alpha: 0.85 },
    '^': { ch: '^', color: '#2a6b34', walkable: false, opaque: true },
    'f': { ch: 'f', color: '#ff7fb0', walkable: true, opaque: false, glow: 6 },
    ',': { ch: ',', color: '#b0812a', walkable: true, opaque: false, alpha: 0.6 },
    '=': { ch: '=', color: '#7a5a34', walkable: true, opaque: false },
    'o': { ch: 'o', color: '#e8552a', walkable: true, opaque: false, glow: 6 },
    'G': { ch: '|', color: '#8a6b3a', glow: 5 },
  },
  npcs: [
    { slot: 1, char: 'v', color: '#ffb84d', name: 'Old Owl',
      riddle: 'I begin every "eternity," and I end every "time" and every "space." What letter am I?',
      answers: ['e'],
      hint: 'Look at the very first letter of the word "eternity."',
      reward: 'Old Owl blinks both eyes slowly. "The letter E. A poet asked that one once, long ago. You would have made him proud."',
      more: [
        { riddle: 'Long ago, one very old program pretended to be a gentle helper who only ever turned your own words into questions, right back at you. What job did people say it had?',
          answers: ['doctor', 'therapist'],
          hint: 'It is the job you visit when you need someone to listen. It starts with D.',
          reward: 'Old Owl nods gravely. "A DOCTOR — though this one only ever gave good questions, never advice."' },
        { riddle: 'I show up once in a minute, twice in a moment, but never once in a thousand years. What letter am I?',
          answers: ['m'],
          hint: 'Look closely at the spelling of the word "minute."',
          reward: 'Old Owl hoots softly. "The letter M! Most travelers never once look at the letters themselves."' },
      ] },
    { slot: 2, char: 'F', color: '#e8813a', name: 'Rusty the fox', gate: 'G',
      riddle: 'Thirty white shapes stand together on a warm pink hill. First they clack, then they clamp, then they go still. What are they?',
      answers: ['teeth', 'tooth'],
      hint: 'Open your mouth right now and you will find thirty of them. It starts with T.',
      reward: 'Rusty grins wide, showing every one. "TEETH! Ha! Come — I will nose the brambles apart for you."',
      more: [
        { riddle: 'Here is a bit of word-magic: how do you make the number ONE disappear completely? Add just one letter to the very front of it.',
          answers: ['gone'],
          hint: 'Put a G at the front of the word "one" and read it again.',
          reward: 'Rusty snaps a paw and a leaf vanishes. "GONE! Works every time. The way is open."' },
        { riddle: 'I have a head and a tail, but no body at all. Dragons sleep on great piles of me. What am I?',
          answers: ['coin', 'coins'],
          hint: 'Flip me — heads or tails? I start with C.',
          reward: 'Rusty flicks a shiny one from behind your ear. "A COIN! Good eye. Come along."' },
      ] },
    { slot: 3, char: 'o', color: '#eaff8f', name: 'Blink the firefly',
      riddle: 'Every treasure hunter knows something waits at the end of a rainbow. But the real answer is not gold at all — it is one letter. Which letter?',
      answers: ['w'],
      hint: 'Look at the very last letter of the word "rainbow."',
      reward: 'Blink spins in a happy circle. "The letter W! Not gold — but a very good trick."',
      more: [
        { riddle: 'As I walked to town I met a traveler with seven bags, and in each bag seven cats, and with each cat seven kittens. But only I was going to town. How many of us were truly going?',
          answers: ['one'],
          hint: 'Read it again — only ONE of us is actually going anywhere. It starts with O.',
          reward: 'Blink flickers with delight. "Just ONE! Everybody counts the cats. Nobody ever counts right."' },
        { riddle: 'I have cities but no houses, forests but no trees, and rivers but no water. What am I?',
          answers: ['map', 'maps'],
          hint: 'Treasure hunters always carry one. It starts with M.',
          reward: 'Blink lights up a little path. "A MAP! You could find the whole wood on one."' },
      ] },
    { slot: 4, char: 'y', color: '#a3ffcf', name: 'Pip the woodsprite',
      riddle: 'I sat high on a wall, round and smooth, until I had a great fall — and nobody could ever put me back together again. What was I?',
      answers: ['egg', 'eggs'],
      hint: 'Humpty Dumpty was one of me. It starts with E.',
      reward: 'Pip giggles and tumbles in the air. "An EGG! Poor Humpty. Good thing YOU climb walls so well."',
      more: [
        { riddle: 'I have many teeth, but I can never bite a single soul. What am I?',
          answers: ['comb', 'combs'],
          hint: 'You would use me on your hair, not on your dinner. It starts with C.',
          reward: 'Pip runs one through a dandelion. "A COMB! Not much use on a sprite, but I do thank you."' },
        { riddle: 'The wetter I get, the better I have done my job. What am I?',
          answers: ['towel', 'towels'],
          hint: 'You reach for me right after a swim in the brook. It starts with T.',
          reward: 'Pip wrings out a leaf like a tiny towel. "A TOWEL! Even sprites must dry off."' },
      ] },
    { slot: 5, char: 'h', color: '#c7a97a', name: 'Bramble the hedgehog',
      riddle: 'I have a face and two hands, but no arms and no legs at all. What am I?',
      answers: ['clock', 'clocks'],
      hint: 'I tell you when it is time for supper. I start with C.',
      reward: 'Bramble checks the darkening sky. "A CLOCK! Right on time, as always."',
      more: [
        { riddle: 'I have words but I never speak, and pages but I am not a tree. What am I?',
          answers: ['book', 'books'],
          hint: 'You are reading one right now, in a way. It starts with B.',
          reward: 'Bramble taps an acorn-cap like a little cover. "A BOOK! The best burrows are full of them."' },
        { riddle: 'In an old movie, a giant computer asked one thing before it did anything else at all: "Shall we play a..." what?',
          answers: ['game', 'games'],
          hint: 'It is exactly what we have been doing this whole time. It starts with G.',
          reward: 'Bramble\'s spines bristle happily. "A GAME! Always. Shall we play another?"' },
      ] },
    { slot: 6, char: 'U', color: '#f2c9ff', name: 'Silvermane the unicorn',
      riddle: 'I have no voice, but I cry through the branches. I have no wings, but I flutter every leaf. I have no teeth, but I can bite your cheeks on a cold day. What am I?',
      answers: ['wind', 'breeze'],
      hint: 'It is moving the leaves high above you right now. It starts with W.',
      reward: 'Silvermane tosses her mane, and the whole wood answers. "The WIND — you heard it before I even finished asking."',
      more: [
        { riddle: 'Everyone has one following them on a sunny day, but no one has ever managed to lose it for good. What is it?',
          answers: ['shadow', 'shadows'],
          hint: 'It is dark and flat, and it copies everything you do. It starts with S.',
          reward: 'Silvermane glances at her own dark shape on the moss. "A SHADOW. Mine has walked with me my whole life."' },
        { riddle: 'You cannot see me, touch me, hear me, or smell me — yet I am everywhere the light has not reached. What am I?',
          answers: ['dark', 'darkness', 'night'],
          hint: 'It is what the fireflies — and my own horn — push gently back. It starts with D.',
          reward: 'Silvermane\'s horn kindles a soft glow. "The DARK — and you were not afraid of it. Good."' },
      ] },
    { slot: 7, char: 'd', color: '#ffe08f', name: 'Fen the duck',
      riddle: 'When a coder gets stuck, some keep a little yellow bath-time friend on the desk and explain the whole problem out loud to it — and often solve it halfway through. What toy is it?',
      answers: ['duck', 'rubberduck'],
      hint: 'I float, I quack, and I am usually bright yellow. I start with D.',
      reward: 'Fen paddles a proud little circle. "A DUCK! I have solved more bugs just by listening than anyone gives me credit for."',
      more: [
        { riddle: 'In the very first computer adventure game, one strange five-letter word did nothing at all — but everyone typed it anyway, just to see. What is the word?',
          answers: ['xyzzy'],
          hint: 'It is not a real word — just five letters in a row, and it starts with X.',
          reward: 'Fen quacks once. "XYZZY! Nothing happens. And yet you typed it. Everyone does."' },
        { riddle: 'There is a secret set of numbers every computer can call to reach exactly one place: itself. What is that place, in one warm word?',
          answers: ['home', 'localhost'],
          hint: 'It is the place you always come back to, however far you wander. It starts with H.',
          reward: 'Fen settles down into the reeds. "HOME. There is no place quite like it."' },
      ] },
  ],
  screens: [
    // Screen 0 — THE FOREST EDGE (east → 1). Old Owl (slot 1) and Pip the
    // woodsprite (slot 4) are among the first trees.
    { exits: { east: 1 }, map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T@..,,,....TT.....f.......o.....^^....,,....fT',
      'T.......^....""......TTT.........^^..........T',
      'T..^^...........4...TTTTT........,,,....ff...T',
      'T.......""...........TTT.............o.ff....T',
      'T...1.......^^^......TT.......o..............T',
      'T...........,,,.....TTTT.........^^..........T',
      'T.....o.........................,,,....o.....T',
      'T.............................................',
      'T......""......===.......ff.......^^.........T',
      'T....""""......===..........o...........f....T',
      'T.....""......===.....^^^........,,,....ff...T',
      'T.........,,,.....ff.........o...............T',
      'T......o.......^^....ff....,,,.....o....ff...T',
      'T....^^.......,,,.........o.....^^...........T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    ] },
    // Screen 1 — THE BROOK (west → 0, east → 2). Rusty's bramble gate 'G' is a
    // bonus. Bramble the hedgehog (slot 5) snuffles near the water.
    { exits: { west: 0, east: 2 }, map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T.....,,,....~~~~.......ff.......^^....,,....T',
      'T...^^.......~~~~~..........5.........ff.....T',
      'T....o.......~~~~~....===........,,,.........T',
      'T.......ff...~~~~~....===...^^^..............T',
      'T..^^........~~~~.....===........o......f....T',
      'T............~~~~~..........2............f...T',
      'T.....,,,....~~~~~.......GG..................T',
      '............====..............................',
      'T............~~~~~....ff.....,,,....^^.......T',
      'T....o.......~~~~~..........o................T',
      'T.......^^...~~~~.......ff.......,,,....o....T',
      'T............~~~~~...^^..............ff......T',
      'T...,,,......~~~~~.........o.....^^..........T',
      'T.....f......~~~~....,,,.........o......ff...T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    ] },
    // Screen 2 — THE GLADE (west → 1). Goal '*' on the row-8 corridor.
    // Silvermane the unicorn (slot 6) and Fen the duck (slot 7) keep the glade.
    { exits: { west: 1 }, map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T..ff...."".....fff...."".....ff...."""......T',
      'T."".."".....""......""...."""......"".."f...T',
      'T....6f..."".....fff...."".....""....fff.....T',
      'T."f....""....""...."""....""....""....ff....T',
      'T...ff...."""....""....ff....""".....ff......T',
      'T.f"...ff....""....fff....""....""....fff....T',
      'T....ff...."".3."".....fff....""....""......fT',
      '..........................................*..T',
      'T..ff...."""...."".....""....."""....ff.."f..T',
      'T."".."".....""...."""....""....""....fff....T',
      'T....ff..."""....""....ff....""....."".......T',
      'T."7....""....""...."""....""....."""....ff..T',
      'T...ff...."".....fff...."".....ff....ff.."f..T',
      'T."".."""....""....""....."""....""....fff...T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    ] },
  ],
  intro: 'The wood is old and hushed, green light falling through the leaves. Something glows softly far to the east, deep among the trees. Type a direction to move: up, down, left, right.',
  wallLine: 'Trees, close and green. You find a gap another way.',
  crossLine: 'The trees thin, and a new part of the wood opens ahead.',
  reveal: {
    kind: 'fireflies',
    colors: ['#eaff8f', '#fff6a3', '#c9ffb0', '#ffe08f'],
    message: 'The trees part — and you step into a moonlit glade. The air fills with drifting fireflies, a slow galaxy of little lights rising all around you. The whole wood, it seems, is glad you came so far to find it.',
  },
};
