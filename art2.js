function art4(g) {
  const r = srand(44);
  g.fillStyle(0x161c22); g.fillRect(0, 0, 360, 640);
  for (let y = 118; y < 640; y += 50)
    for (let x = ((y / 50) % 2) * 30; x < 360; x += 60) { g.fillStyle(0x1c242c); g.fillRect(x + 1, y + 1, 58, 48); }
  for (let k = 0; k < 12; k++) { g.fillStyle(0x1f3a1f, 0.35); g.fillEllipse(r() * 360, 130 + r() * 500, 30 + r() * 50, 16 + r() * 24); }
  g.fillStyle(0x2a2a2a); g.fillRect(0, 0, 360, 118);
  for (let k = 0; k < 10; k++) { g.fillStyle(0x1a1a1a, 0.8); g.fillRect(r() * 350, r() * 100, 6 + r() * 14, 8 + r() * 30); }
  g.fillStyle(0x0b0b0b); g.fillRect(0, 114, 360, 8);
  g.fillStyle(0x101418); g.fillRect(0, 0, 10, 640); g.fillRect(350, 0, 10, 640);
  g.lineStyle(1, 0x888888, 1); g.lineBetween(148, 50, 148, 100);
  g.fillStyle(0x9a9430); g.fillCircle(148, 104, 3);
  g.fillStyle(0x6a1a1a); g.fillRect(146, 108, 4, 10);
  g.fillStyle(0x6a6a60); g.fillRect(148, 272, 64, 56);
  g.fillStyle(0x4a4a42); g.fillRect(156, 280, 48, 40);
  g.fillStyle(0x2a1a0e); g.fillEllipse(180, 300, 30, 22);
  g.lineStyle(2, 0x5a4a20, 1);
  g.lineBetween(180, 300, 174, 270); g.lineBetween(180, 300, 186, 268); g.lineBetween(180, 300, 180, 264);
  g.lineBetween(180, 300, 168, 278); g.lineBetween(180, 300, 194, 276);
  g.fillStyle(0x3a5a2a); g.fillCircle(174, 270, 2); g.fillCircle(186, 268, 2);
  g.fillStyle(0x111111); g.fillRect(172, 316, 16, 8);
  g.fillStyle(0x5a5a52); g.fillCircle(290, 520, 36);
  g.fillStyle(0x3a3a34); g.fillCircle(290, 520, 30);
  g.fillStyle(0x000000); g.fillCircle(290, 520, 24);
  g.lineStyle(2, 0x7a6a4a, 1);
  g.lineBetween(262, 500, 262, 470); g.lineBetween(318, 500, 318, 470); g.lineBetween(262, 470, 318, 470);
  hand(g, 326, 548);
  g.fillStyle(0x4a3220); g.fillRect(28, 430, 64, 104);
  g.fillStyle(0x2a2a2a); g.fillRect(34, 436, 52, 92);
  g.lineStyle(1, 0x8a7a5a, 0.7);
  for (let i = 0; i <= 52; i += 8) g.lineBetween(34 + i, 436, 34 + i, 528);
  for (let j = 0; j <= 92; j += 8) g.lineBetween(34, 436 + j, 86, 436 + j);
  g.fillStyle(0x7a7a6a, 0.8); g.fillRect(40, 442, 30, 40);
  for (let i = 0; i < 7; i++) {
    const px = 290 - i * 18, py = 490 - i * 30;
    g.fillStyle(0x0a0a0a, 0.7); g.fillEllipse(px - 5, py, 8, 14); g.fillEllipse(px + 5, py + 8, 8, 14);
  }
  for (let i = 0; i < 30; i++) { g.fillStyle(0x4a3418, 0.7); g.fillEllipse(r() * 340 + 10, 130 + r() * 500, 6, 3); }
}

