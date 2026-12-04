const ROOM_NAMES = ['Dadi ka kamra', 'Rasoi', 'Mandir', 'Aangan', 'Chhat'];
let ctrl = 'joy';
let joyActive = false, joyOrigin = { x: 0, y: 0 }, joyVec = { x: 0, y: 0 }, joyBase, joyKnob;
const JOY_R = 50;

try {
  const st = JSON.parse(localStorage.getItem('saaya_set'));
  if (st) { ctrl = st.ctrl === 'tap' ? 'tap' : 'joy'; soundOn = st.sound !== false; }
} catch (e) {}

function saveSettings() {
  try { localStorage.setItem('saaya_set', JSON.stringify({ ctrl: ctrl, sound: soundOn })); } catch (e) {}
}
function loadSave() {
  try { return JSON.parse(localStorage.getItem('saaya_save')); } catch (e) { return null; }
}
function hasSave() { const s = loadSave(); return !!(s && s.room > 0); }
function saveGame(i) {
  try { localStorage.setItem('saaya_save', JSON.stringify({ room: i, inv: inv, torchR: torchR })); } catch (e) {}
}
function clearSave() {
  try { localStorage.removeItem('saaya_save'); } catch (e) {}
}

function ctrlLabel() { return 'CONTROL: ' + (ctrl === 'joy' ? 'JOYSTICK' : 'TAP'); }
function toggleCtrl() { ctrl = ctrl === 'joy' ? 'tap' : 'joy'; saveSettings(); }

function continueGame() {
  const s = loadSave();
  if (!s) { startGame(); return; }
  clearUI();
  state = 'play';
  startedAt = scn.time.now;
  inv = s.inv || {};
  torchR = s.torchR || 1;
  dead = false; ended = false; endReady = false;
  msg.setPosition(180, 600).setFontSize(18);
  buildRoom(s.room);
}

// ---- joystick ----
function initJoystick(s) {
  joyBase = s.add.circle(0, 0, JOY_R, 0xffffff, 0.1).setStrokeStyle(2, 0xffffff, 0.35).setDepth(60).setVisible(false);
  joyKnob = s.add.circle(0, 0, 22, 0xffffff, 0.35).setDepth(61).setVisible(false);
  s.input.on('pointermove', joyMove);
  s.input.on('pointerup', joyEnd);
}
function joyStart(p) {
  joyActive = true;
  joyOrigin = { x: p.x, y: p.y };
  joyVec = { x: 0, y: 0 };
  joyBase.setPosition(p.x, p.y).setVisible(true);
  joyKnob.setPosition(p.x, p.y).setVisible(true);
}
function joyMove(p) {
  if (!joyActive || !p.isDown) return;
  let dx = p.x - joyOrigin.x, dy = p.y - joyOrigin.y;
  const len = Math.hypot(dx, dy);
  const k = len > JOY_R ? JOY_R / len : 1;
  dx *= k; dy *= k;
  joyKnob.setPosition(joyOrigin.x + dx, joyOrigin.y + dy);
  const m = Math.hypot(dx, dy) / JOY_R;
  joyVec = m < 0.12 ? { x: 0, y: 0 } : { x: dx / JOY_R, y: dy / JOY_R };
}
function joyEnd() {
  joyActive = false;
  joyVec = { x: 0, y: 0 };
  if (joyBase) { joyBase.setVisible(false); joyKnob.setVisible(false); }
}

function movePlayer(dt) {
  if (dead || locked) { if (joyActive) joyEnd(); return; }
  let vx = 0, vy = 0;
  if (ctrl === 'joy') {
    vx = joyVec.x; vy = joyVec.y;
  } else if (D(player.x, player.y, target.x, target.y) > 4) {
    const a = Phaser.Math.Angle.Between(player.x, player.y, target.x, target.y);
    vx = Math.cos(a); vy = Math.sin(a);
  }
  if (vx || vy) {
    player.x = Phaser.Math.Clamp(player.x + vx * 100 * dt / 1000, 12, 348);
    player.y = Phaser.Math.Clamp(player.y + vy * 100 * dt / 1000, 12, 628);
    stepT += dt * Math.min(1, Math.hypot(vx, vy));
    if (stepT > 340) { stepT = 0; step(); }
  }
}

// ---- checkpoint wrappers ----
const _buildRoom = buildRoom;
buildRoom = function (i) { _buildRoom(i); joyEnd(); saveGame(i); };
const _endGame = endGame;
endGame = function () { clearSave(); _endGame(); };
