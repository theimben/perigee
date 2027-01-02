// Circuits are authored as a list of segments, then a small solver nudges the
// straights so the end of the lap meets the start exactly.
// splits: on a bend, a second lane peels off to the inside, so it really is shorter.
// L length (m), y yaw (deg, + = right), p pitch target (deg), b bank target (deg),
// w half width, tun = tunnel.

const D = Math.PI / 180;

// jumps: at = metres into the segment. See buildJumps for the three kinds
export const CIRCUITS = [
  { id: 'canyon', theme: 'rust', name: 'Rust Canyon', place: 'Red desert world, late afternoon', tip: 'Leap the canyon and smash a way through the boulders.', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 5 }, { seg: 5, elev: 9, tun: 1 }],
    jumps: [{ seg: 2, at: 345, type: 'drop' }, { seg: 6, at: 235, type: 'gap' }, { seg: 8, at: 120, type: 'hop' }, { seg: 10, at: 130, type: 'gap' }],
    segs: [
      {L:528.2,w:15},
      {L:461,y:100,b:10,p:2,w:14},
      {L:562.4,p:9.68,b:0},
      {L:213,y:-53,b:-14,p:0},
      {L:270.2,b:0,tun:1,w:12},
      {L:697,y:175,b:12,p:-4,w:14},
      {L:607.5,p:-6,b:0,w:16},
      {L:312,y:-48,b:-15,p:3,w:11.5},
      {L:245,b:0},
      {L:520,y:94,b:15,p:0,w:16},
      {L:408.7,p:-3,b:0},
      {L:516,y:92,b:16,p:0,w:13},
      {L:346.2,b:0,w:15},
    ] },
  { id: 'rift', theme: 'cinder', name: 'Cinder Rift', place: 'Volcanic moon, lava below', tip: 'Watch the sky for lava bombs, and don’t come up short.', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 6 }, { seg: 5, elev: -6, tun: 1 }],
    jumps: [{ seg: 2, at: 230, type: 'gap' }, { seg: 0, at: 280, type: 'hop' }, { seg: 8, at: 110, type: 'gap' }, { seg: 10, at: 110, type: 'gap' }, { seg: 10, at: 380, type: 'gap' }],
    segs: [
      {L:672.8,w:14},
      {L:435,y:-109,b:-10},
      {L:421.5,p:-12.53,b:0},
      {L:338,y:66,b:14,p:0,w:11.5},
      {L:217.3,b:0,w:14},
      {L:664,y:-168,b:-12,p:4},
      {L:381.9,b:0,tun:1,w:12},
      {L:273,y:43,b:14,p:7,w:14},
      {L:341.1,p:-6,b:0},
      {L:657,y:-98,b:-16,p:0,w:16},
      {L:627.1,b:0,p:4},
      {L:464,y:-94,b:-15,p:0,w:13},
      {L:371.8,b:0,w:14},
    ] },
  { id: 'gorge', theme: 'glass', name: 'Glass Gorge', place: 'Frozen moon of a ringed giant', tip: 'Long slides on ice. Brake early, then cut inside.', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 7, tun: 1 }, { seg: 7, elev: 6 }],
    jumps: [{ seg: 2, at: 230, type: 'gap' }, { seg: 4, at: 230, type: 'drop' }, { seg: 8, at: 220, type: 'hop' }, { seg: 10, at: 110, type: 'gap' }, { seg: 10, at: 390, type: 'hop' }],
    segs: [
      {L:481.2,w:15},
      {L:562,y:140,b:12,p:3,w:14},
      {L:423,b:0,p:-5.01},
      {L:321,y:-75,b:-14,p:-6,w:12},
      {L:384.8,b:0,p:0,w:15},
      {L:401,y:100,b:14},
      {L:456.3,b:0,tun:1,w:12},
      {L:602,y:150,b:10,p:-5,w:14},
      {L:390.6,b:0,p:0},
      {L:332,y:-84,b:-15,p:5,w:11.5},
      {L:561.5,b:0,w:16},
      {L:538,y:129,b:16,p:0,w:14},
      {L:277.2,b:0,w:15},
    ] },
  { id: 'dread', lean: 3.8, theme: 'hull', name: 'Dreadnought', place: 'Over and under a battleship two kilometres long', laps: 3, lift: 5, pit: [-250, -104], mag: 1, sparse: 1.7, tilt: 1.5, rocks: 0, arches: false,
    tip: 'No barriers on the red edges. Time the doors, and watch for lasers.',
    jumps: [{ seg: 7, at: 110, type: 'gap' }],
    gates: [{ seg: 6, at: 60, type: 'door', P: 4.6 }, { seg: 6, at: 215, type: 'door', P: 3.8 }, { seg: 9, at: 120, type: 'laser', P: 5.5 }, { seg: 9, at: 235, type: 'laser', P: 4.4, n: 3 }, { seg: 9, at: 350, type: 'laser', P: 6.2 }, { seg: 14, at: 380, type: 'laser', P: 5, n: 3 }, { seg: 16, at: 60, type: 'slide', P: 5.4 }, { seg: 16, at: 215, type: 'slide', P: 4.6 }],
    segs: [
      {L:372.8,w:14,b:0,p:0},
      {L:239,y:50,b:12},
      {L:137.5},
      {L:342,y:-100,b:-12,open:1},
      {L:210,y:50,b:10},
      {L:212.4,p:-9.047,b:0},
      {L:276.4,p:7,tun:1},
      {L:344.9,p:0},
      {L:315.4,p:-180,open:1,w:15},
      {L:465.2,w:14},
      {L:278,y:70,b:10},
      {L:96.5,b:0},
      {L:450,loop:13,b:0},
      {L:451,y:-140,b:-12,open:1},
      {L:470,y:70,b:10},
      {L:447,cork:360},
      {L:337.2,b:0},
      {L:316.6,p:-360,open:1,w:15},
      {L:296.8,w:14},
    ] },
  { id: 'heights', theme: 'city', name: 'Neon Heights', place: 'Rush hour, forty floors up', laps: 3, lift: 4, pit: [-250, -104], rocks: 0, arches: false, draft: 1, traffic: { n: 30, v: 46 },
    tip: 'Tuck in behind to slipstream. Brush past traffic for a boost.',
    jumps: [{ seg: 2, at: 150, type: 'gap' }, { seg: 6, at: 215, type: 'drop' }, { seg: 8, at: 220, type: 'gap' }, { seg: 14, at: 160, type: 'gap' }],
    segs: [
      {L:539.3,w:17,p:0},
      {L:234,y:90,b:14},
      {L:373,b:0},
      {L:237,y:-90,b:-14},
      {L:341.1,b:0,p:6.268},
      {L:234,y:90,b:14,p:0},
      {L:432,b:0},
      {L:236,y:90,b:14},
      {L:674.5,b:0,p:-4},
      {L:226,y:90,b:14,p:0},
      {L:313,b:0,tun:1},
      {L:233,y:-90,b:-14},
      {L:472.7,b:0},
      {L:232,y:90,b:14},
      {L:498,b:0},
      {L:240,y:90,b:14},
      {L:256.3,b:0},
    ] },
  { id: 'maw', theme: 'maw', name: 'Leviathan', place: 'Swallowed by something enormous', laps: 3, lift: 2, pit: [-250, -104], mag: 1, rocks: 0, arches: false,
    tip: 'Drive right up the walls to find the way through each valve.',
    gates: [{ seg: 0, at: 380, type: 'valve', hw: 15, P: 7 }, { seg: 2, at: 60, type: 'valve', hw: 14, P: 6.4 }, { seg: 2, at: 230, type: 'valve', hw: 14, P: 5.6 }, { seg: 6, at: 80, type: 'valve', hw: 14, P: 6 }, { seg: 6, at: 250, type: 'valve', hw: 13, P: 5.2 }, { seg: 8, at: 90, type: 'valve', hw: 14, P: 6.6 }, { seg: 8, at: 240, type: 'valve', hw: 13, P: 5 }, { seg: 10, at: 130, type: 'valve', hw: 14, P: 5.8 }],
    cells: [{ seg: 1, at: 60, n: 5, gap: 60 }, { seg: 4, at: 90, n: 9, gap: 32, r: 2.8 }, { seg: 5, at: 80, n: 5, gap: 66 }, { seg: 9, at: 60, n: 7, gap: 58, fast: 1.3 }],
    nerves: [{ seg: 1, at: 20, n: 9, turn: 0.5, p: 0 }, { seg: 5, at: 30, n: 9, turn: -0.55, p: 1 }, { seg: 9, at: 20, n: 11, turn: 0.6, p: 2 }],
    segs: [
      {L:336.4,w:41,r:16,p:0},
      {L:334,y:130,p:9},
      {L:257.7,p:-29.268},
      {L:310,y:-100,p:2},
      {L:334.9,r:52,w:27},
      {L:345,y:140,r:16,w:41,p:12},
      {L:256.2,p:-12},
      {L:272,y:-90,p:0},
      {L:290.5},
      {L:444,y:170,p:8},
      {L:1412.8,p:-4},
      {L:450,y:110,p:0},
      {L:254.4},
    ] },
  { id: 'tempest', theme: 'sea', name: 'Tempest', place: 'A storm on an ocean with no land', laps: 3, lift: 2, pit: [-250, -104], rocks: 0.45, arches: false, storm: 1, sea: [[5.2, 175, -5, 42], [1.8, 98, 42, 32], [0.6, 46, 70, 25]],
    tip: 'Land on the far side of a wave for a boost. Avoid the glowing rings.',
    cells: [{ seg: 0, at: 330, n: 2, gap: 150, kind: 'spout', r: 3.6, fast: 0.7 }, { seg: 2, at: 160, n: 3, gap: 190, kind: 'spout', r: 3.6, fast: 0.8 }, { seg: 6, at: 140, n: 3, gap: 170, kind: 'spout', r: 3.6, fast: 0.8 }],
    segs: [
      {L:573,w:17,p:0,b:0},
      {L:497,y:140},
      {L:525.5,p:0},
      {L:335,y:-80},
      {L:334.8},
      {L:529,y:150},
      {L:1134.1},
      {L:1493,y:150},
      {L:575},
    ] },
  { id: 'piste', theme: 'snow', name: 'Black Run', place: 'Straight down a frozen mountain', laps: 2, lift: 12, pit: [-215, -100], rocks: 0, balls: 1, bank: 0.55, arches: false, sparse: 2.4, plunge: 1, tilt: 1.1,
    tip: 'Weave between the poles. More gates in a row, more boost.',
    jumps: [{ seg: 3, at: 180, type: 'drop' }, { seg: 9, at: 190, type: 'drop' }], slalom: { from: 1, to: 10, gap: 92 },
    segs: [
      {L:399.8,w:16,p:0,b:0},
      {L:160.7,p:-10},
      {L:455,y:139,p:-12},
      {L:321.2,p:-11},
      {L:553,y:-147,p:-12},
      {L:350.7,p:-13},
      {L:525,y:128,p:-11},
      {L:265.3,p:-13},
      {L:487,y:77,p:-11},
      {L:344.3,p:-12},
      {L:359,y:48,p:-10},
      {L:176.9,p:0},
      {L:369.9,p:62.922,w:13},
      {L:481.4},
      {L:332.9,p:0},
      {L:392,y:115,w:16},
      {L:229.8},
    ] },
  { id: 'bowl', theme: 'bowl', name: 'Thunder Bowl', place: 'A banked oval in front of two hundred thousand fans', laps: 6, lift: 2, pit: [-300, -104], pitSide: -1, rocks: 0, arches: false, sparse: 1.8, draft: 1, pack: 1, wear: 1,
    tip: 'Slipstream, then swing out to pass. Recharge in the green pit lane.',
    segs: [
      {L:310,w:19,p:0,b:0},
      {L:620,y:-180,b:-24},
      {L:620,b:0,p:0},
      {L:620,y:-180,b:-24},
      {L:310,b:0},
    ] },
  { id: 'horizon', theme: 'void', name: 'Event Horizon', place: 'Beside a black hole that is still eating', laps: 3, pit: [-250, -104], mag: 1, sparse: 1.7, rocks: 0, arches: false,
    tip: 'Steer into the middle of a black hole to skip ahead. Mind the aliens.',
    points: [
      {x:0,z:330,y:0,w:15},{x:0,z:204,y:0,w:15},{x:0,z:79,y:0,w:15},{x:0,z:-47,y:0,w:15},{x:0,z:-173,y:0,w:15},{x:0,z:-298,y:0,w:15},
      {x:0,z:-424,y:0,w:15},{x:2,z:-549,y:1,w:15},{x:19,z:-674,y:7,w:15},{x:76,z:-784,y:23,w:15},{x:168,z:-869,y:36,w:15},{x:278,z:-929,y:50,w:15},
      {x:399,z:-963,y:62,w:15},{x:524,z:-970,y:71,w:15},{x:649,z:-959,y:78,w:15},{x:772,z:-933,y:85,w:15},{x:887,z:-882,y:90,w:15},{x:988,z:-808,y:94,w:15},
      {x:1053,z:-703,y:95,w:15},{x:1055,z:-578,y:93,w:15},{x:1005,z:-464,y:88,w:15},{x:896,z:-405,y:79,w:15},{x:776,z:-366,y:69,w:15},{x:663,z:-313,y:60,w:15},
      {x:552,z:-254,y:51,w:15},{x:483,z:-153,y:39,w:15},{x:483,z:-28,y:29,w:15},{x:540,z:82,y:17,w:15},{x:646,z:147,y:7,w:15},{x:766,z:184,y:-2,w:15},
      {x:891,z:189,y:-10,w:15},{x:1015,z:167,y:-16,w:15},{x:1139,z:154,y:-23,w:15},{x:1261,z:184,y:-30,w:15},{x:1371,z:243,y:-36,w:15},{x:1462,z:329,y:-42,w:15},
      {x:1503,z:447,y:-47,w:15},{x:1498,z:572,y:-50,w:15},{x:1457,z:690,y:-52,w:15},{x:1367,z:776,y:-51,w:15},{x:1254,z:831,y:-49,w:15},{x:1132,z:860,y:-46,w:15},
      {x:1007,z:850,y:-43,w:15},{x:887,z:815,y:-39,w:15},{x:771,z:766,y:-34,w:15},{x:671,z:691,y:-30,w:15},{x:584,z:600,y:-26,w:15},{x:471,z:556,y:-19,w:15},
      {x:352,z:593,y:-12,w:15},{x:232,z:629,y:-6,w:15},{x:110,z:660,y:-2,w:15},{x:26,z:579,y:1,w:15},{x:7,z:455,y:0,w:15},
    ],
    bits: [{k:'loop',u:3.96,r:78}, {k:'gap',u:7.85}, {k:'alien',u:10.29,P:6}, {k:'alien',u:13.31,P:5.5}, {k:'hole',u:16.35,x:-9,far:500}, {k:'open',u:16.83,e:20.42}, {k:'alien',u:22.08,P:6.4}, {k:'alien',u:26.02,P:5}, {k:'roll',u:29.77,L:380,d:-1,deg:360}, {k:'hole',u:33.46,x:-9,far:460}, {k:'open',u:34.1,e:38.35}, {k:'alien',u:39.56,P:5.6}, {k:'alien',u:41.73,P:6}, {k:'hole',u:44.94,x:9,far:380}, {k:'boost',u:40.92,x:5}] },
  { id: 'wilds', theme: 'wild', name: 'Overgrowth', place: 'High in a jungle that glows after dark', laps: 3, lift: 9, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.3,
    tip: 'Dive through the plants while their jaws are open. Bounce off the mushrooms.',
    jumps: [{ seg: 6, at: 130, type: 'gap' }, { seg: 10, at: 120, type: 'gap' }],
    gates: [{ seg: 2, at: 90, type: 'snap', n: 3, P: 3.6 }, { seg: 2, at: 290, type: 'snap', n: 3, P: 3.1 }, { seg: 8, at: 70, type: 'snap', n: 2, P: 3.4 }, { seg: 8, at: 200, type: 'snap', n: 3, P: 2.8 }, { seg: 12, at: 70, type: 'snap', n: 3, P: 3 }],
    caps: [{ seg: 0, at: 215, x: -7 }, { seg: 0, at: 240, x: 6 }, { seg: 2, at: 590, x: 0 }, { seg: 2, at: 614, x: 9 }, { seg: 4, at: 380, x: 6 }, { seg: 8, at: 330, x: -6 }, { seg: 8, at: 352, x: 6 }],
    cells: [{ seg: 5, at: 160, n: 5, gap: 110, r: 2.6 }, { seg: 11, at: 120, n: 3, gap: 100, r: 2.6, fast: 1.2 }],
    segs: [
      {L:329,w:15,p:0,b:0},
      {L:400,y:110,b:12,p:3},
      {L:851,b:0,p:0},
      {L:310,y:-80,b:-13,p:-3},
      {L:399,b:0,p:-3,tun:1,w:13},
      {L:830,y:270,b:14,p:9.5,w:15},
      {L:296,b:0,p:6},
      {L:350,y:-90,b:-12,p:0},
      {L:437,b:0,p:-3},
      {L:460,cork:-360,p:-12},
      {L:386,p:-8},
      {L:560,y:150,b:13,p:0,w:16},
      {L:329,b:0,w:15},
    ] },
  { id: 'breakup', theme: 'comet', name: 'Breakup', place: 'On a comet falling past its sun', laps: 3, lift: 2, pit: [-250, -104], mag: 1, rocks: 0.35, arches: false, tilt: 1.2, sparse: 1.3,
    tip: 'The road falls apart as you race. Remember what has gone.',
    jumps: [{ seg: 2, at: 330, type: 'bridge', from: 0.98 }, { seg: 6, at: 250, type: 'bridge', from: 1.48 }, { seg: 8, at: 90, type: 'gap' }, { seg: 10, at: 330, type: 'bridge', from: 1.85 }],
    crumbs: [
      { seg: 0, at: 150, L: 44, c: [3, 6], T: 1.03 }, { seg: 0, at: 330, L: 44, c: [0, 3], T: 2.06 },
      { seg: 2, at: 20, L: 44, c: [0, 3], T: 1.12 }, { seg: 2, at: 180, L: 44, c: [3, 6], T: 2.15 },
      { seg: 4, at: 30, L: 40, c: [2, 4], T: 0.42 }, { seg: 4, at: 200, L: 48, c: [3, 6], T: 1.36 },
      { seg: 5, at: 180, L: 40, c: [0, 2], T: 1.45 }, { seg: 5, at: 400, L: 40, c: [0, 2], T: 2.47 },
      { seg: 6, at: 80, L: 44, c: [0, 3], T: 0.55 }, { seg: 6, at: 500, L: 44, c: [3, 6], T: 2.6 },
      { seg: 9, at: 200, L: 40, c: [4, 6], T: 1.74 },
      { seg: 10, at: 130, L: 44, c: [2, 4], T: 0.8 }, { seg: 10, at: 580, L: 44, c: [0, 3], T: 1.88 },
    ],
    vents: [{ seg: 2, at: 550, x: -7, P: 4.2, from: 0.5 }, { seg: 2, at: 550, x: 7, P: 4.2, from: 0.5 }, { seg: 4, at: 120, x: 7, P: 3.6 }, { seg: 6, at: 170, x: 7, P: 3.4, from: 1 }, { seg: 10, at: 230, x: -8, P: 3.8 }, { seg: 12, at: 60, x: 7, P: 3.8, from: 1 }],
    segs: [
      {L:440,w:17,p:0,b:0},
      {L:430,y:-90,b:-13,p:3},
      {L:620,b:0,p:4},
      {L:300,y:45,b:13,p:0},
      {L:330,b:0,p:-4},
      {L:640,y:-165,b:-15,p:-2},
      {L:640,b:0,p:0},
      {L:330,y:70,b:14,p:3},
      {L:330,b:0,p:3},
      {L:470,y:-125,b:-15,p:-5},
      {L:680,b:0,p:-3},
      {L:380,y:-95,b:-14,p:0},
      {L:370,b:0},
    ] },
  { id: 'trench', theme: 'deep', name: 'The Trench', place: 'Nine kilometres down, under an alien sea', laps: 3, lift: 2, pit: [-250, -104], deep: 1, splits: [{ seg: 1, elev: -6, tun: 1 }, { seg: 5, elev: 8 }], rocks: 0.45,
    tip: 'Find the bright currents and let them carry you. Mind the lights in the dark.',
    jumps: [{ seg: 8, at: 120, type: 'drop' }],
    flows: [{ seg: 0, at: 200, L: 260, x: 4, a: 5, v: 26 }, { seg: 2, at: 60, L: 300, x: -4, a: 5, v: 30 }, { seg: 2, at: 190, L: 200, x: 9, a: 1, hw: 3.6, v: -28 }, { seg: 4, at: 20, L: 300, x: 0, a: 6, v: 28 }, { seg: 6, at: 70, L: 340, x: 0, a: 7, v: 30 }, { seg: 9, at: 60, L: 300, x: 0, a: 7, v: 26 }, { seg: 10, at: 40, L: 330, x: 5, a: 4, v: 30 }, { seg: 10, at: 120, L: 200, x: -8, a: 1, hw: 4, v: -28 }],
    vents: [{ seg: 2, at: 400, x: 5, P: 4 }, { seg: 6, at: 230, x: -8, P: 3.6 }, { seg: 6, at: 262, x: 8, P: 3.6 }, { seg: 10, at: 400, x: -6, P: 4.2 }],
    cells: [{ seg: 3, at: 60, n: 4, gap: 70, r: 2.6 }, { seg: 7, at: 50, n: 4, gap: 60, r: 2.6 }, { seg: 11, at: 100, n: 5, gap: 70, r: 2.6, fast: 1.2 }],
    aliens: [{ seg: 0, at: 330, P: 6 }, { seg: 6, at: 380, P: 5.4 }, { seg: 10, at: 250, P: 6.2 }],
    segs: [
      {L:500.9,w:15,p:0,b:0},
      {L:491,y:118,b:8,p:-4,w:14},
      {L:496.9,b:0,p:-8.03},
      {L:310,y:-57,b:-10,p:0,w:13},
      {L:337.7,b:0,tun:1,w:12.5},
      {L:656,y:168,b:8,p:4,w:14},
      {L:461.7,b:0,p:6,w:15},
      {L:328,y:-48,b:-10,p:3,w:13},
      {L:339.1,b:0,p:0},
      {L:458,y:102,b:9,p:-5,w:15},
      {L:473.3,b:0,p:3},
      {L:542,y:77,b:9,p:0},
      {L:330.9,b:0},
    ] },
  { id: 'stormhead', theme: 'cloud', name: 'Stormhead', place: 'On the roof of a thunderstorm, at sunset', laps: 3, lift: 10, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.4, storm: 1, gusts: { P: 9, a: 27 },
    tip: 'Lean into the wind, and line up the rings before you glide.',
    jumps: [{ seg: 2, at: 170, type: 'glide', len: 180 }, { seg: 6, at: 190, type: 'glide', len: 230 }, { seg: 10, at: 150, type: 'glide', len: 170 }],
    vents: [{ seg: 4, at: 150, x: -7, P: 4 }, { seg: 8, at: 120, x: 7, P: 3.8 }, { seg: 8, at: 270, x: -6, P: 3.8 }, { seg: 12, at: 70, x: 6, P: 4 }],
    segs: [
      {L:441.3,w:16,p:0,b:0},
      {L:373,y:115,b:13,p:4,open:1},
      {L:637.3,b:0,p:3},
      {L:325,y:-81,b:-12,p:0,open:1},
      {L:328.6,b:0,p:6},
      {L:679,y:217,b:15,p:5},
      {L:695.5,b:0,p:-3},
      {L:348,y:-108,b:-13,p:-5,open:1},
      {L:444.1,b:0,p:0,open:1},
      {L:509,y:134,b:14,p:-5},
      {L:564.7,b:0,p:-8.186},
      {L:339,y:83,b:12,p:0},
      {L:341.3,b:0},
    ] },
  { id: 'foundry', theme: 'forge', name: 'The Foundry', place: 'A factory that builds itself', laps: 4, lift: 8, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.3,
    tip: 'Ride the green belts, dodge the red ones, and time the hammers.',
    jumps: [{ seg: 6, at: 500, type: 'gap' }],
    flows: [{ seg: 0, at: 130, L: 210, x: -8, v: 28, kind: 'belt' }, { seg: 0, at: 130, L: 210, x: 8, v: -26, kind: 'belt' }, { seg: 4, at: 10, L: 280, x: 0, v: 30, kind: 'belt' }, { seg: 6, at: 30, L: 200, x: -8, v: 30, kind: 'belt' }, { seg: 6, at: 30, L: 200, x: 5, v: -28, kind: 'belt' }, { seg: 6, at: 690, L: 200, x: 8, v: 30, kind: 'belt' }, { seg: 6, at: 690, L: 200, x: -5, v: -28, kind: 'belt' }, { seg: 10, at: 20, L: 170, x: -7, v: 30, kind: 'belt' }],
    gates: [{ seg: 2, at: 60, type: 'press', P: 3.4 }, { seg: 2, at: 220, type: 'press', P: 3 }, { seg: 6, at: 270, type: 'pour', n: 3, P: 3.2 }, { seg: 6, at: 350, type: 'pour', n: 3, P: 2.7 }, { seg: 8, at: 90, type: 'press', P: 3 }, { seg: 8, at: 230, type: 'press', P: 2.6 }, { seg: 10, at: 230, type: 'pour', n: 4, P: 2.8 }, { seg: 10, at: 350, type: 'laser', P: 4.6 }, { seg: 12, at: 60, type: 'press', n: 2, P: 3 }],
    segs: [
      {L:420,w:16,p:0,b:0},
      {L:250,y:90,b:14},
      {L:330,b:0},
      {L:250,y:90,b:14,p:5},
      {L:330,b:0,p:8},
      {L:250,y:90,b:14,p:0},
      {L:940,b:0},
      {L:250,y:-90,b:-14,p:-2},
      {L:380,b:0,tun:1,p:-4},
      {L:250,y:-90,b:-14,p:-3},
      {L:440,b:0,p:0},
      {L:250,y:-90,b:-14},
      {L:330,b:0},
    ] },
  { id: 'toybox', theme: 'toy', name: 'Toybox', place: 'The bedroom floor of a young giant', laps: 3, lift: 3, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.2,
    tip: 'Smash the brick walls. Each brick in a row pays more. Beat the train across.',
    walls: [{ seg: 0, at: 190, n: 2, gap: 46 }, { seg: 2, at: 90, n: 3, gap: 46 }, { seg: 8, at: 60, n: 3, gap: 44 }, { seg: 10, at: 60, n: 2, gap: 46 }, { seg: 12, at: 70, n: 3, gap: 46 }],
    gates: [{ seg: 4, at: 110, type: 'cross', P: 7 }, { seg: 8, at: 280, type: 'cross', P: 7.6 }, { seg: 12, at: 270, type: 'cross', P: 6.8 }],
    cells: [{ seg: 7, at: 40, n: 4, gap: 70, r: 2.5 }, { seg: 13, at: 50, n: 5, gap: 74, r: 2.5 }],
    jumps: [{ seg: 8, at: 400, type: 'gap' }, { seg: 2, at: 250, type: 'gap' }],
    segs: [
      {L:311.9,w:16,p:0,b:0},
      {L:302,y:122,b:12},
      {L:308.4,b:0},
      {L:220,y:-65,b:-11,p:5.729},
      {L:223.3,b:0,p:0},
      {L:404,loop:12},
      {L:248.3},
      {L:453,y:194,b:13},
      {L:402.8,b:0,p:-2},
      {L:316,y:-76,b:-10},
      {L:234.2,b:0,p:0},
      {L:243,y:69,b:12},
      {L:329.7,b:0},
      {L:564,y:116,b:14},
      {L:332.9,b:0},
    ] },
  { id: 'silverball', theme: 'pin', name: 'Silverball', place: 'Under the glass of a pinball table', laps: 4, lift: 2, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.3, jackpot: 9,
    tip: 'Bounce off the bumpers. Light nine in one lap for the jackpot.',
    bumps: [{ seg: 0, at: 250, x: -8 }, { seg: 0, at: 250, x: 8 }, { seg: 0, at: 274, x: 0 }, { seg: 0, at: 640, x: -5 }, { seg: 0, at: 662, x: 7 }, { seg: 2, at: 90, x: 0 }, { seg: 2, at: 112, x: -9 }, { seg: 2, at: 112, x: 9 }, { seg: 4, at: 80, x: -6 }, { seg: 4, at: 104, x: 6 }, { seg: 4, at: 128, x: -3 }, { seg: 6, at: 80, x: -9 }, { seg: 6, at: 80, x: 3 }, { seg: 6, at: 104, x: -3 }, { seg: 6, at: 104, x: 9 }, { seg: 8, at: 90, x: 0 }, { seg: 8, at: 110, x: 8 }, { seg: 10, at: 60, x: -7 }, { seg: 10, at: 82, x: 5 }],
    vents: [{ seg: 0, at: 480, x: -7, P: 3 }, { seg: 0, at: 480, x: 7, P: 3 }, { seg: 6, at: 200, x: 0, P: 3 }, { seg: 8, at: 180, x: -7, P: 3 }],
    cells: [{ seg: 1, at: 70, n: 3, gap: 100, r: 3 }, { seg: 5, at: 60, n: 3, gap: 90, r: 3 }, { seg: 9, at: 70, n: 3, gap: 110, r: 3 }],
    segs: [
      {L:793.1,w:17,p:0,b:0},
      {L:406,y:180,b:15},
      {L:332.2,b:0,p:3.652},
      {L:238,y:-78,b:-12,p:0},
      {L:240.5,b:0},
      {L:365,y:162,b:14},
      {L:306.6,b:0,p:-4},
      {L:214,y:-95,b:-11,p:0},
      {L:245.6,b:0},
      {L:444,y:191,b:15},
      {L:394.1,b:0},
    ] },
  { id: 'clockwork', theme: 'clock', name: 'Clockwork', place: 'Inside a clock that has never stopped', laps: 4, lift: 2, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.3, echo: 1,
    tip: 'Slip in right behind a pendulum. From lap two, chase the echo of your last lap.',
    gates: [{ seg: 2, at: 90, type: 'swing', P: 4.8 }, { seg: 2, at: 190, type: 'swing', P: 4.2 }, { seg: 2, at: 290, type: 'swing', P: 4.8 }, { seg: 4, at: 140, type: 'press', P: 3.4 }, { seg: 6, at: 80, type: 'swing', P: 4 }, { seg: 6, at: 180, type: 'swing', P: 4.6 }, { seg: 10, at: 70, type: 'press', P: 3 }, { seg: 10, at: 170, type: 'swing', n: 2, P: 5.6 }, { seg: 12, at: 60, type: 'swing', P: 4.4 }],
    jumps: [{ seg: 2, at: 400, type: 'gap' }, { seg: 10, at: 290, type: 'gap' }],
    segs: [
      {L:298.5,w:15,p:0,b:0},
      {L:315,y:112,b:12},
      {L:505.2,b:0,p:0.663},
      {L:230,y:-85,b:-12},
      {L:298.9,b:0},
      {L:648,y:228,b:14,p:9},
      {L:280.6,b:0,p:4},
      {L:406,cork:360,p:-8},
      {L:230.4,p:-9},
      {L:245,y:-88,b:-12,p:-5},
      {L:396.1,b:0,p:0},
      {L:474,y:193,b:14},
      {L:359.5,b:0},
    ] },
  { id: 'extinction', theme: 'dino', name: 'Extinction', place: 'A lost valley, on its last day', laps: 3, lift: 2, pit: [-250, -104], rocks: 0.5, arches: false, sparse: 1.2,
    tip: 'Shadows show where the feet will land. When a head rears back, be somewhere else.',
    gates: [{ seg: 0, at: 230, type: 'rex', P: 3.5 }, { seg: 2, at: 90, type: 'cross', P: 6.2, hw: 12, beast: 1 }, { seg: 2, at: 250, type: 'rex', P: 3.2 }, { seg: 6, at: 130, type: 'rex', P: 3.3 }, { seg: 6, at: 270, type: 'cross', P: 5.8, hw: 12, beast: 1 }, { seg: 6, at: 410, type: 'rex', P: 3 }, { seg: 10, at: 130, type: 'rex', P: 3.1 }, { seg: 10, at: 270, type: 'cross', P: 5.6, hw: 12, beast: 1 }],
    cells: [{ seg: 5, at: 80, n: 4, gap: 100, r: 2.2, fast: 1.4 }, { seg: 9, at: 70, n: 4, gap: 90, r: 2.2, fast: 1.5 }],
    jumps: [{ seg: 6, at: 560, type: 'gap' }, { seg: 10, at: 420, type: 'gap' }],
    segs: [
      {L:351.2,w:16,p:0,b:0},
      {L:284,y:106,b:11},
      {L:409.2,b:0,p:2.306},
      {L:238,y:-65,b:-11},
      {L:267.3,b:0,p:3},
      {L:506,y:193,b:12,p:0},
      {L:740.8,b:0,p:-3},
      {L:304,y:-111,b:-11},
      {L:310.6,b:0,p:0},
      {L:448,y:165,b:13},
      {L:541.7,b:0},
      {L:278,y:72,b:12},
      {L:209.2,b:0},
    ] },
  { id: 'dunes', theme: 'dune', name: 'Wormsign', place: 'A sea of sand with something under it', laps: 3, lift: 2, pit: [-250, -104], rocks: 0, arches: false, sea: [[6, 190, -8, 5], [2.2, 104, 44, 7], [0.7, 47, 80, 4]],
    tip: 'Fly off the dunes and land on the far side. When a worm leaps, go under it.',
    gates: [{ seg: 0, at: 300, type: 'worm', P: 6 }, { seg: 0, at: 520, type: 'worm', P: 5.4 }, { seg: 2, at: 220, type: 'worm', P: 5.8 }, { seg: 6, at: 130, type: 'worm', P: 5.6 }, { seg: 6, at: 330, type: 'worm', P: 6.2 }, { seg: 8, at: 150, type: 'worm', P: 5.4 }, { seg: 10, at: 170, type: 'worm', P: 5.6 }],
    cells: [{ seg: 1, at: 130, n: 2, gap: 170, kind: 'spout', r: 3.4, fast: 0.7 }, { seg: 5, at: 150, n: 3, gap: 160, kind: 'spout', r: 3.4, fast: 0.8 }, { seg: 11, at: 140, n: 2, gap: 170, kind: 'spout', r: 3.4, fast: 0.8 }],
    segs: [
      {L:646.4,w:18,p:0,b:0},
      {L:470,y:132},
      {L:433.7,p:0},
      {L:379,y:-74},
      {L:301.7},
      {L:662,y:186},
      {L:485.1},
      {L:341,y:-75},
      {L:308.2},
      {L:374,y:105},
      {L:329.4},
      {L:543,y:86},
      {L:287.4},
    ] },
  { id: 'loud', theme: 'loud', name: 'Loud', place: 'Inside the song that is playing', laps: 3, lift: 4, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.5,
    tip: 'Play the notes without missing one. Catch a bar on its way up and it throws you.',
    notes: [{ seg: 0, at: 130, n: 14, gap: 13, a: 6, turn: 0.45 }, { seg: 2, at: 30, n: 13, gap: 13, a: 7, turn: 0.55 }, { seg: 3, at: 20, n: 22, gap: 14, a: 8, turn: 0.4 }, { seg: 6, at: 20, n: 11, gap: 14, a: 5, turn: 0.6 }, { seg: 8, at: 20, n: 13, gap: 13, a: 8, turn: 0.5 }, { seg: 10, at: 20, n: 11, gap: 14, a: 6, turn: 0.6 }, { seg: 12, at: 20, n: 14, gap: 13, a: 8, turn: 0.5 }, { seg: 14, at: 20, n: 13, gap: 13, a: 7, turn: 0.55 }],
    gates: [{ seg: 2, at: 260, type: 'bar', n: 6, P: 1.875, step: 0.25 }, { seg: 4, at: 130, type: 'bar', n: 6, P: 1.875, step: 0.5 }, { seg: 8, at: 240, type: 'bar', n: 6, P: 1.875, step: 0.34 }, { seg: 12, at: 260, type: 'bar', n: 6, P: 1.875, step: 0.25 }, { seg: 14, at: 240, type: 'bar', n: 6, P: 1.875, step: 0.5 }],
    segs: [
      {L:403.4,w:15,p:0,b:0},
      {L:236,y:35,b:14},
      {L:367,b:0},
      {L:349,y:155,b:14},
      {L:264.3,b:0,p:5.706},
      {L:409,loop:13,p:5},
      {L:202.3,p:0},
      {L:228,y:-44,b:-14},
      {L:323.8,b:0},
      {L:384,cork:-360},
      {L:191.8},
      {L:230,y:102,b:14,p:-3},
      {L:346.4,b:0,p:-4},
      {L:236,y:74,b:14,p:0},
      {L:319.5,b:0},
      {L:248,y:38,b:14},
      {L:479.4,b:0},
    ] },
  { id: 'corona', theme: 'sun', name: 'Corona', place: 'Skimming the face of a star', laps: 3, lift: 2, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.3,
    tip: 'The white-hot lanes are fast and pay well, but they burn your shield. Get out in time.',
    flows: [{ seg: 0, at: 170, L: 300, x: 6, v: 26, hw: 4.6, kind: 'flare' }, { seg: 2, at: 30, L: 260, x: -6, v: 26, hw: 4.6, kind: 'flare' }, { seg: 5, at: 60, L: 280, x: 5, v: 26, hw: 4.6, kind: 'flare' }, { seg: 7, at: 60, L: 330, x: -7, v: 26, hw: 4.6, kind: 'flare' }, { seg: 8, at: 30, L: 380, x: 0, a: 6, v: 28, hw: 4.6, kind: 'flare' }, { seg: 11, at: 80, L: 340, x: 7, v: 26, hw: 4.6, kind: 'flare' }],
    gates: [{ seg: 4, at: 130, type: 'pour', n: 3, P: 3.2 }, { seg: 4, at: 210, type: 'pour', n: 3, P: 2.8 }, { seg: 6, at: 130, type: 'pour', n: 3, P: 3 }, { seg: 10, at: 120, type: 'pour', n: 4, P: 3 }, { seg: 10, at: 210, type: 'pour', n: 3, P: 2.7 }],
    jumps: [{ seg: 8, at: 500, type: 'gap' }],
    segs: [
      {L:550.3,w:16,p:0,b:0},
      {L:428,y:171,b:14,p:3,open:1},
      {L:377.8,b:0,p:-2.151},
      {L:303,y:-63,b:-13,p:0,open:1},
      {L:273.4,b:0,p:-4},
      {L:402,cork:360,p:0},
      {L:258.3,p:2},
      {L:460,y:188,b:15,p:4},
      {L:609.4,b:0,p:-2},
      {L:247,y:-79,b:-12,p:-4,open:1},
      {L:316.3,b:0,p:0},
      {L:528,y:143,b:15},
      {L:421.3,b:0},
    ] },
  { id: 'haunt', theme: 'haunt', name: 'Ghost Fleet', place: 'Where lost ships go, in fog that never lifts', laps: 3, lift: 2, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.2,
    tip: 'Chase down the wisps. Hit a ghost while boosting and it scatters. Go slow and it chills you.',
    wisps: [{ seg: 0, at: 240 }, { seg: 2, at: 200 }, { seg: 4, at: 200 }, { seg: 6, at: 260 }, { seg: 8, at: 300 }, { seg: 10, at: 260 }, { seg: 10, at: 700 }, { seg: 12, at: 40 }],
    cells: [{ seg: 2, at: 60, n: 4, gap: 70, kind: 'shade', r: 2.6 }, { seg: 5, at: 100, n: 4, gap: 80, kind: 'shade', r: 2.6 }, { seg: 8, at: 60, n: 4, gap: 74, kind: 'shade', r: 2.6, fast: 1.2 }, { seg: 10, at: 90, n: 5, gap: 84, kind: 'shade', r: 2.6, fast: 1.2 }],
    gates: [{ seg: 6, at: 110, type: 'swing', P: 5.4, hw: 3 }, { seg: 10, at: 610, type: 'swing', P: 5, hw: 3 }, { seg: 10, at: 720, type: 'swing', P: 5.6, hw: 3 }],
    jumps: [{ seg: 6, at: 260, type: 'gap' }, { seg: 10, at: 840, type: 'gap' }],
    segs: [
      {L:316.2,w:15,p:0,b:0},
      {L:224,y:94,b:11},
      {L:351,b:0,p:-0.604},
      {L:282,y:-93,b:-12},
      {L:262.7,b:0,p:0},
      {L:450,y:192,b:13,p:3},
      {L:384,b:0,p:-3},
      {L:213,y:-75,b:-11,p:0},
      {L:384.4,b:0},
      {L:373,y:137,b:13},
      {L:957.1,b:0},
      {L:368,y:105,b:13},
      {L:226.2,b:0},
    ] },
  { id: 'sketch', theme: 'paper', name: 'Sketchbook', place: 'The back page of a maths book', laps: 3, lift: 2, pit: [-250, -104], mag: 1, rocks: 0, arches: false, sparse: 1.3,
    tip: 'Clear a whole row of doodles for a bonus. The rubber takes bits of the road away.',
    bugs: [{ seg: 0, at: 200, n: 5, rows: 2, P: 7 }, { seg: 2, at: 70, n: 5, rows: 3, P: 6.4 }, { seg: 6, at: 60, n: 5, rows: 2, P: 6 }, { seg: 8, at: 70, n: 5, rows: 3, P: 7 }, { seg: 8, at: 430, n: 6, rows: 3, P: 8 }, { seg: 10, at: 60, n: 5, rows: 3, P: 6 }],
    crumbs: [{ seg: 0, at: 270, L: 40, c: [0, 3], T: 1.05 }, { seg: 2, at: 190, L: 40, c: [3, 6], T: 1.2 }, { seg: 8, at: 210, L: 44, c: [0, 3], T: 0.7 }, { seg: 8, at: 330, L: 44, c: [3, 6], T: 1.6 }, { seg: 8, at: 560, L: 44, c: [2, 4], T: 1.62 }, { seg: 10, at: 170, L: 40, c: [0, 3], T: 1.9 }],
    jumps: [{ seg: 4, at: 120, type: 'gap' }, { seg: 8, at: 720, type: 'bridge', from: 1.6 }],
    segs: [
      {L:319.3,w:16,p:0,b:0},
      {L:331,y:147,b:13},
      {L:347.8,b:0,p:5.084},
      {L:288,y:-110,b:-12,p:0},
      {L:245.2,b:0},
      {L:421,loop:13},
      {L:208.2},
      {L:531,y:221,b:14},
      {L:863,b:0,p:-2},
      {L:247,y:-95,b:-12},
      {L:258.1,b:0,p:0},
      {L:598,y:197,b:14},
      {L:239.3,b:0},
    ] },
  { id: 'dipper', theme: 'fair', name: 'Big Dipper', place: 'The last night of the fair', laps: 3, lift: 16, pit: [-250, -104], mag: 1, plunge: 1, rocks: 0, arches: false, sparse: 1.4,
    tip: 'Pop the balloons without missing one. Flick twice in one jump for a double roll.',
    notes: [{ seg: 0, at: 150, n: 13, gap: 13, a: 6, turn: 0.5, k: 'balloon' }, { seg: 3, at: 10, n: 9, gap: 14, a: 5, turn: 0.6, k: 'balloon' }, { seg: 9, at: 20, n: 11, gap: 14, a: 6, turn: 0.55, k: 'balloon' }, { seg: 10, at: 60, n: 22, gap: 14, a: 7, turn: 0.4, k: 'balloon' }, { seg: 13, at: 92, n: 7, gap: 22, a: 4, turn: 0.7, y: [13, 17, 19, 19, 17, 13, 8], k: 'balloon' }, { seg: 15, at: 20, n: 11, gap: 14, a: 6, turn: 0.55, k: 'balloon' }, { seg: 17, at: 50, n: 20, gap: 14, a: 7, turn: 0.45, k: 'balloon' }],
    gates: [{ seg: 11, at: 120, type: 'swing', P: 5.2, hw: 3.6 }, { seg: 15, at: 250, type: 'swing', P: 4.8, hw: 3.6 }],
    jumps: [{ seg: 13, at: 70, type: 'glide', len: 130 }, { seg: 11, at: 210, type: 'gap' }],
    segs: [
      {L:454.1,w:14,p:0,b:0},
      {L:234,y:86,b:16},
      {L:108.8,b:0,p:24},
      {L:154.7},
      {L:107.8,p:0},
      {L:127.4,p:-27},
      {L:134.6},
      {L:152.4,p:0},
      {L:469,loop:14},
      {L:215.9},
      {L:431,y:180,b:20,p:6},
      {L:311.2,b:0,p:0},
      {L:388,cork:360},
      {L:240.1},
      {L:254,y:-86,b:-18},
      {L:353.9,b:0},
      {L:220.8,p:-3.819},
      {L:403,y:180,b:20,p:0},
      {L:400.1,b:0},
    ] },
  // ---- ten real places on Earth: see lands.js
  { id: 'gp', theme: 'gp', name: 'Grand Prix', place: 'A race circuit in England, a few hundred years from now', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, draft: 1, sparse: 1.2, traffic: { n: 10, v: 76, one: 1 },
    tip: 'Clip the markers from kerb to kerb. Tuck in behind the racers you lap.',
    notes: [{ seg: 1, at: 12, n: 14, gap: 15.5, x: 1.5, a: 9.5, turn: 0.4833, p: -1.571, k: 'apex' }, { seg: 3, at: 12, n: 12, gap: 15.2, x: -1.5, a: -9.5, turn: 0.5712, p: -1.571, k: 'apex' }, { seg: 5, at: 12, n: 12, gap: 15.2, x: 1.5, a: 9.5, turn: 0.5712, p: -1.571, k: 'apex' }, { seg: 7, at: 12, n: 41, gap: 16.3, x: 1.5, a: 9.5, turn: 0.1571, p: -1.571, k: 'apex' }, { seg: 9, at: 12, n: 16, gap: 15.4, x: -1.5, a: -9.5, turn: 0.4189, p: -1.571, k: 'apex' }, { seg: 11, at: 12, n: 16, gap: 15.3, x: 1.5, a: 9.5, turn: 0.4189, p: -1.571, k: 'apex' }, { seg: 13, at: 12, n: 16, gap: 15.9, x: 1.5, a: 9.5, turn: 0.4189, p: -1.571, k: 'apex' }],
    jumps: [{ seg: 2, at: 170, type: 'drop' }],
    segs: [
      {L:451.9,b:0,p:0,w:16},
      {L:241,y:87,b:4,p:0},
      {L:349.6,b:0,p:2.6},
      {L:206,y:-59,b:-4,p:0},
      {L:148.7,b:0},
      {L:207,y:60,b:4,p:0},
      {L:277.7,b:0},
      {L:694,y:160,b:4.8,p:0},
      {L:451.2,b:0,p:-2},
      {L:271,y:-85,b:-4,p:0},
      {L:275.8,b:0},
      {L:269,y:89,b:4.8,p:0},
      {L:551.4,b:0,p:0},
      {L:279,y:108,b:4.8,p:0},
      {L:311.9,b:0},
    ] },
  { id: 'alps', theme: 'alps', name: 'Alpine Pass', place: 'Over the Swiss Alps, in the same far future', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0.45, arches: false, sparse: 1.2,
    tip: 'Smash the supply pods. Mind the cows, and the rocks coming down.',
    walls: [{ seg: 0, at: 200, n: 2, gap: 44, k: 'bale', hole: 5 }, { seg: 4, at: 90, n: 3, gap: 44, k: 'bale', hole: -5 }, { seg: 8, at: 70, n: 2, gap: 44, k: 'bale', hole: 0 }, { seg: 12, at: 60, n: 3, gap: 44, k: 'bale', hole: 5 }],
    cells: [{ seg: 2, at: 120, n: 3, gap: 50, r: 2 }, { seg: 6, at: 90, n: 4, gap: 60, r: 2 }, { seg: 10, at: 80, n: 3, gap: 60, r: 2 }],
    jumps: [{ seg: 8, at: 250, type: 'gap' }, { seg: 12, at: 290, type: 'drop' }, { seg: 4, at: 262, type: 'hop' }],
    segs: [
      {L:336,b:0,p:0,w:14},
      {L:252,y:60,b:4.8,p:2},
      {L:307.6,b:0,p:8.748},
      {L:403,y:-120,b:-5,p:5},
      {L:305,b:0,p:6},
      {L:447,y:165,b:5,p:4},
      {L:397,b:0,p:3},
      {L:440,y:103,b:4.8,p:0},
      {L:437.4,b:0,p:-7},
      {L:283,y:-66,b:-4.8,p:-6},
      {L:340.6,b:0,p:-6},
      {L:463,y:118,b:5,p:-5},
      {L:465.2,b:0,p:-4},
      {L:291,y:100,b:4.8,p:0},
      {L:221,b:0},
    ] },
  { id: 'mesa', theme: 'mesa', name: 'Red Mesa', place: 'Arizona, with towns cut into the cliffs', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, draft: 1, sparse: 1.1, traffic: { n: 24, v: 50 },
    tip: 'Skim past the fliers for a boost. Dust devils throw you up in the air.',
    cells: [{ seg: 2, at: 120, n: 2, gap: 130, kind: 'spout', r: 3.4, fast: 0.7 }, { seg: 6, at: 160, n: 2, gap: 170, kind: 'spout', r: 3.4, fast: 0.7 }, { seg: 9, at: 160, n: 3, gap: 130, kind: 'spout', r: 3.4, fast: 0.8 }, { seg: 12, at: 60, n: 1, gap: 100, kind: 'spout', r: 3.4, fast: 0.8 }],
    jumps: [{ seg: 2, at: 400, type: 'gap' }, { seg: 6, at: 520, type: 'gap' }, { seg: 10, at: 120, type: 'hop' }],
    segs: [
      {L:687.5,b:0,p:0,w:17},
      {L:489,y:128,b:4.8},
      {L:552.3,b:0,p:-1.275},
      {L:338,y:-51,b:-4.8,p:0},
      {L:388,b:0,p:3},
      {L:688,y:173,b:4.8,p:0},
      {L:737.3,b:0,p:-2},
      {L:309,y:-80,b:-4.8,p:0},
      {L:301,b:0},
      {L:572,y:128,b:4.8},
      {L:315.9,b:0},
      {L:323,y:62,b:4.8},
      {L:439.5,b:0},
    ] },
  { id: 'redwood', theme: 'redwood', name: 'Redwood', place: 'Homes in the tallest trees in the world', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, draft: 1, sparse: 1.3,
    tip: 'Slip in right behind a swinging log. The road is narrow, so tuck in and slingshot.',
    gates: [{ seg: 0, at: 170, type: 'swing', P: 5 }, { seg: 4, at: 90, type: 'swing', P: 4.6 }, { seg: 6, at: 80, type: 'swing', P: 4.8 }, { seg: 6, at: 170, type: 'swing', P: 4.4 }, { seg: 10, at: 80, type: 'swing', P: 4.6 }, { seg: 12, at: 110, type: 'swing', P: 4.2 }, { seg: 14, at: 90, type: 'swing', P: 4.6 }, { seg: 14, at: 190, type: 'swing', P: 4.2 }],
    jumps: [{ seg: 10, at: 200, type: 'gap' }, { seg: 8, at: 60, type: 'hop' }],
    segs: [
      {L:267,b:0,p:0,w:13.5},
      {L:217,y:92,b:4.8,p:1},
      {L:204.6,b:0,p:-1.865},
      {L:267,y:-110,b:-4.8,p:2},
      {L:181.7,b:0},
      {L:434,y:171,b:4.8,p:3},
      {L:229.8,b:0,p:3},
      {L:240,y:-72,b:-4.8,p:0},
      {L:190.6,b:0},
      {L:556,y:193,b:5,p:-3},
      {L:406.3,b:0,p:-3},
      {L:322,y:-109,b:-4.8,p:0},
      {L:260.4,b:0},
      {L:263,y:88,b:4.8},
      {L:267.6,b:0},
      {L:387,y:107,b:4.8},
      {L:201,b:0},
    ] },
  { id: 'riviera', theme: 'riviera', name: 'Riviera', place: 'A cliff road over the Mediterranean, with towers in the sea', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, sparse: 1.2, traffic: { n: 15, v: 42 },
    tip: 'Smash the market stalls. Traffic comes the other way, so pick your gap.',
    walls: [{ seg: 0, at: 180, n: 2, gap: 50, k: 'stall', hole: 5 }, { seg: 2, at: 90, n: 2, gap: 50, k: 'stall', hole: -5 }, { seg: 8, at: 60, n: 2, gap: 46, k: 'stall', hole: 0 }, { seg: 10, at: 90, n: 3, gap: 50, k: 'stall', hole: 5 }, { seg: 12, at: 60, n: 2, gap: 46, k: 'stall', hole: -5 }],
    jumps: [{ seg: 10, at: 380, type: 'gap' }, { seg: 2, at: 270, type: 'drop' }],
    segs: [
      {L:348.7,b:0,p:0,w:14},
      {L:230,y:71,b:4.8,p:1},
      {L:378.3,b:0,p:6.947},
      {L:323,y:-90,b:-4.8,p:3},
      {L:217.4,b:0,p:2},
      {L:490,y:191,b:5,p:0},
      {L:388.4,b:0,p:0},
      {L:216,y:-70,b:-4.8,p:-1},
      {L:259.8,b:0,p:-3},
      {L:425,y:156,b:5,p:-3},
      {L:606.2,b:0,p:-3},
      {L:356,y:-61,b:-4.8,p:0},
      {L:242.3,b:0},
      {L:477,y:163,b:5,p:0},
      {L:233.7,b:0},
    ] },
  { id: 'savanna', theme: 'savanna', name: 'Serengeti', place: 'The plains of Tanzania, under cities built like termite mounds', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0.3, arches: false, sparse: 1.1,
    tip: 'Get across in front of the stampede for a bonus. Too late, and you’re under it.',
    gates: [{ seg: 0, at: 330, type: 'cross', P: 9.5, herd: 1 }, { seg: 2, at: 230, type: 'cross', P: 9, herd: 1 }, { seg: 6, at: 170, type: 'cross', P: 9.4, herd: 1 }, { seg: 6, at: 600, type: 'cross', P: 8.8, herd: 1 }, { seg: 10, at: 260, type: 'cross', P: 9.2, herd: 1 }],
    jumps: [{ seg: 6, at: 370, type: 'gap' }, { seg: 8, at: 120, type: 'hop' }, { seg: 4, at: 130, type: 'hop' }],
    segs: [
      {L:554.9,b:0,p:0,w:17},
      {L:413,y:107,b:4.8},
      {L:421.4,b:0,p:3.042},
      {L:310,y:-54,b:-4.8,p:0},
      {L:349.1,b:0},
      {L:670,y:190,b:5,p:0},
      {L:752.2,b:0,p:-2},
      {L:360,y:-97,b:-4.8,p:0},
      {L:352,b:0},
      {L:509,y:134,b:4.8},
      {L:464.5,b:0},
      {L:335,y:80,b:4.8},
      {L:265.9,b:0},
    ] },
  { id: 'iceland', theme: 'iceland', name: 'Iceland', place: 'Boiling pools and glass gardens below a glacier', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0.35, arches: false, sparse: 1.2,
    tip: 'Hit a geyser as it blows and it throws you up the road.',
    vents: [{ seg: 0, at: 270, x: 6, P: 4.4 }, { seg: 2, at: 130, x: -6, P: 4 }, { seg: 2, at: 300, x: 5, P: 3.8 }, { seg: 4, at: 200, x: 6, P: 4 }, { seg: 6, at: 120, x: -6, P: 4 }, { seg: 6, at: 470, x: 6, P: 3.8 }, { seg: 8, at: 140, x: 0, P: 4.2 }, { seg: 10, at: 120, x: 6, P: 3.8 }, { seg: 10, at: 470, x: -6, P: 4 }],
    jumps: [{ seg: 6, at: 290, type: 'gap' }, { seg: 10, at: 290, type: 'gap' }],
    segs: [
      {L:394.2,b:0,p:0,w:15},
      {L:328,y:109,b:4.8},
      {L:413.2,b:0,p:6.43},
      {L:342,y:-60,b:-4.8,p:0},
      {L:419,b:0},
      {L:567,y:190,b:5,p:-1},
      {L:619.3,b:0,p:-4},
      {L:297,y:-99,b:-4.8,p:0},
      {L:291.1,b:0},
      {L:604,y:140,b:5,p:0},
      {L:592.5,b:0},
      {L:361,y:80,b:4.8},
      {L:234.2,b:0},
    ] },
  { id: 'sakura', theme: 'sakura', name: 'Sakura', place: 'Under Mount Fuji, with carp made of light over the lake', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, sparse: 1.2,
    tip: 'Collect the lanterns without missing one, and beat the bullet train across.',
    notes: [{ seg: 0, at: 130, n: 12, gap: 14, a: 6, turn: 0.5, k: 'lantern' }, { seg: 1, at: 20, n: 12, gap: 15, a: 7, turn: 0.45, k: 'lantern' }, { seg: 3, at: 30, n: 13, gap: 15, a: 7, turn: 0.45, k: 'lantern' }, { seg: 5, at: 60, n: 22, gap: 18, a: 8, turn: 0.4, k: 'lantern' }, { seg: 6, at: 60, n: 14, gap: 14, a: 6, turn: 0.5, k: 'lantern' }, { seg: 9, at: 40, n: 20, gap: 18, a: 8, turn: 0.4, k: 'lantern' }, { seg: 11, at: 20, n: 14, gap: 16, a: 7, turn: 0.5, k: 'lantern' }],
    gates: [{ seg: 2, at: 170, type: 'cross', P: 7.4 }, { seg: 6, at: 330, type: 'cross', P: 7 }, { seg: 10, at: 180, type: 'cross', P: 7.2 }],
    jumps: [{ seg: 6, at: 540, type: 'gap' }, { seg: 10, at: 440, type: 'gap' }],
    segs: [
      {L:360,b:0,p:0,w:14.5},
      {L:237,y:86,b:4.8},
      {L:289.6,b:0,p:3.696},
      {L:268,y:-51,b:-4.8,p:0},
      {L:248.3,b:0},
      {L:557,y:178,b:5,p:0},
      {L:723.1,b:0,p:-2},
      {L:307,y:-96,b:-4.8,p:0},
      {L:251.3,b:0},
      {L:476,y:157,b:5,p:0},
      {L:670.4,b:0},
      {L:290,y:86,b:4.8},
      {L:300,b:0},
    ] },
  { id: 'harbour', theme: 'harbour', name: 'Harbour', place: 'The port at the foot of the space elevator', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0, arches: false, sparse: 1.3,
    tip: 'Watch the boxes on the hooks. Smash the crates on the quay.',
    walls: [{ seg: 0, at: 260, n: 3, gap: 46, k: 'crate', hole: 6 }, { seg: 4, at: 70, n: 2, gap: 46, k: 'crate', hole: -6 }, { seg: 8, at: 60, n: 2, gap: 46, k: 'crate', hole: 0 }, { seg: 12, at: 80, n: 2, gap: 46, k: 'crate', hole: 6 }, { seg: 16, at: 60, n: 2, gap: 46, k: 'crate', hole: -6 }],
    gates: [{ seg: 0, at: 520, type: 'swing', P: 5.2, hw: 3 }, { seg: 2, at: 130, type: 'swing', P: 5, hw: 3 }, { seg: 2, at: 330, type: 'press', P: 3.4 }, { seg: 6, at: 130, type: 'press', P: 3.2 }, { seg: 8, at: 230, type: 'swing', P: 4.8, hw: 3 }, { seg: 10, at: 90, type: 'press', P: 3.1 }, { seg: 14, at: 130, type: 'swing', P: 4.6, hw: 3 }, { seg: 16, at: 270, type: 'swing', P: 4.8, hw: 3 }],
    jumps: [{ seg: 10, at: 250, type: 'gap' }],
    segs: [
      {L:736.8,b:0,p:0,w:16},
      {L:213,y:89,b:4.8},
      {L:458,b:0,p:1.571},
      {L:214,y:79,b:4.8},
      {L:216.1,b:0},
      {L:250,y:-79,b:-4.8},
      {L:259.5,b:0,p:-3},
      {L:246,y:102,b:4.8},
      {L:337.1,b:0,p:0},
      {L:233,y:94,b:4.8},
      {L:389.1,b:0},
      {L:298,y:-102,b:-4.8},
      {L:232,b:0},
      {L:215,y:90,b:4.8},
      {L:248.2,b:0},
      {L:238,y:87,b:4.8},
      {L:409.8,b:0},
    ] },
  { id: 'glen', theme: 'glen', name: 'Highland Glen', place: 'Scotland, where the standing stones are switched on', laps: 3, lift: 2, pit: [-250, -104], earth: 1, rocks: 0.3, arches: false, sparse: 1.2, gusts: { P: 9, a: 15 },
    tip: 'Lean into the gusts and keep it clean. Sheep have right of way.',
    cells: [{ seg: 0, at: 320, n: 3, gap: 60, r: 1.8, fast: 1.2 }, { seg: 4, at: 80, n: 4, gap: 50, r: 1.8, fast: 1.2 }, { seg: 6, at: 80, n: 3, gap: 50, r: 1.8, fast: 1.3 }, { seg: 10, at: 60, n: 4, gap: 50, r: 1.8, fast: 1.3 }, { seg: 12, at: 100, n: 4, gap: 60, r: 1.8, fast: 1.4 }],
    jumps: [{ seg: 2, at: 210, type: 'drop' }, { seg: 6, at: 370, type: 'gap' }, { seg: 10, at: 380, type: 'hop' }],
    segs: [
      {L:628.7,b:0,p:0,w:14},
      {L:396,y:134,b:4.8,p:1},
      {L:353.3,b:0,p:6.119},
      {L:257,y:-36,b:-4.8,p:2},
      {L:308.8,b:0,p:0},
      {L:441,y:150,b:5,p:-2},
      {L:522.9,b:0,p:-4},
      {L:390,y:-133,b:-4.8,p:0},
      {L:274.7,b:0,p:2},
      {L:553,y:165,b:5,p:1},
      {L:513.6,b:0,p:-3},
      {L:405,y:80,b:4.8,p:0},
      {L:442.7,b:0},
    ] },
  // ---- version II: six of the first tracks, taken apart and put back together by somebody with no sense of danger. mk marks them; look is the hour they are raced at
  { id: 'canyon2', mk: 2, of: 'canyon', theme: 'rust', look: 'rust2', name: 'Rust Canyon II', place: 'The red canyon after dark, with a loop bolted into it', laps: 2, lift: 2, pit: [-215, -100], rocks: 0.8, plunge: 1, sparse: 1.2,
    tip: 'Flat out for the big leaps. The wrecking balls swing slower than they look.',
    jumps: [{ seg: 2, at: 190, type: 'gap', big: 1, len: 120 }, { seg: 6, at: 130, type: 'hop' }, { seg: 13, at: 200, type: 'gap', big: 1, len: 150 }, { seg: 15, at: 330, type: 'drop', big: 1 }],
    gates: [{ seg: 9, at: 140, type: 'swing', P: 3.6 }, { seg: 9, at: 200, type: 'swing', P: 3.6, p: 0.5 }, { seg: 11, at: 140, type: 'press', P: 3.4 }, { seg: 11, at: 270, type: 'press', P: 3.4, p: 0.6 }, { seg: 11, at: 470, type: 'press', P: 3, n: 4 }, { seg: 15, at: 60, type: 'swing', P: 3.2, n: 2 }, { seg: 17, at: 25, type: 'press', P: 4 }],
    segs: [
      {L:360.5,b:0,p:0,w:16},
      {L:398,y:106,b:11,p:5,w:15},
      {L:467.7,b:0,p:10.52},
      {L:283,y:-66,b:-12,p:8},
      {L:351.2,b:0,p:0,w:16},
      {L:440,loop:13,b:0},
      {L:204.1,b:0},
      {L:469,y:118,b:12,p:-6,w:15},
      {L:246.3,b:0,p:-27},
      {L:245.6,b:0,p:0,w:16},
      {L:416,y:100,b:14},
      {L:632.8,b:0,tun:1,w:12.5},
      {L:291,y:-79,b:-14,w:15},
      {L:536.6,b:0,w:16},
      {L:556,y:120,b:14},
      {L:551.7,b:0},
      {L:438,y:61,b:14},
      {L:255.5,b:0},
    ] },
  { id: 'gp2', mk: 2, of: 'gp', theme: 'gp', look: 'gp2', name: 'Grand Prix II', place: 'The same circuit at sunset, rebuilt by stunt riders', laps: 2, lift: 6, pit: [-215, -100], earth: 1, rocks: 0, arches: false, plunge: 1, draft: 1, sparse: 1.2, traffic: { n: 8, v: 78, one: 1 },
    tip: 'Two loops, a tunnel and one enormous leap. Clip the markers in between.',
    notes: [{ seg: 1, at: 12, n: 20, gap: 15.5, x: 1.5, a: 9.5, turn: 0.3307, p: -1.571, k: 'apex' }, { seg: 5, at: 12, n: 15, gap: 16, x: -1.5, a: -9.5, turn: 0.4488, p: -1.571, k: 'apex' }, { seg: 7, at: 12, n: 41, gap: 16, x: 1.5, a: 9.5, turn: 0.1571, p: -1.571, k: 'apex' }, { seg: 9, at: 12, n: 13, gap: 16.5, x: -1.5, a: -9.5, turn: 0.5236, p: -1.571, k: 'apex' }, { seg: 11, at: 12, n: 21, gap: 16.5, x: 1.5, a: 9.5, turn: 0.3142, p: -1.571, k: 'apex' }, { seg: 15, at: 12, n: 35, gap: 16, x: 1.5, a: 9.5, turn: 0.1848, p: -1.571, k: 'apex' }],
    jumps: [{ seg: 8, at: 190, type: 'gap', big: 1, len: 150 }, { seg: 2, at: 110, type: 'hop' }, { seg: 14, at: 140, type: 'gap' }, { seg: 4, at: 170, type: 'hop' }],
    gates: [{ seg: 6, at: 130, type: 'door', P: 4.4 }, { seg: 6, at: 250, type: 'laser', P: 4.2, n: 3 }, { seg: 10, at: 120, type: 'slide', P: 4 }, { seg: 10, at: 250, type: 'door', P: 3.6 }, { seg: 10, at: 380, type: 'laser', P: 3.8, n: 4 }, { seg: 12, at: 110, type: 'cross', P: 6.8 }],
    segs: [
      {L:380.6,b:0,p:0,w:16},
      {L:321,y:128,b:9},
      {L:275.4,b:0},
      {L:440,loop:13,b:0},
      {L:302.4,b:0},
      {L:256,y:-65,b:-9},
      {L:397.3,b:0,p:12.771},
      {L:676,y:188,b:12,p:0},
      {L:571.1,b:0},
      {L:228,y:-91,b:-9},
      {L:498.2,b:0,tun:1,p:-16},
      {L:361,y:140,b:11,p:0},
      {L:253.3,b:0},
      {L:440,loop:13,b:0},
      {L:243.3,b:0},
      {L:577,y:60,b:11},
      {L:261.6,b:0},
    ] },
  { id: 'gorge2', mk: 2, of: 'gorge', theme: 'glass', look: 'glass2', name: 'Glass Gorge II', place: 'The same frozen moon at first light, and the ice has woken up', laps: 2, lift: 2, pit: [-250, -104], rocks: 0.7, plunge: 1, sparse: 1.2, arches: false, gusts: { P: 10, a: 13 },
    tip: 'Pillars of ice burst out of the floor. Aim for the ones going down.',
    jumps: [{ seg: 2, at: 250, type: 'gap', big: 1, len: 140 }, { seg: 2, at: 640, type: 'hop' }, { seg: 9, at: 200, type: 'gap' }, { seg: 13, at: 330, type: 'drop', big: 1 }],
    gates: [{ seg: 0, at: 330, type: 'bar', P: 4.2 }, { seg: 0, at: 440, type: 'bar', P: 4.2, p: 0.4 }, { seg: 4, at: 80, type: 'swing', P: 3.4 }, { seg: 4, at: 150, type: 'swing', P: 3.4, p: 0.45 }, { seg: 11, at: 100, type: 'press', P: 3.2 }, { seg: 11, at: 190, type: 'press', P: 3.2, p: 0.5 }, { seg: 11, at: 280, type: 'press', P: 3.2, p: 0.9 }, { seg: 11, at: 370, type: 'press', P: 2.9, n: 4 }, { seg: 13, at: 70, type: 'bar', P: 4 }, { seg: 15, at: 270, type: 'bar', P: 4.4 }],
    segs: [
      {L:581.2,b:0,p:0,w:15.5},
      {L:462,y:40,b:12,p:6},
      {L:738.4,b:0,p:3.083},
      {L:559,y:150,b:13,p:8},
      {L:275.1,b:0,p:0},
      {L:460,loop:-13,b:0},
      {L:213.5,b:0},
      {L:300,y:-78,b:-13,p:-7},
      {L:252.8,b:0,p:-28},
      {L:260.2,b:0,p:0},
      {L:665,y:179,b:14},
      {L:444.4,b:0,tun:1,w:12.5},
      {L:327,y:-86,b:-13,w:15.5},
      {L:561.7,b:0},
      {L:758,y:155,b:14},
      {L:304.2,b:0},
    ] },
  { id: 'alps2', mk: 2, of: 'alps', theme: 'alps', look: 'alps2', name: 'Alpine Pass II', place: 'Up to the glacier, round a loop, and off the edge', laps: 2, lift: 2, pit: [-190, -90], earth: 1, rocks: 0.8, arches: false, plunge: 1, sparse: 1.2,
    tip: 'Three hundred metres up, then three hundred metres down. Do not brake.',
    walls: [{ seg: 0, at: 190, n: 2, gap: 44, k: 'bale', hole: 5 }, { seg: 6, at: 40, n: 2, gap: 44, k: 'bale', hole: -5 }, { seg: 16, at: 40, n: 1, gap: 44, k: 'bale', hole: 5 }],
    cells: [{ seg: 4, at: 40, n: 2, gap: 60, r: 2 }, { seg: 13, at: 40, n: 5, gap: 55, r: 2, fast: 1.3 }],
    jumps: [{ seg: 2, at: 180, type: 'gap', big: 1, len: 120 }, { seg: 6, at: 210, type: 'gap' }, { seg: 14, at: 190, type: 'gap', big: 1, len: 160 }, { seg: 16, at: 260, type: 'drop' }],
    gates: [{ seg: 4, at: 180, type: 'swing', P: 3.4 }, { seg: 6, at: 400, type: 'swing', P: 3.3 }, { seg: 8, at: 130, type: 'swing', P: 3.2, n: 2 }, { seg: 12, at: 90, type: 'press', P: 3.6 }, { seg: 12, at: 210, type: 'press', P: 3.6, p: 0.5 }, { seg: 18, at: 40, type: 'swing', P: 3.8 }],
    segs: [
      {L:326.7,b:0,p:0,w:15},
      {L:257,y:70,b:9,p:5},
      {L:441.2,b:0,p:15.525},
      {L:502,y:-119,b:-11,p:10},
      {L:267.6,b:0,p:10},
      {L:457,y:171,b:11,p:7},
      {L:509.3,b:0,p:0},
      {L:440,loop:13,b:0},
      {L:220.1,b:0},
      {L:361,y:126,b:11,p:-8},
      {L:298.8,b:0,p:-30},
      {L:256.9,b:0,p:-6},
      {L:313.3,b:0,tun:1,p:-5},
      {L:325,y:-104,b:-10,p:-5},
      {L:508.5,b:0,p:-5},
      {L:474,y:145,b:11,p:-3},
      {L:371,b:0,p:0},
      {L:307,y:71,b:10},
      {L:262.7,b:0},
    ] },
  { id: 'heights2', mk: 2, of: 'heights', theme: 'city', look: 'city2', name: 'Neon Heights II', place: 'Up the side of the tallest tower in the city, and straight back down', laps: 2, lift: 2, pit: [-250, -104], mag: 1, plunge: 1, rocks: 0, arches: false, draft: 1, traffic: { n: 26, v: 52 },
    tip: 'Two loops, one after the other. Then the dive: hold your nerve.',
    jumps: [{ seg: 0, at: 290, type: 'gap' }, { seg: 14, at: 190, type: 'gap', big: 1, len: 160 }, { seg: 19, at: 210, type: 'drop' }],
    gates: [{ seg: 2, at: 120, type: 'laser', P: 4.6, n: 3 }, { seg: 2, at: 240, type: 'laser', P: 3.8, n: 3 }, { seg: 12, at: 110, type: 'door', P: 4 }, { seg: 12, at: 240, type: 'slide', P: 4.4 }, { seg: 12, at: 370, type: 'laser', P: 4, n: 4 }, { seg: 12, at: 500, type: 'door', P: 3.4 }, { seg: 12, at: 640, type: 'laser', P: 3.6, n: 4 }, { seg: 17, at: 60, type: 'cross', P: 6.4 }, { seg: 21, at: 30, type: 'slide', P: 5 }],
    segs: [
      {L:392.9,b:0,p:0,w:17},
      {L:376,y:90,b:14},
      {L:411.6,b:0,p:15.466},
      {L:224,y:-90,b:-14,p:13},
      {L:278.6,b:0,p:0},
      {L:440,loop:13,b:0},
      {L:440,loop:13,b:0},
      {L:182.9,b:0},
      {L:220,y:90,b:14,p:-5},
      {L:189.7,b:0,p:-36},
      {L:221.4,b:0,p:0},
      {L:326,y:90,b:14},
      {L:760.1,b:0,tun:1},
      {L:442,y:90,b:14},
      {L:560.6,b:0},
      {L:242,y:-90,b:-14},
      {L:420,b:0,cork:360},
      {L:100.1,b:0},
      {L:242,y:90,b:14},
      {L:349.6,b:0},
      {L:224,y:90,b:14},
      {L:246.9,b:0},
    ] },
  { id: 'bowl2', mk: 2, of: 'bowl', theme: 'bowl', look: 'bowl2', name: 'Thunder Bowl II', place: 'Under the floodlights, with the straights bent into loops', laps: 4, lift: 2, pit: [-230, -104], pitSide: -1, rocks: 0, arches: false, plunge: 1, sparse: 1.6, draft: 1, pack: 1, wear: 1,
    tip: 'Tow a rival into the loop, then slingshot out of it.',
    jumps: [{ seg: 4, at: 290, type: 'gap', big: 1, len: 140 }, { seg: 0, at: 300, type: 'hop' }],
    gates: [{ seg: 2, at: 120, type: 'bar', P: 4.4 }, { seg: 4, at: 90, type: 'bar', P: 4 }, { seg: 6, at: 110, type: 'swing', P: 3.4, n: 2 }, { seg: 8, at: 180, type: 'bar', P: 4.6 }],
    segs: [
      {L:400.8,b:0,p:0,w:19},
      {L:641,y:180,b:26},
      {L:250.2,b:0,p:0},
      {L:440,loop:13,b:0},
      {L:630.2,b:0},
      {L:641,y:180,b:26},
      {L:229.8,b:0},
      {L:440,loop:13,b:0},
      {L:249.8,b:0},
    ] },
  // ---- five that come from the cinema
  { id: 'heatray', theme: 'mars', name: 'Heat-Ray', place: 'Horsell Common, Surrey, the night they landed', laps: 3, lift: 2, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.2,
    tip: 'Dive between the tripods’ legs for a boost. When a beam starts to glow, be somewhere else.',
    gates: [{ seg: 0, at: 300, type: 'stomp', P: 4 }, { seg: 2, at: 90, type: 'stomp', P: 3.8 }, { seg: 2, at: 220, type: 'pour', n: 3, P: 3.6 }, { seg: 6, at: 90, type: 'stomp', P: 3.6 }, { seg: 6, at: 230, type: 'pour', n: 3, P: 3.4 }, { seg: 6, at: 340, type: 'stomp', P: 3.4 }, { seg: 8, at: 130, type: 'stomp', P: 3.6 }, { seg: 10, at: 90, type: 'pour', n: 3, P: 3.4 }, { seg: 10, at: 220, type: 'stomp', P: 3.4 }, { seg: 10, at: 360, type: 'stomp', P: 3.2 }],
    jumps: [{ seg: 4, at: 110, type: 'gap' }, { seg: 6, at: 500, type: 'gap' }],
    segs: [
      {L:445.7,b:0,p:0,w:16},
      {L:297,y:95,b:11},
      {L:318.6,b:0,p:2.421},
      {L:282,y:-66,b:-11},
      {L:285,b:0,p:0},
      {L:498,y:190,b:12},
      {L:684.1,b:0,p:-2},
      {L:241,y:-81,b:-11},
      {L:247.2,b:0,p:0},
      {L:442,y:131,b:12},
      {L:511.8,b:0},
      {L:247,y:91,b:11},
      {L:236.7,b:0},
    ] },
  { id: 'mainframe', theme: 'chip', name: 'Mainframe', place: 'Four millimetres tall, inside a home computer', laps: 3, lift: 4, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.3,
    tip: 'Collect the bits without missing one. The road deletes itself as you race.',
    notes: [{ seg: 1, at: 10, n: 14, gap: 14, a: 6, turn: 0.45, k: 'bit' }, { seg: 2, at: 40, n: 8, gap: 13, a: 6, turn: 0.6, k: 'bit' }, { seg: 5, at: 20, n: 15, gap: 14, a: 7, turn: 0.45, k: 'bit' }, { seg: 8, at: 30, n: 20, gap: 14, a: 7, turn: 0.4, k: 'bit' }, { seg: 12, at: 10, n: 13, gap: 14, a: 6, turn: 0.5, k: 'bit' }, { seg: 16, at: 10, n: 14, gap: 14, a: 6, turn: 0.5, k: 'bit' }],
    gates: [{ seg: 2, at: 230, type: 'door', P: 5 }, { seg: 4, at: 120, type: 'cross', P: 7, hw: 12 }, { seg: 6, at: 90, type: 'door', P: 4.6 }, { seg: 11, at: 120, type: 'cross', P: 6.6, hw: 12 }, { seg: 13, at: 150, type: 'door', P: 4.4 }, { seg: 15, at: 90, type: 'laser', n: 2, P: 5 }],
    crumbs: [{ seg: 2, at: 330, L: 40, c: [0, 3], T: 1.05 }, { seg: 6, at: 200, L: 44, c: [3, 6], T: 0.7 }, { seg: 11, at: 200, L: 40, c: [0, 3], T: 1.4 }, { seg: 13, at: 30, L: 40, c: [2, 4], T: 1.7 }, { seg: 15, at: 200, L: 40, c: [3, 6], T: 1.2 }],
    jumps: [{ seg: 2, at: 420, type: 'gap' }, { seg: 6, at: 290, type: 'gap' }],
    segs: [
      {L:341.5,b:0,p:0,w:15},
      {L:224,y:93,b:14},
      {L:501.8,b:0},
      {L:222,y:-92,b:-14},
      {L:246.6,b:0,p:4.091},
      {L:262,y:105,b:14,p:0},
      {L:355.8,b:0},
      {L:257,y:87,b:14},
      {L:351,b:0,cork:360},
      {L:200.3,b:0,p:-5},
      {L:216,y:91,b:14,p:0},
      {L:318.9,b:0},
      {L:205,y:-88,b:-14},
      {L:291.3,b:0},
      {L:204,y:75,b:14},
      {L:308.4,b:0},
      {L:209,y:89,b:14},
      {L:243.5,b:0},
    ] },
  { id: 'timeslip', theme: 'time', name: 'Timeslip', place: 'One small town. A different century every lap', laps: 3, lift: 2, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.1, echo: 1, traffic: { n: 14, v: 34 },
    tip: 'Cross the line and you change century. From lap two you can race yourself.',
    gates: [{ seg: 2, at: 150, type: 'cross', P: 9, hw: 15 }, { seg: 4, at: 90, type: 'swing', P: 4.6 }, { seg: 4, at: 200, type: 'swing', P: 4.2 }, { seg: 6, at: 160, type: 'cross', P: 8.6, hw: 15 }, { seg: 8, at: 120, type: 'swing', P: 4.4 }, { seg: 8, at: 620, type: 'cross', P: 8.8, hw: 15 }],
    jumps: [{ seg: 4, at: 340, type: 'gap' }, { seg: 8, at: 330, type: 'gap' }],
    segs: [
      {L:460.2,b:0,p:0,w:15.5},
      {L:276,y:85,b:10},
      {L:319.7,b:0,p:2.522},
      {L:261,y:100,b:10,p:0},
      {L:475.3,b:0},
      {L:259,y:-84,b:-10},
      {L:304.3,b:0,p:-2},
      {L:428,y:165,b:12,p:0},
      {L:826.7,b:0},
      {L:302,y:94,b:10},
      {L:318.2,b:0},
    ] },
  { id: 'slowwater', theme: 'tide', name: 'Slow Water', place: 'Under a planet so close that it lifts the sea', laps: 3, lift: 2, pit: [-250, -104], film: 1, rocks: 0.35, arches: false, sea: [[19, 860, -14, 40], [3.2, 230, 30, 26], [0.6, 58, 70, 14]],
    tip: 'Those aren’t hills. Climb the wave, fly off the top and land on the far side.',
    cells: [{ seg: 2, at: 160, n: 3, gap: 170, kind: 'spout', r: 3.6, fast: 0.6 }, { seg: 6, at: 200, n: 4, gap: 180, kind: 'spout', r: 3.6, fast: 0.7 }],
    segs: [
      {L:664.1,b:0,p:0,w:19},
      {L:629,y:167,b:0},
      {L:684.9,b:0,p:0},
      {L:460,y:-71,b:0},
      {L:500.6,b:0},
      {L:686,y:171,b:0},
      {L:953.8,b:0},
      {L:557,y:93,b:0},
      {L:378.1,b:0},
    ] },
  { id: 'beyond', theme: 'beyond', name: 'Beyond', place: 'Through the door, and then some', laps: 3, lift: 2, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.4,
    tip: 'It’s full of stars. Collect them, and keep clear of the black crystals.',
    notes: [{ seg: 0, at: 150, n: 16, gap: 14, a: 7, turn: 0.4, k: 'star' }, { seg: 1, at: 20, n: 20, gap: 14, a: 8, turn: 0.35, k: 'star' }, { seg: 3, at: 20, n: 24, gap: 14, a: 8, turn: 0.4, k: 'star' }, { seg: 5, at: 30, n: 28, gap: 14, a: 8, turn: 0.35, k: 'star' }, { seg: 9, at: 20, n: 24, gap: 14, a: 8, turn: 0.4, k: 'star' }, { seg: 11, at: 20, n: 24, gap: 14, a: 8, turn: 0.4, k: 'star' }],
    gates: [{ seg: 0, at: 420, type: 'swing', P: 5, hw: 3 }, { seg: 2, at: 100, type: 'swing', n: 2, P: 6, hw: 3 }, { seg: 2, at: 210, type: 'door', P: 4.8 }, { seg: 4, at: 150, type: 'door', P: 4.4 }, { seg: 6, at: 80, type: 'swing', P: 4.6, hw: 3 }, { seg: 6, at: 180, type: 'swing', n: 2, P: 5.6, hw: 3 }, { seg: 8, at: 140, type: 'door', P: 4.4 }, { seg: 12, at: 110, type: 'swing', P: 4.4, hw: 3 }, { seg: 12, at: 220, type: 'swing', n: 2, P: 5.4, hw: 3 }],
    jumps: [{ seg: 2, at: 330, type: 'gap' }, { seg: 12, at: 340, type: 'gap' }],
    segs: [
      {L:550.7,b:0,p:0,w:16},
      {L:338,y:110,b:15},
      {L:484.1,b:0,p:3.145},
      {L:385,b:0,cork:360,p:3},
      {L:252.4,b:0,p:0},
      {L:468,y:179,b:16},
      {L:347.4,b:0,p:-4},
      {L:273,y:-80,b:-14},
      {L:268.3,b:0,p:0},
      {L:388,b:0,cork:-360},
      {L:167.9,b:0},
      {L:407,y:151,b:16},
      {L:524.7,b:0},
    ] },
  { id: 'zerohour', theme: 'ruin', name: 'Zero Hour', place: 'The city, thirty years after the machines stopped taking orders', laps: 3, lift: 2, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.2, traffic: { n: 12, v: 38 },
    tip: 'Violet rings mean a gunship has seen you. Get past the crawler before it reaches the road.',
    gates: [{ seg: 2, at: 90, type: 'pour', n: 3, P: 3.6 }, { seg: 2, at: 230, type: 'laser', n: 2, P: 5 }, { seg: 4, at: 150, type: 'cross', P: 8.6, hw: 14 }, { seg: 6, at: 110, type: 'pour', n: 3, P: 3.4 }, { seg: 8, at: 90, type: 'laser', n: 2, P: 4.6 }, { seg: 10, at: 120, type: 'cross', P: 8.2, hw: 14 }, { seg: 12, at: 100, type: 'pour', n: 3, P: 3.3 }, { seg: 12, at: 400, type: 'laser', n: 2, P: 4.4 }],
    jumps: [{ seg: 6, at: 260, type: 'gap' }, { seg: 12, at: 230, type: 'gap' }],
    segs: [
      {L:317.7,b:0,p:0,w:16},
      {L:239,y:97,b:11},
      {L:331,b:0,p:2.413},
      {L:224,y:-89,b:-11,p:0},
      {L:326.2,b:0},
      {L:311,y:112,b:12},
      {L:408.5,b:0,p:-2},
      {L:261,y:106,b:11,p:0},
      {L:406.3,b:0},
      {L:235,y:-47,b:-10},
      {L:286.1,b:0},
      {L:392,y:101,b:12},
      {L:529.2,b:0},
      {L:234,y:80,b:11},
      {L:190.7,b:0},
    ] },
  { id: 'waltz', theme: 'station', name: 'Slow Waltz', place: 'A hotel in orbit that never stops turning', laps: 3, lift: 4, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.3,
    tip: 'Collect the notes in time with the waltz. Follow the docking arms, don’t meet them.',
    notes: [{ seg: 0, at: 90, n: 15, gap: 14, a: 7, turn: 0.45 }, { seg: 1, at: 30, n: 20, gap: 14, a: 7, turn: 0.4 }, { seg: 3, at: 30, n: 20, gap: 14, a: 6, turn: 0.5 }, { seg: 7, at: 30, n: 20, gap: 14, a: 8, turn: 0.4 }, { seg: 8, at: 30, n: 18, gap: 14, a: 6, turn: 0.5 }, { seg: 10, at: 30, n: 15, gap: 14, a: 7, turn: 0.45 }],
    gates: [{ seg: 2, at: 90, type: 'door', P: 5.2 }, { seg: 2, at: 200, type: 'swing', P: 5.6, hw: 3 }, { seg: 6, at: 80, type: 'swing', P: 5.2, hw: 3 }, { seg: 9, at: 110, type: 'door', P: 4.8 }, { seg: 11, at: 110, type: 'swing', P: 5, hw: 3 }, { seg: 13, at: 110, type: 'door', P: 4.6 }],
    jumps: [{ seg: 6, at: 170, type: 'gap' }, { seg: 11, at: 230, type: 'gap' }],
    segs: [
      {L:378.7,b:0,p:0,w:16},
      {L:449,y:155,b:15},
      {L:307.3,b:0,p:5},
      {L:391,b:0,cork:360,p:3},
      {L:192.4,b:0,p:-2.017},
      {L:234,y:-77,b:-13},
      {L:362.2,b:0,p:-4},
      {L:432,y:155,b:15,p:0},
      {L:392,b:0,cork:-360},
      {L:237.8,b:0},
      {L:325,y:118,b:14},
      {L:364.2,b:0},
      {L:207,y:-74,b:-12},
      {L:213.6,b:0},
      {L:261,y:83,b:14},
      {L:222.7,b:0},
    ] },
  { id: 'fourfold', theme: 'dim', name: 'Fourfold', place: 'From nothing at all, and up', laps: 2, lift: 10, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.3,
    // where the lap changes: stood on edge, half way up, all the way up, the city folds, the fourth way, the fifth, and back to nothing
    dims: [{ seg: 2, at: 20 }, { seg: 6, at: 0 }, { seg: 7, at: 170 }, { seg: 10, at: 0 }, { seg: 11, at: 120 }, { seg: 17, at: 60 }, { seg: 19, at: 60 }],
    tip: 'On its side, jump: there is up and there is forwards. In five dimensions, every one of those ships is you.',
    notes: [{ seg: 0, at: 60, n: 14, gap: 14, a: 7, turn: 0.4, k: 'dot' }, { seg: 1, at: 110, n: 9, gap: 14, a: 7, turn: 0.4, k: 'dot' },
      { seg: 2, at: 190, n: 9, gap: 9, a: 0, y: [1.6, 3, 4.6, 5.8, 6.2, 5.8, 4.6, 3, 1.6], k: 'dot' }, { seg: 3, at: 30, n: 17, gap: 15, a: 0, k: 'dot' }, { seg: 4, at: 86, n: 9, gap: 9, a: 0, y: [5, 7.6, 9.4, 10.6, 11, 10.8, 9.8, 8, 5.6], k: 'dot' }, { seg: 5, at: 150, n: 7, gap: 12, a: 0, k: 'dot' },
      { seg: 6, at: 90, n: 7, gap: 14, a: 8, turn: 0.5, k: 'dot' }, { seg: 7, at: 130, n: 10, gap: 14, a: 7, turn: 0.45, k: 'dot' }, { seg: 8, at: 60, n: 28, gap: 14, a: 7, turn: 0.4, k: 'dot' }, { seg: 10, at: 520, n: 14, gap: 14, a: 7, turn: 0.4, k: 'dot' }, { seg: 11, at: 20, n: 20, gap: 15, a: 8, turn: 0.4, k: 'dot' }, { seg: 14, at: 10, n: 16, gap: 14, a: 7, turn: 0.45, k: 'dot' }, { seg: 17, at: 90, n: 28, gap: 14, a: 8, turn: 0.35, k: 'dot' }],
    gates: [{ seg: 1, at: 60, type: 'swing', P: 5 }, { seg: 2, at: 330, type: 'bar', P: 4.6 }, { seg: 5, at: 100, type: 'press', P: 4.2 }, { seg: 6, at: 215, type: 'swing', n: 2, P: 6 }, { seg: 7, at: 100, type: 'bar', P: 5.4 }, { seg: 10, at: 90, type: 'bar', P: 5 }, { seg: 10, at: 760, type: 'bar', P: 5.2 }, { seg: 12, at: 80, type: 'press', P: 5 }, { seg: 15, at: 90, type: 'press', P: 4.6 }],
    jumps: [{ seg: 4, at: 60, type: 'gap' }, { seg: 10, at: 330, type: 'gap' }], traffic: { n: 15, v: 44, one: 1 },
    segs: [
      { L: 337.2, b: 0, p: 0, w: 17 }, { L: 269, y: 93, b: 0 }, { L: 520.2, b: 0 }, { L: 300, b: 0, loop: 13 }, { L: 280.2, b: 0 }, { L: 252, y: -27, b: 0 }, { L: 253.8, b: 0 }, { L: 263.3, b: 0, p: 22 },
      { L: 528, y: 150, b: 13 }, { L: 390, b: 0, loop: 13, p: 22 }, { L: 931.2, b: 0, p: 30.409 }, { L: 342, y: 48, b: 13, p: 0 }, { L: 164, b: 0, p: -30 }, { L: 387, b: 0, cork: 360, p: -52 }, { L: 245, y: -53, b: -12 }, { L: 141.4, b: 0 },
      { L: 343, b: 0, cork: -360, p: -10 }, { L: 336, y: 105, b: 15, p: 0 }, { L: 175, y: 44, b: 0 }, { L: 792.2, b: 0, p: 0 },
    ] },
  { id: 'magnitude', theme: 'scale', name: 'Magnitude', place: 'From a drop of water to the planets', laps: 2, lift: 12, pit: [-250, -104], rocks: 0, arches: false, sparse: 1.3,
    // where you change size, over how many metres, and to what: 0 a speck in a drop of water, 1 in the grass, 2 life size, 3 over a city, 4 among the planets
    scale: [{ seg: 2, at: 20, L: 90, z: 1 }, { seg: 5, at: 30, L: 90, z: 0 }, { seg: 8, at: 20, L: 380, z: 3 }, { seg: 12, at: 20, L: 120, z: 4 }, { seg: 15, at: 130, L: 250, z: 2 }],
    pulse: [{ seg: 5, at: 130, L: 440, a: 0.5, P: 4.2 }],
    sizes: [{ seg: 0, at: 230, x: -9, k: 1 }, { seg: 0, at: 230, x: 9, k: -1 }, { seg: 4, at: 40, x: 11, k: 1 }, { seg: 4, at: 40, x: -11, k: -1 }, { seg: 9, at: 170, x: -6, k: 1 }, { seg: 9, at: 170, x: 6, k: -1 }, { seg: 16, at: 60, x: 8, k: 1 }, { seg: 16, at: 60, x: -8, k: -1 }],
    tip: 'Orange pads make you huge: drive over people. Blue pads make you tiny and quick: stay out from under them.',
    notes: [{ seg: 1, at: 40, n: 13, gap: 14, a: 7, turn: 0.4, k: 'zero' }, { seg: 2, at: 120, n: 6, gap: 13, a: 0, k: 'zero' }, { seg: 3, at: 60, n: 12, gap: 14, a: 9, turn: 0.4, k: 'zero' }, { seg: 4, at: 196, n: 7, gap: 10, a: 0, y: [2, 5, 7.6, 9, 8.6, 6.6, 3.6], k: 'zero' }, { seg: 5, at: 150, n: 32, gap: 13, a: 8, turn: 0.3, k: 'zero' }, { seg: 8, at: 60, n: 24, gap: 14, a: 7, turn: 0.5, k: 'zero' },
      { seg: 10, at: 186, n: 7, gap: 10, a: 0, y: [2, 5, 7.6, 9, 8.6, 6.6, 3.6], k: 'zero' }, { seg: 11, at: 30, n: 14, gap: 14, a: 5, turn: 0.4, k: 'zero' }, { seg: 13, at: 20, n: 25, gap: 14, a: 4, turn: 0.4, k: 'zero' }, { seg: 15, at: 150, n: 18, gap: 15, a: 7, turn: 0.35, k: 'zero' }],
    gates: [{ seg: 0, at: 360, type: 'swing', P: 4.6 }, { seg: 2, at: 200, type: 'stomp', P: 3.4 }, { seg: 2, at: 300, type: 'stomp', P: 3 }, { seg: 3, at: 150, type: 'cross', P: 5.4, hw: 6, sc: 1 }, { seg: 7, at: 110, type: 'swell', P: 4.4 }, { seg: 7, at: 290, type: 'swell', n: 2, P: 4.8 }, { seg: 10, at: 70, type: 'bar', P: 5 }, { seg: 10, at: 345, type: 'cross', P: 6, hw: 8, sc: 1 }, { seg: 14, at: 60, type: 'swing', P: 4.4 }, { seg: 14, at: 210, type: 'swell', P: 5 }, { seg: 17, at: 60, type: 'swell', P: 4.2, hw: 6 }],
    jumps: [{ seg: 4, at: 200, type: 'gap' }, { seg: 10, at: 190, type: 'gap' }],
    segs: [
      { L: 337.5, b: 0, p: 0, w: 15 }, { L: 258, y: 85, b: 12 }, { L: 395.8, b: 0, w: 20 }, { L: 264, y: 38, b: 13 }, { L: 407.1, b: 0 }, { L: 281, y: -40, b: -13, w: 25, p: -9 },
      { L: 354, b: 0, cork: 360, p: 3 }, { L: 426, y: 127, b: 12, p: 17 }, { L: 455.1, b: 0, p: 0, w: 11 }, { L: 283, y: 78, b: 14, p: 0 }, { L: 370.1, b: 0 }, { L: 248, y: -82, b: -14 },
      { L: 228.9, b: 0, p: -1.221, w: 10 }, { L: 420, b: 0, loop: 13 }, { L: 309, y: 103, b: 15, p: 0 }, { L: 384.3, b: 0, p: -14, w: 15 }, { L: 367, y: 51, b: 12, p: 0 }, { L: 276.5, b: 0 },
    ] },
  { id: 'broadside', theme: 'fleet', name: 'Broadside', place: 'Between two fleets that have stopped talking', laps: 3, lift: 4, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.1,
    tip: 'Down the canyon, round the loop, and keep out of the red rings. Everybody is shooting.',
    gates: [{ seg: 0, at: 300, type: 'pour', n: 3, P: 3.4 }, { seg: 2, at: 110, type: 'door', P: 4.6 }, { seg: 6, at: 90, type: 'pour', n: 3, P: 3.2 }, { seg: 8, at: 90, type: 'laser', n: 2, P: 4.8 }, { seg: 8, at: 220, type: 'pour', n: 3, P: 3.2 }, { seg: 8, at: 350, type: 'door', P: 4.2 }, { seg: 11, at: 90, type: 'pour', n: 3, P: 3 }, { seg: 13, at: 90, type: 'laser', n: 2, P: 4.2 }],
    jumps: [{ seg: 6, at: 240, type: 'gap' }, { seg: 8, at: 490, type: 'gap' }, { seg: 11, at: 260, type: 'gap' }],
    segs: [
      {L:426,b:0,p:0,w:16},
      {L:252,y:94,b:14},
      {L:282.1,b:0,p:5},
      {L:385,b:0,loop:13,p:3},
      {L:148.9,b:0,p:0.095},
      {L:256,y:-75,b:-14},
      {L:404.2,b:0,p:-4},
      {L:354,y:133,b:15,p:0},
      {L:625.7,b:0},
      {L:365,y:81,b:14},
      {L:578,b:0,cork:360},
      {L:425.9,b:0},
      {L:439,y:66,b:15},
      {L:240.1,b:0},
      {L:194,y:61,b:9},
      {L:225,b:0},
    ] },
  { id: 'ambersands', theme: 'spice', name: 'Amber Sands', place: 'A desert where the dust is worth more than you are', laps: 3, lift: 2, pit: [-250, -104], film: 1, mag: 1, rocks: 0, arches: false, sparse: 1.2,
    tip: 'Collect the amber while it glows. When the sand sinks, something is coming up.',
    notes: [{ seg: 1, at: 20, n: 23, gap: 14, a: 8, turn: 0.4, k: 'amber' }, { seg: 3, at: 20, n: 18, gap: 14, a: 7, turn: 0.45, k: 'amber' }, { seg: 5, at: 30, n: 30, gap: 15, a: 8, turn: 0.4, k: 'amber' }, { seg: 9, at: 30, n: 24, gap: 15, a: 8, turn: 0.4, k: 'amber' }],
    gates: [{ seg: 0, at: 320, type: 'worm', P: 5.8 }, { seg: 2, at: 110, type: 'worm', P: 5.4 }, { seg: 4, at: 130, type: 'cross', P: 9, hw: 15 }, { seg: 6, at: 120, type: 'worm', P: 5.6 }, { seg: 6, at: 260, type: 'worm', P: 5.2 }, { seg: 8, at: 120, type: 'cross', P: 8.6, hw: 15 }, { seg: 10, at: 110, type: 'worm', P: 5.2 }],
    jumps: [{ seg: 4, at: 270, type: 'gap' }, { seg: 6, at: 420, type: 'gap' }],
    segs: [
      {L:429.6,b:0,p:0,w:17},
      {L:388,y:142,b:10},
      {L:305.8,b:0,p:3.722},
      {L:311,y:-66,b:-9,p:0},
      {L:421.4,b:0},
      {L:564,y:184,b:12,p:-2},
      {L:583.7,b:0,p:0},
      {L:268,y:-97,b:-9},
      {L:365.7,b:0},
      {L:454,y:150,b:11},
      {L:334.2,b:0},
      {L:247,y:47,b:9},
      {L:317.6,b:0},
    ] },
];
// the first layouts, before 3.7. Laps set on them are kept, and their names still work in links and settings
export const RETIRED = { rust: { now: 'canyon', name: 'Rust Canyon (first layout)', len: 4420 }, cinder: { now: 'rift', name: 'Cinder Rift (first layout)', len: 4577 }, glass: { now: 'gorge', name: 'Glass Gorge (first layout)', len: 5244 }, fold1: { now: 'fourfold', name: 'Fourfold (before the fifth dimension)', len: 5944 } };

