// Every sound is synthesised here as plain samples, so the app needs no audio files and works offline.
const Sound = (() => {
  const T = Math.PI * 2;
  let rnd = 1; const noise = () => (rnd = (rnd * 16807) % 2147483647) / 1073741823.5 - 1;
  const make = (sr, sec, f) => { const a = new Float32Array(Math.ceil(sr * sec)); let m = 0; rnd = 1; for (let i = 0; i < a.length; i++) { a[i] = f(i / sr); m = Math.max(m, Math.abs(a[i])); } const fade = Math.floor(sr * 0.06); for (let i = 0; i < a.length; i++) a[i] *= 0.97 / m * Math.min(1, (a.length - 1 - i) / fade); return a; };
  const gate = (t, a, b) => t < a || t > b ? 0 : Math.min(1, (t - a) / 0.012, (b - t) / 0.05);
  const beep = (hz, len) => t => gate(t, 0, len) * Math.tanh(2 * Math.sin(T * hz * t));
  const strike = (t, hz, parts, decay) => t < 0 ? 0 : Math.min(1, t / 0.004) * parts.reduce((s, [r, g], i) => s + g * Math.sin(T * hz * r * t + i) * Math.exp(-t * decay * (1 + i * 0.45)), 0);
  const GONG = [[1, 1], [1.48, 0.8], [2.02, 0.7], [2.74, 0.6], [3.76, 0.45], [5.1, 0.3]];
  const horn = (t, spans) => { const g = spans.reduce((s, [a, b]) => s + gate(t, a, b), 0); if (!g) return 0; let v = 0; for (const f of [311, 370, 466]) for (let h = 1; h <= 9; h++) v += Math.sin(T * f * h * t + h) / Math.pow(h, 0.75); return g * Math.tanh(v * 0.9); };
  const whistle = (t, spans) => spans.reduce((s, [a, b]) => { const g = gate(t, a, b); return g ? s + g * (Math.sin(T * 2650 * t + 9 * Math.sin(T * 34 * t)) + 0.6 * Math.sin(T * 3150 * t + 7 * Math.sin(T * 34 * t)) + 0.25 * noise()) : s; }, 0);
  const taiko = (t, g = 1) => t < 0 ? 0 : g * Math.tanh(3 * Math.exp(-t * 7) * Math.sin(T * (75 * t + 9 * (1 - Math.exp(-t * 18)))) + 1.6 * Math.exp(-t * 22) * Math.sin(T * 330 * t) + 0.9 * noise() * Math.exp(-t * 55));
  const LIST = {
    beep: sr => make(sr, 0.16, beep(880, 0.15)),
    tick: sr => make(sr, 0.1, beep(1175, 0.09)),
    tock: sr => make(sr, 0.3, beep(1568, 0.28)),
    warn: sr => make(sr, 0.75, t => beep(988, 0.18)(t) + beep(988, 0.18)(t - 0.25) + beep(1319, 0.22)(t - 0.5)),
    start: sr => make(sr, 2.2, t => Math.tanh(1.6 * strike(t, 330, GONG, 2.2))),
    round: sr => make(sr, 1.3, t => horn(t, [[0, 1.2]])),
    horn: sr => make(sr, 4.4, t => horn(t, [[0, 0.8], [1, 1.8], [2, 4.3]])),
    gong: sr => make(sr, 6, t => Math.tanh(2 * (strike(t, 196, GONG, 0.8) + strike(t - 1.1, 196, GONG, 0.8) + strike(t - 2.2, 196, GONG, 0.7)))),
    whistle: sr => make(sr, 3.4, t => whistle(t, [[0, 0.45], [0.65, 1.1], [1.3, 3.3]])),
    half: sr => make(sr, 0.9, t => beep(784, 0.16)(t) + beep(784, 0.16)(t - 0.22) + beep(1047, 0.4)(t - 0.44)),
    siren: sr => { let ph = 0; return make(sr, 4.6, t => { const f = 620 + 480 * Math.abs(Math.sin(Math.PI * t / 0.75)); ph += T * f / sr; return gate(t, 0, 4.5) * Math.tanh(1.8 * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph))); }); },
    taiko: sr => make(sr, 4.6, t => { let v = 0; for (const h of [0, 0.5, 1, 1.35, 1.65, 1.9, 2.1, 2.27, 2.42, 2.56, 2.7, 3.2]) v += taiko(t - h, h > 3 ? 1.3 : 1); return Math.tanh(v); }),
  };
  let ac, out, keep, buf = {}, live = [];
  // iPhone: "playback" lets the horn sound with the ringer switch on silent; the silent loop does the same on older versions
  const unlock = async () => {
    try { navigator.audioSession.type = "playback"; } catch {}
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
      ac = new C(); out = ac.createGain(); out.connect(ac.destination);
      for (const n in LIST) { const d = LIST[n](ac.sampleRate), b = ac.createBuffer(1, d.length, ac.sampleRate); b.getChannelData(0).set(d); buf[n] = b; }
    }
    if (ac.state !== "running") await Promise.race([ac.resume().catch(() => {}), new Promise(r => setTimeout(r, 600))]);
    return ac.state === "running";
  };
  const silent = on => {
    if (!on) { keep?.pause(); return; }
    if (!keep) { const n = 8000, v = new DataView(new ArrayBuffer(44 + n)), s = (o, x) => [...x].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, "RIFF"); v.setUint32(4, 36 + n, true); s(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, "data"); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); keep = new Audio(URL.createObjectURL(new Blob([v], { type: "audio/wav" }))); keep.loop = true; }
    keep.play().catch(() => {});
  };
  const play = (name, delay = 0) => { if (!ac) return; const s = ac.createBufferSource(); s.buffer = buf[name]; s.connect(out); s.start(ac.currentTime + Math.max(0, delay)); live.push(s); s.onended = () => (live = live.filter(x => x !== s)); return s; };
  return { LIST, unlock, silent, play, stop: () => { live.forEach(s => { try { s.stop(); } catch {} }); live = []; }, volume: v => out && (out.gain.value = v * v), ready: () => ac?.state === "running", time: () => ac ? ac.currentTime : 0 };
})();
if (typeof module !== "undefined") module.exports = Sound;
