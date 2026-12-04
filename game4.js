function create() {
  scn = this;

  const c = this.textures.createCanvas('light', 220, 220);
  const ctx = c.getContext();
  const gr = ctx.createRadialGradient(110, 110, 10, 110, 110, 110);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 220, 220);
  c.refresh();

  makeGhostTex(this);

  player = this.add.circle(180, 560, 12, 0xffcc88).setDepth(3);
  target = new Phaser.Math.Vector2(180, 560);
  ghost = this.add.image(310, 540, 'ghostTex').setScale(0.5).setDepth(5).setVisible(false);
  glow = this.add.image(310, 540, 'light').setAlpha(0.4).setDepth(11).setVisible(false);

  light = this.make.image({ key: 'light' }, false).setOrigin(0);
  dark = this.add.renderTexture(0, 0, 360, 640).setOrigin(0, 0).setDepth(10);

  msg = this.add.text(180, 600, '', {
    fontSize: '18px', color: '#ffffff', backgroundColor: '#000000',
    align: 'center', wordWrap: { width: 320 }
  }).setOrigin(0.5).setDepth(35);

  this.input.on('pointerdown', p => {
    audioInit();
    if (state !== 'play') return;
    if (scn.time.now - startedAt < 400) return;
    if (ended) {
      if (endReady) location.reload();
    } else if (dead) {
      if (scn.time.now - deadAt > 1200) retry();
    } else {
      target.set(p.x, p.y);
    }
  });

  showTitle();
}

function update(t, dt) {
  if (state !== 'play' || ended) return;
  const R = ROOMS[room];

  if (ghostOn && !dead) {
    const ga = Phaser.Math.Angle.Between(ghost.x, ghost.y, player.x, player.y);
    ghost.x += Math.cos(ga) * R.ghostSpeed * dt / 1000;
    ghost.y += Math.sin(ga) * R.ghostSpeed * dt / 1000;
    ghost.angle = Math.sin(t / 120) * 5;
    const gd = D(ghost.x, ghost.y, player.x, player.y);
    if (gd < 22) {
      caught();
    } else {
      hb += dt;
      if (gd < 330 && hb > 300 + gd * 2) { hb = 0; heartbeat(); }
    }
  }

  if (!dead && !locked && D(player.x, player.y, target.x, target.y) > 4) {
    const a = Phaser.Math.Angle.Between(player.x, player.y, target.x, target.y);
    player.x += Math.cos(a) * 100 * dt / 1000;
    player.y += Math.sin(a) * 100 * dt / 1000;
    stepT += dt;
    if (stepT > 340) { stepT = 0; step(); }
  }

  if (!dead && !locked) {
    for (const o of itemObjs) {
      if (o.active && D(player.x, player.y, o.x, o.y) < 45) pickItem(o);
    }
  }

  if (R.altar && !inv[R.altar.id] && !dead && !locked &&
      D(player.x, player.y, R.altar.x, R.altar.y) < 55) {
    if (R.altar.need.every(k => inv[k])) lightAltar(R.altar);
    else if (!msgLock) {
      msgLock = true;
      show(R.altar.hint);
      scn.time.delayedCall(4000, () => msgLock = false);
    }
  }

  if (!locked && !dead && D(player.x, player.y, door.x, door.y) < 85) {
    if (!inv[R.door.need]) {
      if (!msgLock) {
        msgLock = true;
        show(R.door.lockText);
        scn.time.delayedCall(4000, () => msgLock = false);
      }
    } else {
      locked = true;
      ghostOn = false; revealing = false;
      scn.cameras.main.shake(400, 0.02);
      creak();
      if (R.door.next === 'end') {
        scn.cameras.main.flash(500, 255, 255, 255);
        scn.time.delayedCall(700, endGame);
      } else {
        show('Darwaza khul gaya...');
        scn.cameras.main.fadeOut(600);
        scn.time.delayedCall(700, () => {
          buildRoom(R.door.next);
          scn.cameras.main.fadeIn(500);
        });
      }
    }
  }

  swayList.forEach(o => { o.scaleX = 1 + Math.sin(t / 500 + o.x) * 0.1; });
  lightList.forEach(o => {
    const k = o.L.flick ? 0.9 + Math.random() * 0.2 : 1;
    o.img.setScale(o.L.s * k);
  });
  itemObjs.forEach(o => {
    if (o.active && o.glint) o.glint.setAlpha(0.22 + 0.14 * Math.sin(t / 250));
  });

  const s = flicker ? Phaser.Math.FloatBetween(0.15, 1) : torchR;
  light.setScale(s);
  dark.fill(0x000000, 0.96);
  dark.erase(light, player.x - 110 * s, player.y - 110 * s);

  if (altarGlow) altarGlow.setVisible(!!inv[R.altar.id]);
  if (R.altar && inv[R.altar.id]) {
    light.setScale(0.9);
    dark.erase(light, R.altar.x - 99, R.altar.y - 99);
  }

  const ghostLit = (revealing || ghostOn || dead) && !locked;
  glow.setVisible(ghostLit);
  if (ghostLit) {
    const gs = revealing ? 1 : 0.7;
    glow.setPosition(ghost.x, ghost.y).setScale(gs);
    light.setScale(gs);
    dark.erase(light, ghost.x - 110 * gs, ghost.y - 110 * gs);
  }
}

new Phaser.Game({
  type: Phaser.AUTO, width: 360, height: 640,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  backgroundColor: '#000',
  scene: { create, update }
});