// worlds with a wall of rock beside the road: there the pit lane stays closer in, half over the track
const TIGHT = new Set(['rust', 'cinder', 'glass', 'deep']);
export const JUMPS = ['gap', 'drop', 'hop', 'glide', 'bridge'];

const ease = (t, r = 0.3) => {
  const c = 1 / (1 - r);
  if (t < r) return (c * t * t) / (2 * r);
  if (t > 1 - r) return 1 - (c * (1 - t) * (1 - t)) / (2 * r);
  return c * (t - r / 2);
};
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rot = (v, k, a) => {
  const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = dot(k, v) * (1 - c);
  return [0, 1, 2].map(i => v[i] * c + x[i] * s + k[i] * d);
};

function integrate(segs) {
  const out = [];
  let pos = [0, 0, 0], yaw = 0, pitch = 0, bank = 0, off = 0, w = segs[0].w || 13, len = 0, cv = segs[0].r ? 1 / segs[0].r : 0;
  for (const g of segs) {
    const n = Math.max(4, Math.round(g.L / 2)), h = g.L / n;
    const y1 = yaw + (g.y || 0) * D, p1 = g.p === undefined ? pitch : g.p * D;
    const b1 = g.cork ? bank : g.b === undefined ? bank : g.b * D, w1 = g.w || w, c1 = g.r === undefined ? cv : g.r ? 1 / g.r : 0;
    const frame = t => {
      const e = ease(t), Y = yaw + (y1 - yaw) * e, P = pitch + (p1 - pitch) * ss(0, 1, t);
      let T = [Math.sin(Y) * Math.cos(P), Math.sin(P), -Math.cos(Y) * Math.cos(P)];
      let B = [Math.cos(Y), 0, Math.sin(Y)];
      let N = cross(B, T);
      if (g.loop) {
        const a = g.loop * D, k = norm([0, 1, 2].map(i => B[i] * Math.cos(a) + T[i] * Math.sin(a)));
        const an = Math.PI * 2 * ease(t, 0.35);
        T = rot(T, k, an); N = rot(N, k, an);
      }
      const bk = off + (g.cork ? bank + g.cork * D * ss(0, 1, t) : bank + (b1 - bank) * ss(0, 0.5, t));
      return { T, N: rot(N, T, bk) };
    };
    for (let i = 0; i < n; i++) {
      const f = frame(i / n), m = frame((i + 0.5) / n);
      out.push({ p: pos, T: f.T, N: f.N, s: len, w: w + (w1 - w) * ss(0, 1, i / n), tun: g.tun ? 1 : 0, loop: g.loop ? 1 : 0, cork: g.cork ? 1 : 0, open: g.open ? 1 : 0, cv: cv + (c1 - cv) * ss(0, 1, i / n) });
      pos = [pos[0] + m.T[0] * h, pos[1] + m.T[1] * h, pos[2] + m.T[2] * h];
      len += h;
    }
    yaw = y1; pitch = p1; bank = b1; w = w1; cv = c1;
    if (g.cork) off += g.cork * D;
  }
  return { out, end: pos, len };
}