function art5(g) {
  const r = srand(55);
  g.fillStyle(0x1d242c); g.fillRect(0, 0, 360, 640);
  g.lineStyle(1, 0x151b21, 1);
  for (let x = 0; x <= 360; x += 60) g.lineBetween(x, 0, x, 640);
  for (let y = 0; y <= 640; y += 60) g.lineBetween(0, y, 360, y);
  for (let k = 0; k < 16; k++) { g.fillStyle(0x000000, 0.16); g.fillEllipse(r() * 360, r() * 640, 30 + r() * 60, 16 + r() * 30); }
  g.fillStyle(0x2a2f36); g.fillRect(90, 0, 180, 118);
  g.fillStyle(0x1a1e24); g.fillRect(90, 112, 180, 8);
  g.fillStyle(0x2c343c); g.fillRect(0, 0, 12, 640); g.fillRect(348, 0, 12, 640); g.fillRect(0, 628, 360, 12);
  g.fillStyle(0x161b21);
  for (let y = 20; y < 640; y += 40) { g.fillRect(0, y, 12, 3); g.fillRect(348, y, 12, 3); }
  g.fillStyle(0x111419); g.fillCircle(55, 190, 36);
  g.lineStyle(2, 0x2a3038, 1); g.strokeCircle(55, 190, 36); g.strokeCircle(55, 190, 26);
  g.fillStyle(0x0a0c0f); g.fillCircle(55, 190, 8);
  g.lineStyle(4, 0x2a3038, 1); g.lineBetween(55, 154, 55, 120);
  g.lineStyle(2, 0x333a42, 1);
  g.lineBetween(310, 180, 310, 120); g.lineBetween(296, 130, 324, 130);
  g.lineBetween(300, 142, 320, 142); g.lineBetween(304, 154, 316, 154);
  g.lineStyle(2, 0x777777, 1); g.lineBetween(14, 340, 346, 340);
  for (const x of [70, 130, 190, 250, 310]) {
    const s = scn.add.rectangle(x, 342, 26, 48, 0xdcdcd0).setOrigin(0.5, 0).setDepth(2);
    decor.push(s); swayList.push(s);
  }
  splat(g, 200, 520, 8, r);
  hand(g, 250, 470);
  g.lineStyle(2, 0x000000, 1);
  for (const x of [40, 120, 320]) { g.lineBetween(x, 24, x + 8, 20); g.lineBetween(x + 8, 20, x + 16, 24); }
}

const ITEM_ART = {
  key(g) { g.lineStyle(2, 0xffd54a, 1); g.strokeCircle(-7, 0, 4); g.lineBetween(-3, 0, 9, 0); g.lineBetween(6, 0, 6, 4); g.lineBetween(9, 0, 9, 3); },
  diya(g) { g.fillStyle(0x8a4a1f); g.fillEllipse(0, 3, 16, 8); g.fillStyle(0xffb020); g.fillEllipse(0, -4, 5, 9); g.fillStyle(0xfff3a0); g.fillEllipse(0, -3, 2, 5); },
  maachis(g) { g.fillStyle(0xaa2222); g.fillRect(-7, -5, 14, 10); g.fillStyle(0xe8d8a0); g.fillRect(-5, -3, 10, 6); },
  agarbatti(g) { g.lineStyle(1.5, 0x8a6a3a, 1); for (let i = -3; i <= 3; i++) g.lineBetween(i * 1.5, -11, i * 2.2, 11); g.fillStyle(0xb02020); g.fillRect(-6, 3, 12, 4); },
  nimbu(g) { g.fillStyle(0xe8e03a); g.fillEllipse(0, 0, 14, 11); g.fillStyle(0x2f7a2f); g.fillEllipse(5, -5, 5, 3); },
  mirchi(g) { g.fillStyle(0xd01f1f); g.fillEllipse(0, 0, 6, 18); g.fillStyle(0x2f7a2f); g.fillRect(-1, -11, 2, 4); },
  photo(g) { g.fillStyle(0x5a3a1e); g.fillRect(-10, -12, 20, 24); g.fillStyle(0xc9c3a8); g.fillRect(-8, -10, 16, 20); g.fillStyle(0x222222); g.fillCircle(-3, -3, 2.5); g.fillCircle(3, -3, 2.5); g.fillRect(-5, 0, 4, 8); g.fillRect(1, 0, 4, 8); }
};
