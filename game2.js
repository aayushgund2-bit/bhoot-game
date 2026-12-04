function makeGhostTex(s) {
  const K = 2;
  const g = s.make.graphics({ x: 0, y: 0, add: false });
  const E = (x, y, w, h) => g.fillEllipse(x * K, y * K, w * K, h * K);
  const P = pts => g.fillPoints(pts.map(p => new Phaser.Geom.Point(p[0] * K, p[1] * K)), true);

  g.fillStyle(0xe6e2d6);
  P([[14,34],[34,34],[44,78],[39,72],[34,79],[29,72],[24,79],[19,72],[14,79],[9,72],[4,78]]);
  g.fillStyle(0x8a0000);
  P([[14,34],[21,34],[28,78],[20,75]]);
  g.fillStyle(0x050505);
  E(24, 20, 40, 36);
  P([[4,22],[16,26],[10,76],[2,70]]);
  P([[44,22],[32,26],[38,76],[46,70]]);
  g.fillStyle(0xcfcfc0); E(24, 22, 20, 26);
  g.fillStyle(0x000000); E(18, 20, 7, 10); E(30, 20, 7, 10);
  g.fillStyle(0xff1111); E(18, 21, 2.5, 2.5); E(30, 21, 2.5, 2.5);
  g.fillStyle(0x000000); E(24, 31, 8, 12);
  g.fillStyle(0xdddddd);
  for (let i = 0; i < 4; i++) g.fillRect((21 + i * 2) * K, 25.5 * K, 1.4 * K, 2 * K);
  g.fillStyle(0x7a0000); g.fillRect(23.2 * K, 36 * K, 1.6 * K, 16 * K);
  g.lineStyle(1.5 * K, 0x000000, 1);
  g.lineBetween(14 * K, 12 * K, 19 * K, 30 * K);
  g.lineBetween(34 * K, 12 * K, 30 * K, 28 * K);
  g.generateTexture('ghostTex', 48 * K, 80 * K);
  g.destroy();
}

function clearUI() {
  scn.tweens.killAll();
  ui.forEach(o => o.destroy());
  ui = [];
}

function btn(y, label, cb) {
  const b = scn.add.text(180, y, label, {
    fontFamily: 'Georgia, serif', fontSize: '20px', color: '#ffffff',
    backgroundColor: '#3a0000', padding: { x: 18, y: 8 }
  }).setOrigin(0.5).setDepth(50).setInteractive();
  b.on('pointerdown', () => { audioInit(); chime(); cb(); });
  ui.push(b);
  return b;
}

function showTitle() {
  clearUI();
  state = 'title';
  ui.push(scn.add.rectangle(180, 320, 360, 640, 0x000000).setDepth(40));

  const tg = scn.add.image(180, 430, 'ghostTex').setScale(4.5).setAlpha(0.05).setDepth(41);
  ui.push(tg);
  scn.tweens.add({ targets: tg, alpha: { from: 0.03, to: 0.3 },
    duration: 2200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

  const t = scn.add.text(180, 130, GAME_NAME, {
    fontFamily: 'Georgia, serif', fontSize: '72px', color: '#b30000',
    stroke: '#000000', strokeThickness: 6
  }).setOrigin(0.5).setDepth(50);
  ui.push(t);
  scn.tweens.add({ targets: t, alpha: { from: 1, to: 0.5 },
    duration: 140, yoyo: true, repeat: -1, repeatDelay: 1400 });

  ui.push(scn.add.text(180, 190, 'Ek Indian Horror Game', {
    fontFamily: 'Georgia, serif', fontSize: '16px', color: '#999999'
  }).setOrigin(0.5).setDepth(50));

  let y = 262;
  const add = (label, cb) => { const b = btn(y, label, cb); y += 56; return b; };

  if (hasSave()) add('CONTINUE: ' + ROOM_NAMES[loadSave().room], continueGame);
  add('NAYA KHEL', startGame);
  add('TEASER', playTeaser);
  add('KAISE KHELEIN', showHowTo);
  const cb = add(ctrlLabel(), () => { toggleCtrl(); cb.setText(ctrlLabel()); });
  const sb = add('AWAAZ: ' + (soundOn ? 'ON' : 'OFF'), () => {
    soundOn = !soundOn;
    saveSettings();
    if (master) master.gain.value = soundOn ? 0.9 : 0;
    sb.setText('AWAAZ: ' + (soundOn ? 'ON' : 'OFF'));
  });

  ui.push(scn.add.text(180, 588, 'Aayush Gund Games', {
    fontFamily: 'Georgia, serif', fontSize: '18px', color: '#888888'
  }).setOrigin(0.5).setDepth(50));
  ui.push(scn.add.text(180, 614, 'v0.5 beta', {
    fontSize: '12px', color: '#555555'
  }).setOrigin(0.5).setDepth(50));
}

function showHowTo() {
  clearUI();
  state = 'howto';
  ui.push(scn.add.rectangle(180, 320, 360, 640, 0x000000).setDepth(40));
  ui.push(scn.add.text(180, 110, 'KAISE KHELEIN', {
    fontFamily: 'Georgia, serif', fontSize: '30px', color: '#b30000'
  }).setOrigin(0.5).setDepth(50));
  ui.push(scn.add.text(180, 300,
    '- Screen pe ungli rakh, joystick aayega.\nGhuma ke chal\n\n' +
    '- Andhere mein sirf torch ki roshni hai\n\n' +
    '- Halki chamakti cheez = koi item\n\n' +
    '- Bhoot dikhe toh BHAAG!\n\n' +
    '- Awaaz on rakh, earphone best', {
      fontFamily: 'Georgia, serif', fontSize: '18px', color: '#cccccc',
      align: 'center', wordWrap: { width: 300 }
  }).setOrigin(0.5).setDepth(50));
  btn(520, 'WAPAS', showTitle);
}

function startGame() {
  clearUI();
  state = 'play';
  startedAt = scn.time.now;
  inv = {}; torchR = 1;
  dead = false; ended = false; endReady = false;
  msg.setPosition(180, 600).setFontSize(18);
  buildRoom(0);
    }