function solve3(A, b) {
  const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const d = det(A);
  return [0, 1, 2].map(c => det(A.map((r, i) => r.map((v, j) => (j === c ? b[i] : v)))) / d);
}

// Tracks from the website's builder are a closed ring of points. A cubic B-spline
// through them keeps the bends smooth: the curve eases past each point, never kinks.
// Point: x, z on the map, y height, w half width, b banking in degrees (left out, the bend decides).
// Bits are what gets placed on it: see WORLDS and check.js.
export function spline(points) {
  const n = points.length, SUB = 48, raw = [], q = i => points[((i % n) + n) % n], keys = ['x', 'y', 'z', 'w'];
  for (let i = 0; i < n; i++) for (let j = 0; j < SUB; j++) {
    const t = j / SUB, a = (1 - t) ** 3 / 6, b = (3 * t ** 3 - 6 * t * t + 4) / 6, c = (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, d = t ** 3 / 6;
    const a1 = -((1 - t) ** 2) / 2, b1 = (3 * t * t - 4 * t) / 2, c1 = (-3 * t * t + 2 * t + 1) / 2, d1 = t * t / 2, a2 = 1 - t, b2 = 3 * t - 2, c2 = 1 - 3 * t, d2 = t;
    const o = { u: i + t }; { const B = [q(i - 1), q(i), q(i + 1), q(i + 2)], W = [a, b, c, d]; o.bm = o.bs = 0; B.forEach((p, m) => { if (p.b !== undefined) { o.bm += W[m]; o.bs += W[m] * p.b; } }); }
    for (const k of keys) { const [e, f, g, h] = [q(i - 1)[k] || 0, q(i)[k] || 0, q(i + 1)[k] || 0, q(i + 2)[k] || 0]; o[k] = a * e + b * f + c * g + d * h; o[k + '1'] = a1 * e + b1 * f + c1 * g + d1 * h; o[k + '2'] = a2 * e + b2 * f + c2 * g + d2 * h; }
    const hl = Math.hypot(o.x1, o.z1) || 1e-6; o.k = (o.x1 * o.z2 - o.z1 * o.x2) / hl ** 3; raw.push(o);
  }
  let len = 0; raw.forEach((o, i) => { o.s = len; const m = raw[(i + 1) % raw.length]; len += Math.hypot(m.x - o.x, m.y - o.y, m.z - o.z); });
  return { raw, len, SUB };
}
// What each world adds to a built track, on top of its shape
export const WORLDS = {
  rust: {}, cinder: {}, glass: {},
  hull: { mag: 1, sparse: 1.7, rocks: 0, arches: false }, void: { mag: 1, sparse: 1.7, rocks: 0, arches: false }, city: { mag: 1, rocks: 0, arches: false, draft: 1 },
  maw: { mag: 1, rocks: 0, arches: false, tube: 16 }, sea: { flat: 1, arches: false, sea: [[5.2, 175, -5, 42], [1.8, 98, 42, 32], [0.6, 46, 70, 25]] },
  wild: { rocks: 0, arches: false, sparse: 1.3 }, comet: { mag: 1, arches: false, sparse: 1.3 }, deep: { deep: 1 }, cloud: { mag: 1, rocks: 0, arches: false, sparse: 1.4 }, forge: { rocks: 0, arches: false, sparse: 1.3 },
  snow: { rocks: 0, balls: 1, bank: 0.55, arches: false, sparse: 1.6, plunge: 1 }, bowl: { rocks: 0, arches: false, sparse: 1.8, draft: 1, wear: 1 },
};
// the pieces each world can hold
const RACE = ['boost', 'item'], ROCKY = ['gap', 'drop', 'hop', 'tun', 'cut', 'rock', ...RACE], STUNT = ['loop', 'roll', 'gap', 'drop', 'hop', 'tun', 'open', 'door', 'laser', 'slide', ...RACE], SPACE = ['hole', 'alien', ...STUNT];
export const PARTS = { rust: ROCKY, cinder: ROCKY, glass: ROCKY, hull: SPACE, void: SPACE, city: STUNT, maw: ['valve', 'cell', 'nerve', ...RACE], sea: ['spout', 'rock', ...RACE], wild: ['snap', 'cap', 'cell', 'gap', 'drop', 'hop', 'tun', ...RACE], comet: ['crumb', 'bridge', 'vent', 'cell', 'gap', 'drop', 'hop', 'loop', 'open', 'rock', ...RACE], deep: ['current', 'vent', 'cell', 'alien', ...ROCKY], cloud: ['glide', 'vent', 'open', 'loop', 'roll', 'gap', 'drop', 'hop', ...RACE], forge: ['press', 'pour', 'belt', 'door', 'laser', 'slide', 'loop', 'gap', 'drop', 'hop', 'tun', 'open', ...RACE], snow: ['poles', 'gap', 'drop', 'hop', ...RACE], bowl: ['loop', 'gap', 'drop', 'hop', 'door', 'laser', 'slide', ...RACE] };
const smooth5 = t => { t = Math.min(1, Math.max(0, t)); return t * t * t * (t * (t * 6 - 15) + 10); };
// Everything placed on a built track sits at u: how many points along it is, so 3.5 is halfway from
// point 3 to point 4. That way it rides along when the track is pulled about.
function fromPoints(def) {
  const { raw, len } = spline(def.points), M = raw.length, SUB = 48, NP = def.points.length, win = Math.max(1, Math.round(26 / (len / M))), bits = def.bits || [], cv = def.tube ? 1 / def.tube : 0;
  const iu = u => ((Math.round(u * SUB) % M) + M) % M, on = (l, u) => l.some(b => { const e = b.e < b.u ? b.e + NP : b.e; return (u >= b.u && u <= e) || (u + NP >= b.u && u + NP <= e); }), tuns = bits.filter(b => b.k === 'tun'), opens = bits.filter(b => b.k === 'open');
  const bank = raw.map(o => { const a = Math.max(-16, Math.min(16, o.k * 2300)); return (a * (1 - o.bm) + o.bs) * D * (def.flat || def.tube ? 0 : 1); });
  // the plain ribbon: where it goes and which way is up
  let P = raw.map((o, i) => { let b = 0; for (let j = -win; j <= win; j++) b += bank[(i + j + M) % M]; b /= win * 2 + 1; const T = norm([o.x1, o.y1, o.z1]), h = Math.hypot(T[0], T[2]) || 1, B = [-T[2] / h, 0, T[0] / h]; return { p: [o.x, def.flat ? 0 : o.y, o.z], T, N: rot(cross(B, T), T, b), s: o.s, w: def.tube ? def.tube * 2.56 : Math.max(9, Math.min(19, o.w || 14)), tun: on(tuns, o.u) ? 1 : 0, open: on(opens, o.u) ? 1 : 0, loop: 0, cork: 0, i }; });
  // corkscrews and half twists roll the track about its own line. A half twist leaves it upside down until the next one
  const R = bits.filter(b => b.k === 'roll').map(b => ({ s: raw[iu(b.u)].s, L: b.L || 380, a: (b.deg === 180 ? 180 : 360) * (b.d < 0 ? -1 : 1) * D })), twist = Math.abs(Math.round(R.reduce((a, r) => a + r.a, 0) / Math.PI)) % 2;
  if (R.length) for (const q of P) { let a = 0; for (const r of R) { const g = d => ss(-r.L / 2, r.L / 2, d); a += r.a * (g(q.s - r.s) + g(q.s + len - r.s) - 1 + g(q.s - len - r.s)); const d = Math.abs(q.s - r.s); if (Math.min(d, len - d) < r.L / 2) q.cork = 1; } q.N = rot(q.N, q.T, a); }
  // loops: the road bends aside a little, goes over, and comes down next to itself
  const loops = bits.filter(b => b.k === 'loop').map(b => ({ b, s: raw[iu(b.u)].s })).sort((a, b) => a.s - b.s), marks = [];
  if (loops.length) {
    const at = s => { s = ((s % len) + len) % len; let a = 0, z = M - 1; while (a < z) { const m = (a + z + 1) >> 1; if (P[m].s <= s) a = m; else z = m - 1; } const A = P[a], B = P[(a + 1) % M], f = (s - A.s) / Math.max(1e-6, (a + 1 < M ? B.s : len) - A.s), mx = (u, v) => u.map((q, i) => q + (v[i] - q) * f); return { p: mx(A.p, B.p), T: norm(mx(A.T, B.T)), N: norm(mx(A.N, B.N)), w: A.w }; };
    const made = loops.map(({ b, s }) => {
      const R = b.r || 70, L = 6.28318 * R, n = Math.round(L / 2.4), side = b.d < 0 ? -1 : 1; let f = 10, res = null;
      const c = at(s), lean = Math.asin(Math.min(0.4, (c.w * 2 + 8) / 0.6 / L)) * side;
      for (let it = 0; it < 5; it++) { const A = at(s - f / 2), B = at(s + f / 2), pts = []; let p = [0, 0, 0]; const fr = t => { const mx = (u, v) => norm(u.map((q, i) => q + (v[i] - q) * t)), T = mx(A.T, B.T), N = mx(A.N, B.N), X = norm(cross(T, N)), k = norm([0, 1, 2].map(i => X[i] * Math.cos(lean) + T[i] * Math.sin(lean))), an = Math.PI * 2 * ease(t, 0.35); return { T: rot(T, k, an), N: rot(N, k, an) }; }; for (let i = 0; i < n; i++) { const q = fr(i / n), m = fr((i + 0.5) / n); pts.push({ p, T: q.T, N: q.N }); p = p.map((v, j) => v + m.T[j] * L / n); } res = { A, B, pts, d: p }; f = Math.max(2, dot(p, c.T)); }
      const off = [0, 1, 2].map(i => res.d[i] - (res.B.p[i] - res.A.p[i])); return { s, f, off, res, L, n, b, w: c.w };
    });
    const EASE = 170, out = []; let k = 0;
    const push = q => { // sideways room for the loops nearby
      let p = q.p; for (const m of made) { let d = q.s - m.s; if (d > len / 2) d -= len; if (d < -len / 2) d += len; const h = m.f / 2; if (Math.abs(d) < h + EASE) { const e = (d < 0 ? -0.5 : 0.5) * smooth5(1 - (Math.abs(d) - h) / EASE); p = p.map((v, i) => v + m.off[i] * e); } } return { ...q, p }; };
    for (const q of P) { while (k < made.length && q.s > made[k].s - made[k].f / 2) { const m = made[k++], a = out.length, st = m.res.A.p.map((v, i) => v - m.off[i] / 2), base = P[Math.min(M - 1, Math.max(0, q.i - 1))]; m.res.pts.forEach(z => out.push({ ...base, p: z.p.map((v, i) => v + st[i]), N: z.N, loop: 1, tun: 0, u0: m.b.u })); marks.push({ a, n: m.n, b: m.b }); } if (made.some(m => Math.abs(q.s - m.s) < m.f / 2 + 0.5)) continue; out.push(push(q)); }
    P = out;
  }
  // measure again, now that everything is in its final place
  const n = P.length; let s = 0; P.forEach((q, i) => { q.s = s; const z = P[(i + 1) % n].p; s += Math.hypot(z[0] - q.p[0], z[1] - q.p[1], z[2] - q.p[2]); }); P.forEach((q, i) => { const a = P[(i - 1 + n) % n].p, b = P[(i + 1) % n].p; q.T = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); q.cv = cv; });
  // where each part of the spline ended up
  const S = new Float64Array(M).fill(-1); P.forEach(q => { if (!q.loop) S[q.i] = q.s; }); for (let i = 0; i < M; i++) if (S[i] < 0) { let a = i, b = i; while (S[(a + M) % M] < 0 && i - a < M) a--; while (S[b % M] < 0 && b - i < M) b++; const A = S[(a + M) % M], B = S[b % M]; S[i] = B >= A ? (A + B) / 2 : A; }
  return { out: P, end: [0, 0, 0], len: s, raw, S, twist, loops: marks.map(m => ({ b: m.b, a: P[m.a].s, e: P[(m.a + m.n) % n].s || s })) };
}

