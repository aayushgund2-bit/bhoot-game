let teaserEvents = [], teaserAt = 0;

function stopTeaser() {
  teaserEvents.forEach(e => e.remove(false));
  teaserEvents = [];
  scn.cameras.main.resetFX();
}

function playTeaser() {
  clearUI();
  state = 'teaser';
  teaserAt = scn.time.now;
  ui.push(scn.add.rectangle(180, 320, 360, 640, 0x000000).setDepth(40));

  let t = 0;
  const at = (d, fn) => { t += d; teaserEvents.push(scn.time.delayedCall(t, fn)); };

  const line = (txt, hold) => {
    const o = scn.add.text(180, 320, txt, {
      fontFamily: 'Georgia, serif', fontSize: '24px', fontStyle: 'italic',
      color: '#bbbbbb', align: 'center', wordWrap: { width: 300 }
    }).setOrigin(0.5).setDepth(50).setAlpha(0);
    ui.push(o);
    scn.tweens.add({ targets: o, alpha: 1, duration: 600, yoyo: true, hold: hold,
      onComplete: () => o.destroy() });
  };

  const sil = scn.add.image(180, 330, 'ghostTex').setScale(5).setAlpha(0).setDepth(45);
  const face = scn.add.image(180, 330, 'ghostTex').setScale(4.5).setDepth(55).setVisible(false);
  ui.push(sil, face);

  const hbLoop = scn.time.addEvent({ delay: 1200, loop: true, callback: heartbeat });
  teaserEvents.push(hbLoop);

  at(800, () => line('Ek purani haveli...', 1200));
  at(3200, () => line('Ek band darwaza...', 1200));
  at(3200, () => { line('Ek chaabi...', 1000); creak(); });
  at(3000, () => {
    scn.tweens.add({ targets: sil, alpha: 0.22, duration: 2500 });
    line('Aur kuch...\njo tera intezaar kar raha hai.', 2200);
  });

  for (let i = 0; i < 3; i++) {
    at(i === 0 ? 3600 : 450, () => {
      face.setVisible(true);
      scare();
      scn.cameras.main.shake(150, 0.03);
      scn.time.delayedCall(140, () => { if (face.active) face.setVisible(false); });
    });
  }

  at(1400, () => {
    hbLoop.remove(false);
    sil.setAlpha(0);
    const T = scn.add.text(180, 280, GAME_NAME, {
      fontFamily: 'Georgia, serif', fontSize: '84px', color: '#b30000',
      stroke: '#000000', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setScale(3).setAlpha(0);
    const S = scn.add.text(180, 350, 'Ek Indian Horror Game', {
      fontFamily: 'Georgia, serif', fontSize: '16px', color: '#999999'
    }).setOrigin(0.5).setDepth(60).setAlpha(0);
    ui.push(T, S);
    scn.tweens.add({ targets: T, scale: 1, alpha: 1, duration: 350, ease: 'Quad.easeIn',
      onComplete: () => { scn.cameras.main.shake(400, 0.03); rumble(); bell(); } });
    scn.tweens.add({ targets: S, alpha: 1, duration: 800, delay: 600 });
  });

  at(2500, () => {
    const C = scn.add.text(180, 430, 'Aayush Gund Games', {
      fontFamily: 'Georgia, serif', fontSize: '18px', color: '#888888'
    }).setOrigin(0.5).setDepth(60).setAlpha(0);
    const Q = scn.add.text(180, 500, 'Khelne ki himmat hai?', {
      fontFamily: 'Georgia, serif', fontSize: '22px', fontStyle: 'italic', color: '#bbbbbb'
    }).setOrigin(0.5).setDepth(60).setAlpha(0);
    ui.push(C, Q);
    scn.tweens.add({ targets: C, alpha: 1, duration: 800 });
    scn.tweens.add({ targets: Q, alpha: 1, duration: 800, delay: 700 });
  });

  at(3200, () => {
    face.setScale(5).setVisible(true);
    scare();
    scn.cameras.main.flash(300, 255, 0, 0);
    scn.cameras.main.shake(500, 0.05);
  });
  at(900, () => {
    face.setVisible(false);
    ui.push(scn.add.rectangle(180, 320, 360, 640, 0x000000).setDepth(70));
  });
  at(1800, () => { stopTeaser(); showTitle(); });
    }
