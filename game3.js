function show(t) {
  msg.setText(t);
  if (msgTimer) msgTimer.remove();
  msgTimer = scn.time.delayedCall(4000, () => msg.setText(''));
}

function buildRoom(i) {
  room = i;
  const R = ROOMS[i];
  if (floorG) floorG.destroy();
  if (doorG) doorG.destroy();
  if (door) door.destroy();
  itemObjs.forEach(o => { if (o.glint) o.glint.destroy(); o.destroy(); });
  itemObjs = [];
  decor.forEach(o => o.destroy());
  decor = []; lightList = []; swayList = [];
  altarGlow = null; altarEyes = [];

  floorG = scn.add.graphics().setDepth(-1);
  R.art(floorG);

  doorG = scn.add.graphics().setDepth(1);
  drawDoor(doorG, R.door.x, R.door.y, R.door.col);
  door = scn.add.rectangle(R.door.x, R.door.y, 60, 90, 0x000000).setVisible(false);

  R.items.forEach(m => {
    const g = scn.add.graphics();
    ITEM_ART[m.id](g);
    const o = scn.add.container(m.x, m.y, [g]).setDepth(5);
    o.meta = m;
    o.glint = scn.add.image(m.x, m.y, 'light').setTint(0xffe9a0).setAlpha(0.3).setScale(0.3).setDepth(11);
    itemObjs.push(o);
  });

  (R.lights || []).forEach(L => {
    const img = scn.add.image(L.x, L.y, 'light').setTint(L.tint).setAlpha(L.a).setScale(L.s).setDepth(11);
    decor.push(img);
    lightList.push({ L: L, img: img });
  });

  if (R.altar) {
    altarGlow = scn.add.image(R.altar.x, R.altar.y, 'light')
      .setTint(0xff9933).setAlpha(0.5).setDepth(11).setVisible(false);
    decor.push(altarGlow);
    (R.altar.eyes || []).forEach(e => {
      const el = scn.add.ellipse(e[0], e[1], 5, 3, 0xcfcfcf).setDepth(2);
      decor.push(el); altarEyes.push(el);
    });
  }

  player.setPosition(R.start[0], R.start[1]);
  target.set(R.start[0], R.start[1]);
  ghost.setPosition(R.ghostStart[0], R.ghostStart[1]).setVisible(false);

  ghostStarted = false; ghostOn = false; revealing = false;
  flicker = false; locked = false; msgLock = false;
  show(R.intro);
}

function retry() {
  dead = false;
  if (bigFace) { bigFace.destroy(); bigFace = null; }
  const R = ROOMS[room];
  R.items.forEach(m => { inv[m.id] = false; if (m.id === 'diya') torchR = 1; });
  if (R.altar) inv[R.altar.id] = false;
  buildRoom(room);
}

function endGame() {
  ended = true; endReady = false;
  dark.fill(0x000000, 1);
  glow.setVisible(false);
  ghost.setVisible(false);
  if (msgTimer) msgTimer.remove();
  msg.setPosition(180, 300).setFontSize(20);
  let t = 0;
  const seq = (d, fn) => { t += d; scn.time.delayedCall(t, fn); };
  seq(0, () => msg.setText('Tu haveli ke bahar nikal aaya...\n\nSubah hone wali hai.'));
  seq(3800, () => msg.setText('Gaon ke log gate pe khade the.\n\nSab tujhe ghoor rahe the.'));
  seq(3800, () => msg.setText('Ek budhe ne kaanpte hue kaha:\n\n"Beta... us haveli se aaj tak\nkoi zinda nahi lauta."'));
  seq(4200, () => msg.setText('"Aur tu...\n\nakela nahi aaya hai."'));
  seq(3800, () => { msg.setText(''); heartbeat(); });
  seq(1500, () => heartbeat());
  seq(1400, () => {
    bigFace = scn.add.image(180, 330, 'ghostTex').setScale(3).setDepth(30);
    scn.tweens.add({ targets: bigFace, scale: 5, duration: 500, ease: 'Quad.easeIn' });
    scn.cameras.main.flash(300, 255, 0, 0);
    scn.cameras.main.shake(700, 0.04);
    scare();
  });
  seq(2600, () => {
    bigFace.setAlpha(0.35);
    msg.setText('Wo ab tere saath hai.\n\n(Part 1 khatam)\nTap = menu');
    endReady = true;
  });
}

function pickItem(o) {
  const R = ROOMS[room], m = o.meta, r0 = room;
  inv[m.id] = true;
  if (o.glint) o.glint.destroy();
  o.destroy();
  if (m.id === 'diya') torchR = 1.35;

  if (!ghostStarted) {
    ghostStarted = true;
    flicker = true;
    scare();
    scn.cameras.main.flash(300, 255, 255, 255);
    scn.cameras.main.shake(500, 0.03);
    show(m.text);
    scn.time.delayedCall(1200, () => {
      if (dead || room !== r0) return;
      flicker = false;
      revealing = true;
      ghost.setVisible(true);
      rumble(); whisper();
      show('Wo... wo kya tha wahan?!');
      scn.time.delayedCall(R.reveal, () => {
        if (dead || room !== r0) return;
        revealing = false;
        ghostOn = true;
        show('Wo tere peeche aa raha hai! Bhaag!');
      });
    });
  } else {
    chime();
    scn.cameras.main.shake(250, 0.012);
    show(m.text);
  }
}

function lightAltar(A) {
  inv[A.id] = true;
  ghostOn = false; revealing = false;
  ghost.setVisible(false);
  bell();
  scn.cameras.main.flash(500, 255, 170, 60);
  altarEyes.forEach(e => e.setFillStyle(0xff0000));
  show(A.done);
}

function caught() {
  dead = true;
  deadAt = scn.time.now;
  scn.cameras.main.flash(500, 200, 0, 0);
  scn.cameras.main.shake(500, 0.03);
  scare();
  bigFace = scn.add.image(180, 330, 'ghostTex').setScale(3).setDepth(30);
  scn.tweens.add({ targets: bigFace, scale: 4.2, duration: 350, ease: 'Quad.easeIn' });
  show('Usne tujhe pakad liya... Tap karke dobara try kar.');
}