// Rolling waves, the same on every phone because they depend only on where and when.
// The water's shader repeats this sum, so keep the two in step.
export class Sea {
  constructor(l) { this.w = l.map(([A, len, deg, v]) => { const k = 6.28318 / len, a = deg * D; return [A, k * Math.sin(a), k * -Math.cos(a), k * v]; }); this.k = 1; }
  at(x, z, t) { let h = 0; for (const [A, a, b, o] of this.w) h += A * Math.sin(a * x + b * z - o * t); return h * this.k; }
}
// what a gate leaves open at time t: a gap around c, hw either side. A laser gate gives its beams instead
export function gateAt(g, t, w, o = {}) {
  const a = (t / g.P + g.p) * 6.28318; o.beams = null; if (!BLOCK[g.type]) o.slabs = null;
  if (g.type === 'laser') { const n = g.n || 2; o.beams = [...Array(n)].map((_, i) => (w - 1.5) * Math.sin(a + i * 6.28318 / n * 0.8) * (i % 2 ? 0.75 : 1)); o.c = 0; o.hw = w; }
  else if (g.type === 'door') { const q = 0.5 + 0.5 * Math.sin(a), e = q * q * (3 - 2 * q); o.c = 0; o.hw = w * 0.26 + w * 0.8 * e; }
  else if (BLOCK[g.type]) slabs(g, t, w, o);
  else { o.hw = g.hw || 6.5; o.c = Math.max(0, w - o.hw + 1) * Math.sin(a); }
  return o;
}
// Crushers, snapping plants and molten pours: several things side by side, each to its own beat.
// Every one has a middle c, a half width hw, and k, from 0 when it is clear to 1 when it is shut
// Then the bigger things: a pendulum swinging across, giant feet coming down in turn, a worm that leaps the road, a train
// crossing it, and bars that jump up from the floor
// And the tyrant: two feet that never come down in the same place twice (rex), and jaws that come down in front of them (bite)
export const BLOCK = { press: 1, snap: 1, pour: 1, swing: 1, stomp: 1, worm: 1, cross: 1, bar: 1, swell: 1, rex: 1, bite: 1 }, BITE = 44;
export const dice = v => { const h = Math.sin(v * 127.1 + 11.7) * 43758.5453; return h - Math.floor(h); };
const beat = (f, down, hold, up) => (f < down ? f / down : f < hold ? 1 : f < hold + up ? 1 - (f - hold) / up : 0);
// where the tyrant's hips have wandered to, half a stride at a time, and where each foot comes down because of it
const roam = (g, u, w) => w * 0.42 * (0.60 * Math.sin(u * 1.37 + g.sd * 5.1) + 0.40 * Math.sin(u * 3.3 + g.sd * 2.3)), print = (g, i, k, w) => (i ? 1 : -1) * (5.9 + 1.9 * dice(k * 3 + i * 7 + g.sd * 11)) + roam(g, k - i * 0.5 + 0.25, w), soft = s => s * s * (3 - 2 * s);
function tyrant(g, t, w, o) {
  const l = o.slabs || (o.slabs = []), tt = t / g.P + g.p; o.c = 0; o.hw = w;
  if (g.type === 'rex') { l.length = 2; for (let i = 0; i < 2; i++) { const q = l[i] || (l[i] = {}), u = tt + i * 0.5, k = Math.floor(u), f = u - k, a = print(g, i, k, w), b = print(g, i, k + 1, w), s = Math.max(0, (f - 0.58) / 0.42); q.f = f; q.hw = 3.1; q.sw = s; q.to = b; q.up = Math.sin(Math.PI * Math.min(1, s * 1.02)) ** 0.75; q.c = a + (b - a) * soft(Math.min(1, s * 1.15)); q.k = s <= 0 ? 1 : s < 0.06 ? 1 - s / 0.06 : s > 0.93 ? (s - 0.93) / 0.07 : 0; } o.x = (l[0].c + l[1].c) / 2; return; }
  // the jaws: a look, the head goes up and back, and down it comes. When, where, and whether it means it, change every time
  l.length = 1; const q = l[0] || (l[0] = {}), u = t / (g.P * 1.06) + g.p * 1.7, n = Math.floor(u), f = u - n, h = dice(n * 1.31 + g.sd * 17), a = 0.34 + 0.22 * dice(n * 2.7 + g.sd * 5), T = f * g.P * 1.06, A = a * g.P * 1.06; q.f = f; q.hw = 3.9; q.c = (h * 2 - 1) * w * 0.66; q.bluff = dice(n * 4.1 + g.sd * 3) < 0.22 ? 1 : 0;
  const d = T - A; q.rear = d < -0.95 ? 0 : d < -0.25 ? soft((d + 0.95) / 0.7) : d < 0 ? 1 - soft((d + 0.25) / 0.25) * 0.75 : Math.max(0, 0.25 - d * 2); const end = 0.62; q.lunge = d < -0.25 ? 0 : d < 0 ? soft((d + 0.25) / 0.25) : d < end ? 1 : Math.max(0, 1 - soft(Math.min(1, (d - end) / 0.75))); if (q.bluff) q.lunge *= 0.45; q.jaw = d < -0.95 ? 0.25 : d < 0.05 ? 0.25 + 0.75 * soft(Math.min(1, (d + 0.95) / 0.5)) : d < 0.13 ? 1 - (d - 0.05) / 0.08 : d < end ? 0 : 0.25 * Math.min(1, d - end); q.warn = q.bluff ? 0 : d < -0.95 ? 0 : d < 0 ? 0.35 + 0.65 * (d + 0.95) / 0.95 : d < end ? 1 : Math.max(0, 1 - (d - end) * 4); q.k = q.bluff ? 0 : d < -0.06 ? 0 : d < 0 ? (d + 0.06) / 0.06 : d < end ? 1 : Math.max(0, 1 - (d - end) / 0.12);
}
function slabs(g, t, w, o) {
  if (g.type === 'rex' || g.type === 'bite') { tyrant(g, t, w, o); return; }
  const n = g.n || 3, press = g.type === 'press', l = o.slabs || (o.slabs = []); l.length = n; o.c = 0; o.hw = w;
  const T = g.type; if (T === 'swing' || T === 'stomp' || T === 'worm' || T === 'cross') {
    const tt = t / g.P + g.p, N = Math.floor(tt), F = tt - N, m = T === 'swing' ? g.n || 1 : T === 'cross' ? 1 : 2; l.length = m; for (let i = 0; i < m; i++) {
      const q = l[i] || (l[i] = {}); if (T === 'swing') { const a = tt * 6.28318 + i * 6.28318 / m; q.hw = g.hw || 2.7; q.c = (w + 1.5) * Math.sin(a); q.v = Math.cos(a); q.k = 1; q.f = F; }
      else if (T === 'stomp') { const u = tt + i * 0.5, k = Math.floor(u); q.f = u - k; q.hw = 3.3; q.c = (i ? 1 : -1) * (w * 0.36 + 3.2 + 2.2 * dice(k + i * 7 + g.id * 3)); q.k = beat(q.f, 0.07, 0.52, 0.14); }
      else if (T === 'worm') { const d = dice(N + g.id * 5) < 0.5 ? -1 : 1, a = 0.40 + 0.22 * dice(N + 0.5 + g.id); q.d = d; q.f = F; q.hw = 3; q.c = (i ? -d : d) * w * (i ? 1.02 - a : a) * 1.05; { const a = i ? 0.47 : 0.34, z = i ? 0.80 : 0.66; q.k = F < a ? 0 : F < a + 0.03 ? (F - a) / 0.03 : F < z ? 1 : F < z + 0.03 ? 1 - (F - z) / 0.03 : 0; } }
      else { const d = N & 1 ? 1 : -1, u = (F - 0.30) / 0.44, W = w + 34; q.d = d; q.f = F; q.hw = g.hw || 13; q.k = u > 0 && u < 1 ? 1 : 0; q.c = d * (-W + 2 * W * Math.min(1, Math.max(0, u))); }
    } return; }
  // something that breathes in and out. With two of them, one is always small while the other is big
  if (T === 'swell') { const m = g.n || 1; l.length = m; for (let i = 0; i < m; i++) { const q = l[i] || (l[i] = {}), f = (t / g.P + g.p + i / m + 100) % 1; q.f = f; q.z = (0.5 - 0.5 * Math.cos(f * 6.28318)) ** 1.25; q.v = Math.sin(f * 6.28318); q.c = m > 1 ? (i ? 1 : -1) * w * 0.5 : (g.x || 0) * w; q.hw = 1.5 + ((g.hw || w * (m > 1 ? 0.44 : 0.62)) - 1.5) * q.z; q.k = 1; } return; }
  if (T === 'bar') l.length = g.n || 6;
  for (let i = 0; i < l.length; i++) {
    const q = l[i] || (l[i] = {}), f = (t / g.P + g.p + (i * (g.step || 0.38)) % 1 + 100) % 1; q.f = f;
    if (T === 'bar') { q.hw = w / l.length; q.c = -w + (i + 0.5) * 2 * w / l.length; q.k = beat(f, 0.09, 0.44, 0.22); } else if (press) { q.hw = w / n; q.c = -w + (i + 0.5) * 2 * w / n; q.k = beat(f, 0.05, 0.42, 0.16); }
    else { q.hw = g.type === 'snap' ? Math.min(5, w / n - 1.6) : 2.7; q.c = (n > 1 ? (i / (n - 1) * 2 - 1) * (w - q.hw - 1.5) : 0); q.k = g.type === 'snap' ? beat(f, 0.06, 0.44, 0.14) : beat(f, 0.07, 0.46, 0.09); }
  }
}

