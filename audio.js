let AC, master, noiseBuf, crickSwitch;

function audioInit() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  AC = new (window.AudioContext || window.webkitAudioContext)();
  master = AC.createGain(); master.gain.value = soundOn ? 0.9 : 0; master.connect(AC.destination);

  const len = AC.sampleRate * 2;
  noiseBuf = AC.createBuffer(1, len, AC.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

  const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 350;
  const wg = AC.createGain(); wg.gain.value = 0.07;
  src.connect(lp); lp.connect(wg); wg.connect(master); src.start();
  const lfo = AC.createOscillator(); lfo.frequency.value = 0.15;
  const lg = AC.createGain(); lg.gain.value = 0.04;
  lfo.connect(lg); lg.connect(wg.gain); lfo.start();

  const co = AC.createOscillator(); co.frequency.value = 4300;
  const cg = AC.createGain(); cg.gain.value = 0.008;
  const mod = AC.createOscillator(); mod.type = 'square'; mod.frequency.value = 14;
  const mg = AC.createGain(); mg.gain.value = 0.008;
  crickSwitch = AC.createGain(); crickSwitch.gain.value = 0;
  mod.connect(mg); mg.connect(cg.gain);
  co.connect(cg); cg.connect(crickSwitch); crickSwitch.connect(master);
  co.start(); mod.start();
  setInterval(() => {
    const on = state === 'play' && !ghostOn && !dead && Math.random() < 0.6;
    crickSwitch.gain.setTargetAtTime(on ? 1 : 0, AC.currentTime, 0.3);
  }, 3000);
}

function tone(type, f1, f2, dur, vol) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, AC.currentTime);
  if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, AC.currentTime + dur);
  g.gain.setValueAtTime(vol, AC.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
  o.connect(g); g.connect(master);
  o.start(); o.stop(AC.currentTime + dur);
}

function noiseBurst(dur, freq, vol) {
  if (!AC) return;
  const s = AC.createBufferSource(); s.buffer = noiseBuf;
  const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  const g = AC.createGain();
  g.gain.setValueAtTime(vol, AC.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(); s.stop(AC.currentTime + dur);
}

function rumble() { tone('sawtooth', 110, 45, 1.5, 0.4); }
function scare() {
  tone('square', 900, 120, 0.8, 0.5);
  tone('sawtooth', 1300, 200, 0.6, 0.25);
  noiseBurst(0.8, 3000, 0.5);
  rumble();
}
function step() { noiseBurst(0.08, 500, 0.25); }
function thump(v) { tone('triangle', 180, 70, 0.18, v); noiseBurst(0.09, 700, v * 0.55); }
function heartbeat() {
  thump(0.9);
  setTimeout(() => thump(0.6), 170);
  scn.cameras.main.shake(90, 0.004);
}
function creak() {
  tone('sawtooth', 150, 90, 0.9, 0.12);
  setTimeout(() => tone('sawtooth', 110, 200, 0.6, 0.1), 300);
}
function bell() {
  tone('sine', 880, 880, 3, 0.3);
  tone('sine', 1760, 1760, 2, 0.12);
  tone('sine', 2640, 2640, 1.2, 0.06);
}
function chime() { tone('triangle', 600, 900, 0.2, 0.2); }
function whisper() { noiseBurst(1.5, 2500, 0.15); }
