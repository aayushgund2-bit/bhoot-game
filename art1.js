function srand(seed) {
  let s = seed;
  return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function web(g, x, y, dx, dy) {
  g.lineStyle(1, 0xdddddd, 0.3);
  g.lineBetween(x, y, x + dx * 50, y + dy * 50);
  g.lineBetween(x, y, x + dx * 50, y + dy * 20);
  g.lineBetween(x, y, x + dx * 20, y + dy * 50);
  for (let i = 1; i <= 3; i++) g.lineBetween(x + dx * i * 14, y + dy * i * 5, x + dx * i * 5, y + dy * i * 14);
}
function hand(g, x, y) {
  g.fillStyle(0x6a0000, 0.9);
  g.fillRect(x, y, 14, 16);
  for (let i = 0; i < 4; i++) g.fillRect(x + i * 3.8, y - 13 - ((i === 1 || i === 2) ? 3 : 0), 3, 14);
  g.fillRect(x - 6, y + 2, 7, 3);
  g.fillRect(x + 3, y + 16, 2, 18);
  g.fillRect(x + 9, y + 16, 2, 12);
}
function splat(g, x, y, r, rnd) {
  g.fillStyle(0x4a0000, 0.85);
  g.fillCircle(x, y, r);
  for (let i = 0; i < 5; i++) g.fillCircle(x + (rnd() - 0.5) * r * 3, y + (rnd() - 0.5) * r * 3, r * 0.3 + rnd() * 2);
}
function drawDoor(g, x, y, col) {
  g.fillStyle(0x120a06); g.fillRect(x - 36, y - 50, 72, 100);
  g.fillStyle(col); g.fillRect(x - 30, y - 45, 60, 95);
  g.fillStyle(0x000000, 0.35);
  for (let i = -20; i <= 20; i += 15) g.fillRect(x + i, y - 45, 2, 95);
  g.fillStyle(0x222222); g.fillRect(x - 30, y - 20, 60, 5); g.fillRect(x - 30, y + 20, 60, 5);
  g.fillStyle(0xb8962e); g.fillCircle(x + 18, y + 4, 3.5);
}

function art1(g) {
  const r = srand(11);
  g.fillStyle(0x2b1d14); g.fillRect(0, 0, 360, 640);
  for (let x = 0; x < 360; x += 45) { g.fillStyle(0x24170f); g.fillRect(x, 0, 2, 640); }
  for (let k = 0; k < 45; k++) { g.fillStyle(0x1b110b); g.fillRect(Math.floor(r() * 8) * 45 + 2, r() * 640, 43, 2); }
  for (let k = 0; k < 16; k++) { g.fillStyle(0x000000, 0.14); g.fillEllipse(r() * 360, 130 + r() * 500, 40 + r() * 60, 20 + r() * 30); }
  g.fillStyle(0x1b120c); g.fillRect(0, 0, 360, 118);
  for (let x = 0; x < 360; x += 24) { g.fillStyle(0x23160f); g.fillRect(x, 0, 12, 118); }
  for (let k = 0; k < 8; k++) { g.fillStyle(0x3a2a1c, 0.7); g.fillRect(r() * 340, r() * 90, 14 + r() * 20, 10 + r() * 24); }
  g.fillStyle(0x0d0805); g.fillRect(0, 114, 360, 8);
  g.fillStyle(0x120b07); g.fillRect(0, 0, 10, 640); g.fillRect(350, 0, 10, 640);
  g.fillStyle(0x0a0705); g.fillRect(46, 22, 48, 66);
  g.fillStyle(0x6f87a8, 0.85); g.fillRect(50, 26, 40, 58);
  g.fillStyle(0x15100c); g.fillRect(68, 26, 4, 58); g.fillRect(50, 52, 40, 3);
  for (let i = 0; i < 4; i++) g.fillRect(54 + i * 10, 26, 2, 58);
  g.fillStyle(0x0a0705); g.fillRect(246, 22, 48, 66);
  g.fillStyle(0x7d8a8e); g.fillRect(250, 26, 40, 58);
  g.lineStyle(1.5, 0x111111, 1);
  g.lineBetween(270, 52, 252, 28); g.lineBetween(270, 52, 289, 34);
  g.lineBetween(270, 52, 285, 83); g.lineBetween(270, 52, 256, 79); g.lineBetween(270, 52, 270, 26);
  hand(g, 128, 66);
  g.fillStyle(0x2a170c); g.fillRect(233, 428, 114, 146);
  g.fillStyle(0x8b8b78); g.fillRect(240, 436, 100, 132);
  g.fillStyle(0xa7a794); g.fillRect(246, 442, 40, 22); g.fillRect(294, 442, 40, 22);
  g.fillStyle(0x4a0d0d); g.fillRect(240, 480, 100, 88);
  g.fillStyle(0x2a0000, 0.8); g.fillEllipse(290, 520, 40, 26);
  g.fillStyle(0x3a2414); g.fillRect(10, 150, 44, 100);
  g.fillStyle(0x24160c); g.fillRect(31, 150, 2, 100); g.fillRect(10, 248, 44, 4);
  g.fillStyle(0xb8962e); g.fillCircle(27, 200, 2); g.fillCircle(37, 200, 2);
  g.lineStyle(2, 0x120a06, 1);
  for (let i = 0; i < 4; i++) g.lineBetween(120 + i * 7, 380, 128 + i * 7, 430);
  web(g, 10, 0, 1, 1); web(g, 350, 0, -1, 1); web(g, 10, 640, 1, -1); web(g, 350, 640, -1, -1);
}

function art2(g) {
  const r = srand(22);
  g.fillStyle(0x3a1a14); g.fillRect(0, 0, 360, 640);
  for (let y = 0; y < 640; y += 40)
    for (let x = ((y / 40) % 2) * 40; x < 360; x += 80) { g.fillStyle(0x4d241b); g.fillRect(x, y, 40, 40); }
  for (let k = 0; k < 16; k++) { g.fillStyle(0x000000, 0.16); g.fillEllipse(r() * 360, 130 + r() * 500, 40 + r() * 60, 20 + r() * 30); }
  g.fillStyle(0x140b08); g.fillRect(0, 0, 360, 118);
  for (let k = 0; k < 12; k++) { g.fillStyle(0x000000, 0.45); g.fillRect(r() * 350, 0, 6 + r() * 10, 40 + r() * 70); }
  g.fillStyle(0x0b0604); g.fillRect(0, 114, 360, 8);
  g.fillStyle(0x0d0705); g.fillRect(0, 0, 10, 640); g.fillRect(350, 0, 10, 640);
  g.fillStyle(0x4a3a30); g.fillEllipse(60, 185, 80, 60);
  g.fillStyle(0x1a0f0a); g.fillEllipse(60, 183, 46, 34);
  g.fillStyle(0xff5a1a, 0.9); g.fillEllipse(60, 185, 22, 14);
  g.fillStyle(0x222222); g.fillEllipse(60, 162, 40, 26);
  g.fillStyle(0x2a1a10); g.fillRect(230, 70, 100, 6);
  for (let i = 0; i < 5; i++) {
    g.lineStyle(1, 0x555555, 1); g.lineBetween(240 + i * 20, 76, 240 + i * 20, 82);
    g.fillStyle(0x777777); g.fillEllipse(240 + i * 20, 90 + (i % 2) * 3, 10, 14);
  }
  g.fillStyle(0x8a4a2a); g.fillEllipse(305, 530, 36, 40);
  g.fillStyle(0x6e3a20); g.fillEllipse(335, 555, 28, 32);
  g.fillStyle(0x000000); g.fillEllipse(305, 515, 20, 8);
  g.fillStyle(0x6a4a2a); g.fillRect(40, 400, 60, 40);
  g.fillStyle(0xaaaaaa); g.fillRect(52, 414, 38, 4);
  g.fillStyle(0x6a0000); g.fillRect(70, 416, 10, 6);
  g.lineStyle(7, 0x4a0000, 0.8);
  g.beginPath(); g.moveTo(90, 450); g.lineTo(130, 370); g.lineTo(150, 300); g.lineTo(170, 230); g.lineTo(180, 130); g.strokePath();
  g.lineStyle(3, 0x2a0000, 0.8);
  g.beginPath(); g.moveTo(84, 450); g.lineTo(124, 370); g.lineTo(144, 300); g.lineTo(164, 230); g.lineTo(174, 130); g.strokePath();
  hand(g, 140, 330);
  web(g, 10, 0, 1, 1); web(g, 350, 0, -1, 1); web(g, 10, 640, 1, -1); web(g, 350, 640, -1, -1);
}

function art3(g) {
  const r = srand(33);
  g.fillStyle(0x33200f); g.fillRect(0, 0, 360, 640);
  for (let y = 0; y < 640; y += 40)
    for (let x = ((y / 40) % 2) * 40; x < 360; x += 80) { g.fillStyle(0x4a2f14); g.fillRect(x, y, 40, 40); }
  for (let k = 0; k < 14; k++) { g.fillStyle(0x000000, 0.15); g.fillEllipse(r() * 360, 130 + r() * 500, 40 + r() * 60, 20 + r() * 30); }
  g.fillStyle(0x1c120a); g.fillRect(0, 0, 360, 118);
  for (const x of [70, 290]) {
    g.fillStyle(0x0a0603); g.fillRect(x - 22, 40, 44, 60); g.fillEllipse(x, 40, 44, 30);
    g.fillStyle(0x6a3a1a); g.fillEllipse(x, 92, 14, 6);
  }
  g.fillStyle(0x0b0704); g.fillRect(0, 114, 360, 8);
  g.fillStyle(0x120b07); g.fillRect(0, 0, 10, 640); g.fillRect(350, 0, 10, 640);
  for (const y of [200, 440]) for (const x of [26, 334]) {
    g.fillStyle(0x4a3a2a); g.fillRect(x - 13, y - 13, 26, 26);
    g.fillStyle(0x2a1f16); g.fillRect(x - 13, y + 9, 26, 4);
    g.lineStyle(1, 0x111111, 1); g.lineBetween(x - 4, y - 13, x + 2, y + 2); g.lineBetween(x + 2, y + 2, x - 2, y + 13);
  }
  g.fillStyle(0x3a2a1a); g.fillRect(128, 296, 104, 56);
  g.fillStyle(0x4a3a24); g.fillRect(138, 284, 84, 56);
  g.fillStyle(0x5a4630); g.fillRect(150, 272, 60, 50);
  g.fillStyle(0x6d5a3a); g.fillEllipse(180, 296, 44, 56);
  g.fillStyle(0x7d6a46); g.fillCircle(180, 262, 15);
  g.fillStyle(0xb8962e); g.fillTriangle(168, 252, 192, 252, 180, 232);
  g.fillStyle(0xaa0000); g.fillCircle(180, 255, 2);
  g.fillStyle(0x999999); g.fillEllipse(180, 335, 44, 14);
  for (let i = 0; i < 10; i++) { g.fillStyle(0xff8a1a); g.fillCircle(166 + r() * 28, 333 + r() * 6, 2); }
  for (let i = 0; i < 4; i++) { g.fillStyle(0x4a0000, 0.85); g.fillRect(152 + i * 18, 322, 3, 10 + r() * 18); }
  g.lineStyle(2, 0x555555, 1); g.lineBetween(245, 0, 245, 84);
  g.fillStyle(0xb8962e); g.fillEllipse(245, 96, 26, 24);
  g.fillStyle(0x6a5418); g.fillCircle(245, 108, 3);
  web(g, 10, 0, 1, 1); web(g, 350, 0, -1, 1); web(g, 10, 640, 1, -1); web(g, 350, 640, -1, -1);
              }