export class Track {
  constructor(def) {
    this.def = def;
    if (def.points) {
      const W = WORLDS[def.theme] || {}, ok = PARTS[def.theme] || ROCKY, bits = (def.bits || []).map((b, i) => ({ ...b, i })).filter(b => ok.includes(b.k)), d = this.def = def = { ...W, ...def, bits, ...(W.rocks === 0 ? { rocks: 0 } : {}), ...(W.arches === false ? { arches: false } : {}), pit: def.pit || [-250, -104] };
      if (d.theme === 'city' && d.cars !== 0) d.traffic = { n: 10 + Math.round((d.cars ?? 1) * 20), v: 46 }; if ((d.theme === 'sea' || d.theme === 'cloud') && d.storm !== 0) d.storm = 1; if (d.theme === 'cloud' && d.storm) d.gusts = { P: 9, a: 24 }; if (d.theme === 'snow' && d.rocks === 0 && def.balls === 0) d.balls = 0;
      const f = fromPoints(d); this.raw = f.raw; this.S = f.S; this.twist = f.twist; this.loopAt = f.loops; this.sample(f.out, f.end, f.len, f.out[0].p);
      if (d.theme === 'bowl') { let a = 0; for (let i = 0; i < this.n; i++) a += this.k[i]; d.pitSide = a < 0 ? -1 : 1; }
      const put = b => ({ ...b, s: this.sOf(b.u) }), of = (...k) => bits.filter(b => k.includes(b.k)).map(put);
      d.cells = of('cell', 'spout').map(b => ({ s: b.s, n: 1, gap: 0, kind: b.k === 'spout' ? 'spout' : undefined, r: b.k === 'spout' ? 3.6 : 2.8 })); d.nerves = of('nerve').map((b, i) => ({ s: b.s, n: 9, turn: 0.55 * (b.d < 0 ? -1 : 1), p: i * 1.1 })); d.own = of('boost', 'item', 'rock'); d.aliens = of('alien').map(b => ({ s: b.s, P: b.P || 6 })); const holes = of('hole');
      this.holes = holes.map(b => { const w = this.scalar(this.w, b.s) - 4.6; return { s: b.s, x: Math.max(-w, Math.min(w, b.x ?? 9)), far: b.far || 280, bit: b }; });
      this.buildSplits(d); this.buildJumps(d); this.gates = of('door', 'laser', 'slide', 'valve', 'press', 'snap', 'pour').sort((a, b) => a.s - b.s).map((b, i) => ({ P: b.P || 5, p: i * 0.37, type: b.k, n: b.n || (BLOCK[b.k] ? 3 : 2), hw: b.k === 'valve' ? 14 : undefined, id: i, s: b.s, bit: b }));
      d.flows = of('belt', 'current').map(b => ({ s: b.s, x: b.x || 0, L: b.L || 170, v: (b.d < 0 ? -1 : 1) * 26, a: b.k === 'current' ? 5 : 0, hw: b.k === 'current' ? 5 : 4.6, kind: b.k, bit: b })); d.crumbs = of('crumb').map(b => ({ s: b.s, L: 40, c: b.side < 0 ? [0, 3] : b.side > 0 ? [3, 6] : [2, 4], T: b.T || 1, bit: b })); d.vents = of('vent').map(b => ({ s: b.s, x: b.x || 0, P: b.P || 4, bit: b })); d.caps = of('cap').map(b => ({ s: b.s, x: b.x || 0, bit: b })); this.buildMore(d);
      this.slalom = []; let id = 0; for (const b of of('poles')) { const e = this.sOf(b.e), L = this.wrap(e - b.s); for (let q = 0; q <= L; q += 92) { const s = this.wrap(b.s + q); if (this.nearJump(s, 10, 95) || this.scalar(this.loop, s)) continue; const w = this.scalar(this.w, s); this.slalom.push({ id, s, x: (id % 2 ? 1 : -1) * w * (0.36 + 0.16 * Math.sin(id * 1.7)) }); id++; } } this.slalom.sort((a, b) => a.s - b.s).forEach((q, i) => { q.id = i; }); this.buildPit(d);
      return;
    }
    const segs = def.segs.map(s => ({ ...s }));
    // minimum-change solve: nudge every straight a little until the lap closes
    const free = segs.map((g, i) => [i, 'L']).filter(([i]) => !segs[i].y && !segs[i].loop && !segs[i].cork);
    free.push([def.lift, 'p']);
    for (let it = 0; it < 20; it++) {
      const e0 = integrate(segs).end;
      if (Math.hypot(...e0) < 0.02) break;
      const J = free.map(([i, k]) => {
        const d = k === 'L' ? 1 : 0.1;
        segs[i][k] += d;
        const e1 = integrate(segs).end;
        segs[i][k] -= d;
        return e1.map((v, r) => (v - e0[r]) / d * (k === 'L' ? 1 : 0.06));
      });
      const A = [0, 1, 2].map(r => [0, 1, 2].map(c => J.reduce((t, j) => t + j[r] * j[c], r === c ? 1e-4 : 0)));
      const y = solve3(A, e0.map(v => -v));
      free.forEach(([i, k], c) => { segs[i][k] += (J[c][0] * y[0] + J[c][1] * y[1] + J[c][2] * y[2]) * (k === 'L' ? 1 : 0.06); });
    }
    this.segs = segs;
    const { out, end, len } = integrate(segs);
    this.sample(out, end, len, end); if (def.mk) this.standing();
    // how many ways there are to go on the lap that changes, 2 to 4, with a stop half way up between 2 and 3. It folds flat again before the line
    if (def.dims) { const S = this.place(def.dims).map(d => d.s), [side, iso, up, fold, four, five, none] = S; this.dimAt = { side, iso, up, fold, four, five, none };
      this.dim = s => { s = this.wrap(s); return 2 + 0.5 * ss(iso, iso + 130, s) + 0.5 * ss(up, up + 140, s) + ss(four, four + 220, s) - 2 * ss(none, none + 200, s); };
      // the same as it is shown and heard: five near the end, then everything shrinks to nothing, to a line, and spreads out to two again
      this.span = s => { s = this.wrap(s); return s < none ? this.dim(s) + ss(five, five + 160, s) : 5 - 5 * ss(none, none + 180, s) + ss(none + 240, none + 330, s) + ss(none + 370, none + 470, s); };
      // how it is looked at: 0 from above, 1 from the side, 2 from a corner. free: how far that has given way to the camera behind your ship
      this.look = s => { s = this.wrap(s); return s > none ? 0 : ss(side, side + 170, s) + ss(iso, iso + 150, s); }; this.free = s => { s = this.wrap(s); return ss(up, up + 140, s) - ss(none, none + 200, s); };
      // how far the camera hangs back, so that all six of you are in the picture
      this.back = s => { s = this.wrap(s); return ss(five + 20, five + 200, s) * (1 - ss(none - 40, none + 130, s)); };
      // which part of the lap this is, 0 to 8: nothing, a line, flat, on edge, half way, solid, folded, four, five
      this.part = s => { s = this.wrap(s); return s < side + 60 ? 2 : s < iso + 50 ? 3 : s < up + 60 ? 4 : s < fold + 160 ? 5 : s < four + 100 ? 6 : s < five + 60 ? 7 : s < none + 130 ? 8 : s < none + 270 ? 0 : s < none + 410 ? 1 : 2; }; }
    if (def.dims) { let at = 0; for (const g of this.segs) { if (g.loop) { const k = this.length / this.segs.reduce((a, q) => a + q.L, 0), a = at * k, L = g.L * k, p = this.frame(a).p.slice(), e = this.frame(a + L).p, m = this.frame(a + L / 2).p; this.hoop = { a, L, H: m[1] - p[1], p: [(p[0] + e[0]) / 2, p[1], (p[2] + e[2]) / 2] }; break; } at += g.L; } } // the loop you see from the side
    // how big you are, as so many steps up or down: 0 is a speck in a drop of water, 1 is in the grass, 2 is life size, 3 is over a city, 4 is among the planets
    if (def.scale) { const l = this.sizeAt = this.place(def.scale); this.size = s => { s = this.wrap(s); let z = 2; for (const q of l) z += (q.z - z) * ss(q.s, q.s + q.L, s); return z; }; this.nextSize = s => { s = this.wrap(s); let z = 2; for (const q of l) if (s > q.s + q.L * 0.55) z = q.z; return z; }; }
    // stretches where the road itself breathes. The widths are put right before every step, from the race clock alone
    if (def.pulse) { this.w0 = Float32Array.from(this.w); this.pulse = this.place(def.pulse); this.beat = t => { for (const q of this.pulse) { const a = Math.floor(q.s / this.ds), n = Math.ceil(q.L / this.ds), k = q.a * (0.5 - 0.5 * Math.cos(t / q.P * 6.28318)); for (let j = 0; j <= n; j++) { const i = (a + j) % this.n, d = j * this.ds; this.w[i] = this.w0[i] * (1 - k * ss(0, 70, d) * ss(0, 70, q.L - d)); } } }; }
    this.buildSplits(def); this.buildJumps(def); this.buildGates(def); this.buildSlalom(def); this.buildMore(def); this.buildPit(def);
  }
  // distance round the lap of a place on the builder's points, and the other way about
  sOf(u) { const M = this.S.length, q = ((u * 48 % M) + M) % M, i = Math.floor(q), a = this.S[i], b = this.S[(i + 1) % M]; return b >= a && b - a < 40 ? a + (b - a) * (q - i) : a; }
  uOf(s) { s = this.wrap(s); const S = this.S; let a = 0, z = S.length - 1; while (a < z) { const m = (a + z + 1) >> 1; if (S[m] <= s) a = m; else z = m - 1; } return a / 48; }
  sample(out, end, len, last) {
    this.residual = Math.hypot(...end);
    const N = this.n = Math.round(len / 2);
    this.length = len; this.ds = len / N;
    const F = () => new Float32Array(N * 3), G = () => new Float32Array(N);
    Object.assign(this, { P: F(), T: F(), U: F(), R: F(), k: G(), kn: G(), w: G(), tun: G(), loop: G(), cork: G(), open: G(), cv: G(), ty: G() });
    let j = 0;
    for (let i = 0; i < N; i++) {
      const s = i * this.ds;
      while (j < out.length - 1 && out[j + 1].s <= s) j++;
      const a = out[j], b = out[(j + 1) % out.length], sb = j + 1 < out.length ? out[j + 1].s : len, f = (s - a.s) / (sb - a.s);
      const mix = (u, v) => [0, 1, 2].map(q => u[q] + (v[q] - u[q]) * f);
      const bp = j + 1 < out.length ? b.p : last;
      const p = mix(a.p, bp).map((v, q) => v - end[q] * (s / len));
      const T = norm(mix(a.T, b.T)); let U = mix(a.N, b.N);
      const R = norm(cross(T, U)); U = cross(R, T);
      this.P.set(p, i * 3); this.T.set(T, i * 3); this.U.set(U, i * 3); this.R.set(R, i * 3); this.ty[i] = T[1];
      this.w[i] = a.w + ((j + 1 < out.length ? b.w : out[0].w) - a.w) * f;
      this.tun[i] = a.tun; this.loop[i] = a.loop; this.cork[i] = a.cork; this.open[i] = a.open || 0; this.cv[i] = (a.cv || 0) + (((j + 1 < out.length ? b : out[0]).cv || 0) - (a.cv || 0)) * f;
    }
    const k = G(), kn = G(), at = (A, i) => { i = ((i % N) + N) % N * 3; return [A[i], A[i + 1], A[i + 2]]; };
    for (let i = 0; i < N; i++) {
      const a = at(this.T, i - 1), b = at(this.T, i + 1), d = [0, 1, 2].map(q => (b[q] - a[q]) / (2 * this.ds));
      k[i] = dot(d, at(this.R, i)); kn[i] = dot(d, at(this.U, i));
    }
    for (let i = 0; i < N; i++) {
      let a = 0, b = 0;
      for (let q = -4; q <= 4; q++) { const m = (i + q + N) % N; a += k[m]; b += kn[m]; }
      this.k[i] = a / 9; this.kn[i] = b / 9;
    }
    this.round = this.cv.some(v => v > 0); this.now = 0; this.sea = this.def.sea ? new Sea(this.def.sea) : null;
    this._f = { p: [0, 0, 0], t: [0, 0, 0], u: [0, 0, 0], r: [0, 0, 0] };
  }
  // where the road leaves the ground for a loop or a twist. The land under it runs straight from one foot to the other, and is wide enough
  // there for both: each side gets an apron, extra flat ground beside the road, for looks only
  standing() {
    const N = this.n, on = i => this.loop[(i + N) % N] > 0 || this.cork[(i + N) % N] > 0, V = (A, i) => { i = ((i % N) + N) % N * 3; return [A[i], A[i + 1], A[i + 2]]; }; this.airs = []; this.apron = [new Float32Array(N), new Float32Array(N)]; this.gone = new Float32Array(N + 1); const slack = new Float32Array(N);
    for (let i = 0; i < N; i++) if (on(i) && !on(i - 1)) {
      let e = i; while (on(e)) e++; const a = i - 1, b = e, d = V(this.P, b).map((v, k) => v - V(this.P, a)[k]), r = V(this.R, a), t = V(this.T, a), side = dot(d, r), loop = this.loop[i] > 0, w = Math.abs(side), go = Math.hypot(d[0], d[2]); this.airs.push({ a: a * this.ds, b: b * this.ds, ia: a, ib: b, side, go, loop, p: V(this.P, a), d, r, t });
      for (let k = a + 1; k < b; k++) slack[k % N] = this.ds * (1 - Math.min(1, go / ((b - a) * this.ds))); if (w < 6) continue; const m = Math.ceil(110 / this.ds), A = side > 0 ? 1 : 0;
      for (let k = 0; k <= m; k++) { const f = w * (1 - ss(0.35, 1, k / m)); this.apron[A][(a - k + N) % N] = f; this.apron[1 - A][(b + k) % N] = f; } for (let k = a + 1; k < b; k++) { const f = (k - a) / (b - a); this.apron[A][k % N] = w * (1 - f); this.apron[1 - A][k % N] = w * f; }
    }
    for (let i = 0, g = 0; i <= N; i++) { this.gone[i] = g; g += slack[i % N]; }
  }
  // the lie of the land at s: the road's own frame or, under a loop, the straight line between its feet
  base(s, o = this._f) { const q = this.airs && this.airs.find(q => (s = this.wrap(s)) > q.a && s < q.b); if (!q) return this.frame(s, o); const f = (s - q.a) / (q.b - q.a); for (let c = 0; c < 3; c++) { o.p[c] = q.p[c] + q.d[c] * f; o.r[c] = q.r[c]; o.t[c] = q.t[c]; o.u[c] = c === 1 ? 1 : 0; } return o; }
  turf(s, x, out) { if (!this.airs || !this.aloft(s)) return this.point(s, x, 0, out); const f = this.base(s); return out.set(f.p[0] + f.r[0] * x, f.p[1], f.p[2] + f.r[2] * x); }
  // is this part of the lap off the ground, or within some metres of it?
  aloft(s, pad = 0) { s = this.wrap(s); return this.airs.some(q => s > q.a - pad && s < q.b + pad); }
  buildSplits(def) {
    const N = this.n, G = () => new Float32Array(N);
    // side extensions, indexed [left, right]: gap = rock island width, cw = lane width, el = lane height
    this.ext = [0, 1].map(() => ({ gap: G(), cw: G(), el: G() })); this.splits = [];
    let list;
    if (this.segs) { let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at; list = (def.splits || []).map(d => { const g = this.segs[d.seg]; return { ...d, from: st[d.seg] * k, to: (st[d.seg] + g.L) * k, right: g.y > 0 }; }); }
    else list = (def.bits || []).filter(b => b.k === 'cut').map(b => this.bend(b));
    for (const d of list) {
      const a = d.from - 215, b = d.to + 150, len = b - a, side = d.right ? 1 : 0, E = this.ext[side], lw = d.w || 13;
      this.splits.push({ turn: d.turn, peak: d.peak, bit: d.bit, a, b, side, sg: side ? 1 : -1, tun: d.tun ? [a + 270, b - 230] : null, gapA: a + 95, gapB: b - 60 });
      for (let i = 0; i < N; i++) {
        const q = this.wrap(i * this.ds - a); if (q > len) continue; const o = len - q;
        E.cw[i] = lw * Math.min(ss(0, 80, q), ss(0, 70, o)); E.gap[i] = 21 * Math.min(ss(80, 250, q), ss(50, 200, o)); E.el[i] = (d.elev || 0) * Math.min(ss(170, 270, q), ss(120, 220, o));
      }
    }
  }
  // jumps. Two kinds reshape the ground right across the canyon: a ramp over a chasm, and a long
  // climb to a cliff edge. The third, a kicker, is a small ramp standing on the track that you can miss.
  buildJumps(def) {
    let list; if (this.segs) { let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at; list = (def.jumps || []).map(j => ({ ...j, s: (st[j.seg] + j.at) * k })); }
    else list = (def.bits || []).filter(b => JUMPS.includes(b.k)).map(b => ({ type: b.k, s: this.sOf(b.u), x: b.x || 0, len: b.len, from: b.T, bit: b }));
    this.jumps = []; this.hops = []; const snap = s => Math.round(s / this.ds / 6) * 6 * this.ds;
    for (const j of list.sort((a, b) => a.s - b.s)) {
      if (j.type === 'hop') { this.hops.push({ s: this.wrap(j.s), x: j.x || 0, hw: 4.4, L: 22, h: 3.4, T: 1.1, bit: j.bit, hop: 1 }); continue; }
      // a glide: a gap so wide you are flying. Everyone takes the same line through the air, however fast they go
      if (j.type === 'glide') { this.jumps.push({ s: snap(this.wrap(j.s)), L: 60, h: 9, gap: Math.round((j.len || 170) / this.ds) * this.ds, depth: 90, T: 0, glide: 1, H: 12, bit: j.bit }); continue; }
      // a bridge: a hump you drive over, until the middle of it goes. from is when that is, in laps
      if (j.type === 'bridge') { this.jumps.push({ s: snap(this.wrap(j.s)), L: 60, h: 6, gap: 24 * this.ds, depth: 40, T: 1.5, back: 64, from: j.from || 1, bit: j.bit }); continue; }
      const drop = j.type === 'drop';
      // the big ones, on the version II tracks: a ramp as tall as a house over a gap you could park a street in, or a cliff ten storeys high
      if (j.big) { this.jumps.push({ s: snap(this.wrap(j.s)), L: drop ? 210 : 96, h: drop ? 34 : 15, gap: drop ? 0 : Math.round((j.len || 130) / this.ds) * this.ds, depth: j.depth || 52, T: drop ? 2.5 : 2.9, most: 4.4, drop, big: 1, bit: j.bit }); continue; }
      this.jumps.push({ s: snap(this.wrap(j.s)), L: drop ? 150 : 50, h: drop ? 14 : 6.5, gap: drop ? 0 : 24 * this.ds, depth: 20, T: drop ? 1.55 : 1.45, drop, bit: j.bit });
    }
  }
  // things that open, shut or sweep across the track, worked out from the race clock alone
  buildGates(def) {
    this.gates = []; if (!this.segs || !def.gates) return; let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at;
    this.gates = def.gates.map((g, i) => ({ P: 5, p: i * 0.37, ...g, id: i, s: this.wrap((st[g.seg] + g.at) * k) })).flatMap(g => g.type === 'rex' ? [{ ...g, sd: g.id + 1 }, { ...g, type: 'bite', sd: g.id + 1, id: def.gates.length + g.id, s: this.wrap(g.s - BITE) }] : [g]).sort((a, b) => a.s - b.s);
  }
  // where along the lap a list of things begins, given as metres into one of the segments
  place(l) { const at = []; let a = 0; for (const g of this.segs || []) { at.push(a); a += g.L; } return (l || []).map(c => ({ ...c, s: c.s !== undefined ? c.s : this.wrap((at[c.seg] + c.at) * this.length / a) })); }
  // belts and currents, slabs of road that fall away, and wind. All of it runs off the race clock, so it is the same for everyone
  buildMore(def) {
    this.pace = this.length / 120;
    this.flows = this.place(def.flows).map((f, i) => ({ L: 170, x: 0, hw: 4.6, v: 26, a: 0, p: i * 1.7, ...f, id: i }));
    this.crumbs = this.place(def.crumbs).map((c, i) => { const w = this.scalar(this.w, c.s), [a, b] = c.c || [0, 3]; return { ...c, id: i, L: c.L || 36, c: [a, b], x0: a ? (a / 3 - 1) * w : -99, x1: b < 6 ? (b / 3 - 1) * w : 99, w, T: c.T || 1 }; });
    this.vents = this.place(def.vents); this.caps = this.place(def.caps); this.walls = this.place(def.walls); this.bumps = this.place(def.bumps); this.bugs = this.place(def.bugs); this.wisps = this.place(def.wisps); this.sizes = this.place(def.sizes);
    // trails of things to pick up. y is how high, from the road or, over a jump, from the ground either side
    this.notes = []; for (const c of this.place(def.notes)) for (let i = 0; i < c.n; i++) { const s = this.wrap(c.s + i * (c.gap || 14)), w = this.scalar(this.w, s) - 2.6; this.notes.push({ s, x: Math.max(-w, Math.min(w, (c.x || 0) + (c.a || 0) * Math.sin(i * (c.turn || 0.5) + (c.p || 0)))), y: c.y ? c.y[Math.min(c.y.length - 1, i)] : 0, i, line: c }); } this.notes.sort((a, b) => a.s - b.s).forEach((q, i) => { q.id = i; });
  }
  // The pit lane: a road of its own that climbs off the outside of the track, runs beside it and comes back down further on. It takes the
  // longest clear stretch nearest the line. a and b are where it leaves and rejoins; q below is metres into it, k metres from its nearer end
  buildPit(def) {
    const L = this.length, D = 6, n = Math.floor(L / D), bad = new Uint8Array(n + 1), no = (a, b) => { for (let s = a; s <= b; s += D / 2) bad[Math.floor(this.wrap(s) / D)] = 1; }; this.pits = null; no(-88, 70);
    for (const j of this.jumps) no(j.s - j.L - 20, j.s + j.gap + (j.back || 0) + (j.big ? 260 : 130)); for (const h of this.hops) no(h.s - 34, h.s + 75); for (const g of this.gates) no(g.s - 26, g.s + 26); for (const c of this.splits) no(c.a - 24, c.b + 24); for (const c of this.crumbs) no(c.s - 24, c.s + c.L + 12); for (const f of this.flows) no(f.s - 10, f.s + f.L);
    for (const h of this.holes || (def.holes ? this.place(def.holes) : [])) no(h.s - 70, h.s + 40); for (const h of this.airs || []) no(h.a - 40, h.b + 40); for (const l of [this.vents, this.caps, this.walls, this.bumps, this.bugs, this.slalom]) for (const q of l) no(q.s - 26, q.s + 26); for (const c of this.place(def.cells)) no(c.s - 24, c.s + (c.n || 1) * (c.gap || 0) + 24); for (const c of this.place(def.aliens)) no(c.s - 24, c.s + 24);
    for (let s = 0; s < L; s += D) if (this.scalar(this.open, s) > 0.5) no(s, s + 120);
    for (let i = 0; i < n; i++) { const s = (i + 0.5) * D; if (this.scalar(this.loop, s) || this.scalar(this.cork, s) || this.scalar(this.tun, s) || this.scalar(this.open, s) > 0.5 || Math.abs(this.scalar(this.k, s)) > 0.0112 || Math.abs(this.scalar(this.kn, s)) > (def.points ? 0.004 : 0.006)) bad[i] = 1; }
    // on the outside of whatever bend it is on, so the quick way round never runs over it
    const side = a => { let k = 0; for (let s = a - 190; s < a + 60; s += 5) k += this.scalar(this.k, s) * 5; return k > 0.1 ? -1 : 1; }; for (const len of [330, 300, 270, 240, 210]) { let run = 0; const m = Math.ceil(len / D); for (let i = n - 1; i >= 0; i--) { run = bad[i] ? 0 : run + 1; if (run < m) continue; const a = i * D, sg = side(a), R = 85 * len / 330, hw = 3.7, H = this.round ? 4.6 : 5.6; let kh = 0; while (H * ss(8, R, kh) < 3.5) kh++; this.pits = { a, b: a + len, L: len, sg, out: this.round ? 0 : def.points && !def.id ? 0 : TIGHT.has(def.theme) ? 4.4 : 9.3, H, R, hw, kh, in: this.round ? 14 : 0 }; break; } if (this.pits) break; }
    if (this.pits && this.notes.length) { const keep = this.notes.filter(q => !this.pitBlocks(q.s, q.x)); if (keep.length !== this.notes.length) { keep.forEach((q, i) => { q.id = i; }); this.notes = keep; } }
  }
  // does something r metres wide standing here come up through the deck?
  byPit(x, z, r = 0) {
    const P = this.pits; if (!P) return false; if (!P.pts) { P.pts = []; for (let q = P.kh - 12; q <= P.L - P.kh + 12; q += 5) { const X = this.pitX(q), c = this.frame(P.a + q); P.pts.push([c.p[0] + c.r[0] * X, c.p[2] + c.r[2] * X]); } }
    const d = (P.hw + 0.6 + r) ** 2; return P.pts.some(p => (p[0] - x) ** 2 + (p[1] - z) ** 2 < d);
  }
  // metres into the pit lane at s, or -1 where there is none
  pitQ(s) { const P = this.pits; if (!P) return -1; const q = this.gap(P.a, s); return q >= 0 && q <= P.L ? q : -1; }
  pitH(q) { const P = this.pits; return P.H * ss(8, P.R, Math.min(q, P.L - q)); }
  // the middle of it, across the track
  pitX(q) { const P = this.pits, k = Math.min(q, P.L - q); return P.in ? P.in * P.sg : P.sg * (this.scalar(this.w, P.a + q) - P.hw - 0.4 + P.out * ss(P.kh - 5, P.R * 1.4, k)); }
  // how far out the track itself still goes beside the two ramps. soft is for computer pilots and traffic, who move over in good time
  pitEdge(s, soft) {
    const P = this.pits; if (!P) return 1e9; const q = this.gap(P.a, s), pad = soft ? 130 : 0; if (q < -pad || q > P.L + pad) return 1e9; const w = P.in ? P.in + P.hw : this.scalar(this.w, s), o = P.L - q, z = P.in ? P.in - P.hw - 1 : w - 2 * P.hw - 1.6, end = P.R * 1.4 + 20;
    if (o < end) return w + (z - w) * (o < 0 ? 1 - ss(0, 90, -o) : ss(end, P.kh + 6, o)); if (soft) return w + (z - w) * (q < 0 ? ss(-130, -40, q) : 1 - ss(P.kh, P.kh + 60, q)); return 1e9;
  }
  pitClear(s, x) { const P = this.pits; if (!P) return x; const e = this.pitEdge(s, 1), X = x * P.sg; return X > e && (!P.in || X < P.in + P.hw + 3) ? e * P.sg : x; }
  // is something lying at x in the way of the ramps?
  pitBlocks(s, x) { const P = this.pits; if (!P) return false; const X = x * P.sg, q = this.gap(P.a, s); return q > -20 && q < P.L + 20 && X > this.pitEdge(s, 1) - 1.5 && (!P.in || X < P.in + P.hw + 3); }
  // the belt or current under x, d metres into it at time t
  flowX(f, d, t) { return f.x + (f.a ? f.a * Math.sin(d * 0.022 - t * 0.55 + f.p) : 0); }
  flow(s, x, t) { for (const f of this.flows) { const d = this.gap(f.s, s); if (d > 0 && d < f.L && Math.abs(x - this.flowX(f, d, t)) < f.hw) return f; } return null; }
  // the slab that has fallen away from under this spot
  hole(s, x, t) { for (const c of this.crumbs) if (t > c.T * this.pace && x > c.x0 + 0.5 && x < c.x1 - 0.5) { const d = this.gap(c.s, s); if (d > 2 && d < c.L - 1) return c; } return null; }
  // wind across the track: it builds, holds and drops, then comes back from one side or the other
  gust(t) { const g = this.def.gusts; if (!g || t < 3) return 0; const T = t / g.P, n = Math.floor(T), f = T - n, h = Math.sin(n * 127.1 + 11.7) * 43758.5453; return (h - Math.floor(h) < 0.5 ? -1 : 1) * ss(0.3, 0.46, f) * (1 - ss(0.82, 0.98, f)) * g.a; }
  // slalom gates: swinging from side to side down the hill, each a gap between two poles
  buildSlalom(def) {
    this.slalom = []; if (!this.segs || !def.slalom) return; const { from, to, gap } = def.slalom; let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at, e = (st[to] + this.segs[to].L) * k;
    let i = 0; for (let s = (st[from] + 90) * k; s < e; s += gap) { if (this.nearJump(s, 10, 95)) continue; const w = this.scalar(this.w, s); this.slalom.push({ id: i, s, x: (i % 2 ? 1 : -1) * w * (0.36 + 0.16 * Math.sin(i * 1.7)) }); i++; }
  }
  // how far a jump lifts or drops the ground at s
  rise(s) {
    for (const j of this.jumps) {
      const d = this.gap(j.s, s), back = j.back || 0; if (d < -j.L || d >= j.gap + back && d > 1e-3) continue;
      if (d <= 1e-3) { const u = 1 + Math.min(0, d) / j.L; return j.h * (j.drop ? ss(0, 0.86, u) : u ** 1.5); }
      if (d >= j.gap) return j.h * (1 - ss(0, 1, (d - j.gap) / back)); if (this.shut(j)) return j.h;
      return -j.depth * Math.min(1, d / 3, (j.gap - d) / 3);
    }
    return 0;
  }
  // the edge crossed between two distances, if any
  lip(a, b) { for (const j of this.jumps) if (!this.shut(j) && this.gap(a, j.s) >= 0 && this.gap(j.s, b) > 1e-3 && b - a < 60) return j; return null; }
  // is this bridge still standing?
  shut(j) { return j.from !== undefined && this.now < j.from * this.pace; }
  // the wide gap being flown over at s, if any
  gliding(s) { for (const j of this.jumps) if (j.glide) { const d = this.gap(j.s, s); if (d > -6 && d < j.gap + 40) return j; } return null; }
  // is s on a jump's ramp, over its chasm, or where ships come down?
  nearJump(s, before = 20, after = 150) { for (const j of this.jumps) { const d = this.gap(j.s, s); if (d > -j.L - before && d < j.gap + after) return true; } for (const j of this.hops) { const d = this.gap(j.s, s); if (d > -j.L - before && d < Math.min(70, after)) return true; } return false; }
  // the whole bend around a shortcut's marker
  bend(q) {
    const N = this.n, s0 = this.sOf(q.u), c = Math.round(s0 / this.ds), at = j => this.k[((j % N) + N) % N]; let m = c;
    for (let j = c - 55; j <= c + 55; j++) if (Math.abs(at(j)) > Math.abs(at(m))) m = j;
    const g = Math.sign(at(m)) || 1; let a = m, b = m, turn = 0; while (at(a - 1) * g > 0.0011 && m - a < N / 3) a--; while (at(b + 1) * g > 0.0011 && b - m < N / 3) b++; for (let j = a; j <= b; j++) turn += Math.abs(at(j)) * this.ds;
    return { from: a * this.ds, to: b * this.ds, right: g > 0, turn, peak: Math.abs(at(m)), elev: q.el ?? 6, tun: q.tun ? 1 : 0, bit: q };
  }
  // the lane that x is in at s: [low edge, high edge]
  bounds(s, x) {
    const w = this.scalar(this.w, s); if (this.sea) return [-w - 12, w + 12]; if (this.scalar(this.open, s) > 0.5) return [-w - 5, w + 5]; let lo = -w, hi = w;
    for (const side of [0, 1]) {
      const E = this.ext[side], cw = this.scalar(E.cw, s); if (cw < 0.05) continue;
      const gap = this.scalar(E.gap, s), q = side ? x : -x; let a, b;
      if (gap < 2) { a = -w; b = w + gap + cw; } else if (q > w + gap / 2) { a = w + gap; b = w + gap + cw; } else { a = -w; b = w; }
      if (side) { hi = b; if (a > 0) lo = a; } else { lo = -b; if (a > 0) hi = -a; }
    }
    return [lo, hi];
  }
  inLane(s, x) { const w = this.scalar(this.w, s); for (const side of [0, 1]) { const g = this.scalar(this.ext[side].gap, s); if (g > 2 && (side ? x : -x) > w + g / 2) return side ? 1 : -1; } return 0; }
  // floor height above the main line
  floor(s, x) { return this.lane(s, x) + this.lift(s, x); }
  // a point h above the track, taking a chasm as if it were bridged
  over(s, x, h, out) { return this.point(s, x, h - Math.min(0, this.rise(s)), out); }
  // a point y above the main line, whatever ramps and chasms do underneath
  high(s, x, y, out) { return this.point(s, x, y - this.lift(s, x), out); }
  lane(s, x) {
    const E = this.ext[x > 0 ? 1 : 0], el = this.scalar(E.el, s); if (!el) return 0;
    const w = this.scalar(this.w, s), g = this.scalar(E.gap, s); return el * ss(w, w + Math.max(1, g), Math.abs(x));
  }
  wrap(s) { const L = this.length; return ((s % L) + L) % L; }
  // signed shortest distance from a to b along the lap
  gap(a, b) { const L = this.length; let d = this.wrap(b - a); return d > L / 2 ? d - L : d; }
  scalar(A, s) {
    const q = this.wrap(s) / this.ds, i = Math.floor(q) % this.n, f = q - Math.floor(q), j = (i + 1) % this.n;
    return A[i] + (A[j] - A[i]) * f;
  }
  // fills o.{p,t,u,r} (plain arrays) with the interpolated frame at s
  frame(s, o = this._f) {
    const q = this.wrap(s) / this.ds, i = Math.floor(q) % this.n, f = q - Math.floor(q), a = i * 3, b = ((i + 1) % this.n) * 3;
    for (let c = 0; c < 3; c++) {
      o.p[c] = this.P[a + c] + (this.P[b + c] - this.P[a + c]) * f;
      o.t[c] = this.T[a + c] + (this.T[b + c] - this.T[a + c]) * f;
      o.u[c] = this.U[a + c] + (this.U[b + c] - this.U[a + c]) * f;
      o.r[c] = this.R[a + c] + (this.R[b + c] - this.R[a + c]) * f;
    }
    return o;
  }
  // the frame at x: in a tube, up leans towards the middle as you climb the side
  frameX(s, x, o = this._f) {
    this.frame(s, o); const c = this.round ? this.scalar(this.cv, s) : 0; if (c < 1e-5) return o; const a = x * c, k = Math.cos(a), n = Math.sin(a);
    for (let i = 0; i < 3; i++) { const r = o.r[i], u = o.u[i]; o.r[i] = r * k + u * n; o.u[i] = u * k - r * n; } return o;
  }
  // how far out x really is, seen from above
  flat(s, x) { const c = this.round ? this.scalar(this.cv, s) : 0; return c < 1e-5 ? x : Math.sin(x * c) / c; }
  // ground height from ramps, chasms and waves
  lift(s, x) { return (this.jumps.length ? this.rise(s) : 0) + (this.sea ? this.swell(s, x) : 0); }
  swell(s, x) { const f = this.frame(s); return this.sea.at(f.p[0] + f.r[0] * x, f.p[2] + f.r[2] * x, this.now); }
  point(s, x, h, out) {
    const f = this.frame(s); h += this.lane(s, x) + (this.jumps.length ? this.rise(s) : 0);
    if (this.round) { const c = this.scalar(this.cv, s); if (c > 1e-5) { const a = x * c, n = Math.sin(a), k = Math.cos(a); x = n / c - n * h; h = (1 - k) / c + k * h; } }
    if (this.sea) h += this.sea.at(f.p[0] + f.r[0] * x, f.p[2] + f.r[2] * x, this.now);
    out.set(f.p[0] + f.r[0] * x + f.u[0] * h, f.p[1] + f.r[1] * x + f.u[1] * h, f.p[2] + f.r[2] * x + f.u[2] * h);
    return out;
  }
}
