const GAME_NAME = 'SAAYA';
const D = Phaser.Math.Distance.Between;

const ROOMS = [
  {
    art: art1, start: [180, 560],
    items: [{ id: 'key', x: 60, y: 300, text: 'Ek purani zang lagi chaabi mili...' }],
    door: { x: 180, y: 65, col: 0x5a3a22, need: 'key', next: 1,
            lockText: 'Darwaza band hai. Chaabi dhoondni padegi.' },
    lights: [{ x: 70, y: 70, s: 0.9, a: 0.28, tint: 0x8fb0ff }],
    ghostStart: [310, 540], ghostSpeed: 45, reveal: 2500,
    intro: 'Dadi ka kamra. Tap karke chal. Chaabi dhoondh...'
  },
  {
    art: art2, start: [180, 570],
    items: [{ id: 'diya', x: 300, y: 330, text: 'Ek diya mila. Roshni badh gayi...' }],
    door: { x: 180, y: 65, col: 0x4a2a1c, need: 'diya', next: 2,
            lockText: 'Andhere mein bahar ka darwaza nahi dikhta. Diya dhoondh...' },
    lights: [{ x: 60, y: 185, s: 0.9, a: 0.5, tint: 0xff6a20, flick: true }],
    ghostStart: [50, 100], ghostSpeed: 60, reveal: 1500,
    intro: 'Rasoi... yahan se bahar nikalna hai.'
  },
  {
    art: art3, start: [180, 570],
    items: [
      { id: 'maachis', x: 70, y: 200, text: 'Ek maachis ki dibbi mili...' },
      { id: 'agarbatti', x: 290, y: 450, text: 'Agarbatti ke packet mile...' }
    ],
    altar: { x: 180, y: 300, id: 'lit3', need: ['maachis', 'agarbatti'], eyes: [[173, 262], [187, 262]],
             hint: 'Murti ke saamne agarbatti jalani hai. Maachis aur agarbatti dhoondh.',
             done: 'Agarbatti jali... ghanti baji... bhoot gayab! Par murti ki aankhein laal ho gayi hain...' },
    door: { x: 180, y: 65, col: 0x6a4a1f, need: 'lit3', next: 3,
            lockText: 'Darwaza band hai. Murti ke saamne agarbatti jalani padegi.' },
    lights: [{ x: 180, y: 300, s: 0.5, a: 0.12, tint: 0xffa040, flick: true }],
    ghostStart: [310, 100], ghostSpeed: 65, reveal: 1500,
    intro: 'Purana mandir. Maachis aur agarbatti dhoondh.'
  },
  {
    art: art4, start: [180, 570],
    items: [
      { id: 'nimbu', x: 70, y: 300, text: 'Ek nimbu mila...' },
      { id: 'mirchi', x: 300, y: 200, text: 'Laal mirchi mili...' }
    ],
    altar: { x: 180, y: 300, id: 'lit4', need: ['nimbu', 'mirchi', 'diya'],
             hint: 'Tulsi chaura pe nimbu-mirchi taangna hai aur diya jalana hai. Nimbu, mirchi aur diya chahiye.',
             done: 'Nimbu-mirchi taange, diya jala... bhoot wapas kuyein mein ghus gaya!' },
    door: { x: 180, y: 65, col: 0x3a3a3a, need: 'lit4', next: 4,
            lockText: 'Seedhi ka darwaza band hai. Pehle tulsi chaura pe kuch karna padega.' },
    lights: [{ x: 300, y: 80, s: 1.5, a: 0.2, tint: 0x7fa0ff }],
    ghostStart: [290, 520], ghostSpeed: 72, reveal: 1500,
    intro: 'Aangan. Raat. Tulsi sookh gayi hai...'
  },
  {
    art: art5, start: [180, 570],
    items: [{ id: 'photo', x: 300, y: 260, text: 'Ek purani photo... dadi ke kandhe pe wahi chudail ka haath hai.' }],
    door: { x: 180, y: 65, col: 0x2e353c, need: 'photo', next: 'end',
            lockText: 'Neeche jane ka rasta band hai. Is haveli ka raaz dhoondh...' },
    lights: [{ x: 300, y: 60, s: 1.7, a: 0.28, tint: 0xff2a2a }],
    ghostStart: [40, 560], ghostSpeed: 85, reveal: 1500,
    intro: 'Chhat. Laal chaand. Raaz yahin kahin hai.'
  }
];

let scn, player, target, dark, light, msg, ghost, glow, msgTimer;
let floorG, doorG, door, altarGlow, altarEyes = [];
let itemObjs = [], decor = [], lightList = [], swayList = [];
let room = 0, torchR = 1, ghostStarted = false;
let inv = {};
let ghostOn = false, dead = false, revealing = false, flicker = false;
let locked = false, msgLock = false, ended = false, endReady = false;
let stepT = 0, hb = 0;
let state = 'title', ui = [], soundOn = true, soundBtn;
let startedAt = 0, deadAt = 0, bigFace = null;
