{
const $ = id => document.getElementById(id), root = document.documentElement;
// ---------- text ----------
const TEXT = {
  pt: { ready: "Pronto", prep: "Prepare-se", rest: "Descanso", paused: "Pausado", over: "Tempo!", start: "Começar", pause: "Pausar", resume: "Continuar", next: "Próxima luta", reset: "Zerar", skip: "Pular", shuffle: "Trocar lutadores", settings: "Ajustes", close: "Fechar", mute: "Desligar o som", unmute: "Ligar o som", less: "1 minuto a menos", more: "1 minuto a mais", round: "Round", of: "de", vs: "x", belt: "faixa", nextUp: "A seguir: round", tap: "Toque na tela para religar o som",
    rounds: "Rounds", restT: "Descanso entre rounds", prepT: "Contagem antes de começar", warn: "Aviso de 1 minuto", count: "Bipes nos últimos 10 segundos", horn: "Som do fim", vol: "Volume", vib: "Vibrar", lang: "Idioma", test: "Ouvir", none: "Não", today: n => n === 1 ? "1 luta hoje" : n + " lutas hoje", beltTime: "Tempo oficial da faixa", look: "Visual", looks: { fight: "Lutadores", board: "Placar de academia" }, fightWord: "Luta", arena: "Cenário", gis: "Kimonos", random: "Aleatório", arenas: ["Grande Onda", "Fuji Vermelho", "Neve", "Chuva na ponte", "Tempestade sob o Fuji", "Vento em Ejiri", "Torii de Noboto", "Fuji ao entardecer", "Reflexo no lago", "Passo de Inume"], fight: "LUTA!", time: "TEMPO!", half: "Aviso na metade do tempo", again: "De novo para zerar", fullOn: "Tela cheia", fullOff: "Sair da tela cheia", horns: { horn: "Buzina", siren: "Sirene", gong: "Gongo", whistle: "Apito", taiko: "Taiko" }, credits: "Créditos",
    hint: "Deixe o app aberto durante a luta. A tela fica acesa sozinha quando o aparelho permite.", install: "Para instalar no iPhone, toque em Compartilhar no Safari e depois em Adicionar à Tela de Início.",
    gi: { White: "Branco", Black: "Preto", Blue: "Azul", Navy: "Marinho", Green: "Verde", Pink: "Rosa", Red: "Vermelho", Grey: "Cinza" }, bl: ["branca", "azul", "roxa", "marrom", "preta"],
    pos: { "Standing": "Em pé", "Knee on belly": "Joelho na barriga", "Single leg": "Single leg", "Turtle": "Tartaruga", "Back control": "Pegada nas costas", "Side control": "Cem quilos", "D'Arce choke": "Estrangulamento D'Arce", "Triangle": "Triângulo", "Closed guard": "Guarda fechada", "Omoplata": "Omoplata", "Mount": "Montada", "Armbar": "Chave de braço", "Guillotine": "Guilhotina", "Half guard": "Meia-guarda", "Rear naked choke": "Mata-leão", "North-south": "Norte-sul", "Butterfly guard": "Guarda borboleta" } },
  en: { ready: "Ready", prep: "Get ready", rest: "Rest", paused: "Paused", over: "Time!", start: "Start", pause: "Pause", resume: "Resume", next: "Next match", reset: "Reset", skip: "Skip", shuffle: "New fighters", settings: "Settings", close: "Close", mute: "Turn sound off", unmute: "Turn sound on", less: "1 minute less", more: "1 minute more", round: "Round", of: "of", vs: "vs", belt: "belt", nextUp: "Next: round", tap: "Tap the screen to turn the sound back on",
    rounds: "Rounds", restT: "Rest between rounds", prepT: "Countdown before the start", warn: "1 minute warning", count: "Beeps in the last 10 seconds", horn: "End sound", vol: "Volume", vib: "Vibrate", lang: "Language", test: "Play", none: "None", today: n => n === 1 ? "1 match today" : n + " matches today", beltTime: "Official time for the belt", look: "Look", looks: { fight: "Fighters", board: "Gym scoreboard" }, fightWord: "Fight", arena: "Backdrop", gis: "Gis", random: "Random", arenas: ["Great Wave", "Red Fuji", "Snow", "Rain on the bridge", "Storm below Fuji", "Wind at Ejiri", "Torii at Noboto", "Fuji at dusk", "Reflection in the lake", "Inume Pass"], fight: "FIGHT!", time: "TIME!", half: "Halfway warning", again: "Again to reset", fullOn: "Full screen", fullOff: "Leave full screen", horns: { horn: "Horn", siren: "Siren", gong: "Gong", whistle: "Whistle", taiko: "Taiko" }, credits: "Credits",
    hint: "Keep the app open during the match. The screen stays on by itself where the device allows it.", install: "To install on iPhone, tap Share in Safari, then Add to Home Screen.", gi: {}, bl: ["White", "Blue", "Purple", "Brown", "Black"], pos: {} } };
const VERSION = "2027-01-01.5";
const CREDITS = "3D fighters: “Brazilian Jiu-jitsu Fighter Free” and “Brazilian Jiu-Jitsu Fighter BJJ Gi 3D Character” by Tulio Portela (Sketchfab, CC BY 4.0), posed and recoloured. Positions: GrappleMap by Eelis van der Weegen (public domain). Prints: Hokusai and Hiroshige, The Metropolitan Museum of Art, Open Access (public domain). Props: Microsoft Fluent Emoji (MIT). Fonts: Titan One, Rubik, Anton, Lilita One, Bowlby One, M PLUS Rounded 1c (OFL).";
// ---------- the show, as in the widget ----------
const WAYS = [["White", "Blue", 0], ["Black", "White", 4], ["Black", "Blue", 2], ["White", "Navy", 3], ["Blue", "Black", 4], ["White", "Black", 4], ["Green", "White", 2], ["Pink", "Black", 1], ["Navy", "Red", 3], ["Red", "Grey", 0]];
const BELTS = ["#F4F4EE", "#2F6FED", "#9B4DE0", "#8A5A2B", "#17181C"];
const RED = ["#E5383B", "#FFCB2E", "#9E1F22", "#6F1417"], BLUE = ["#2F6FED", "#FFCB2E", "#1B479F", "#123273"], WHITE = ["#F4F4EE", "#FFCB2E", "#B9BDC9", "#8D93A3"], STONE = ["#C8CCD8", "#8D93A6", "#6A7084"];
const ARENAS = [{ img: "wave", ground: ["#17396B", "#0E2244"], mat: RED }, { img: "fuji", ground: ["#93342A", "#551B16"], mat: BLUE }, { img: "kanbara", fall: "snow", ground: ["#3D4350", "#22262F"], mat: RED }, { img: "ohashi", fall: "rain", ground: ["#1E4A52", "#102A2F"], mat: WHITE },
  { img: "storm", ground: ["#5A2A22", "#2A1210"], mat: WHITE }, { img: "ejiri", ground: ["#4E6B5A", "#22342B"], mat: RED }, { img: "torii", ground: ["#2B5C7A", "#14303F"], mat: RED }, { img: "dusk", ground: ["#5B3A3A", "#2A1A1E"], mat: BLUE },
  { img: "lake", ground: ["#2F6F7A", "#153A42"], mat: RED }, { img: "inume", ground: ["#3F6B3A", "#1D351B"], mat: BLUE }];
// what each of the 40 frames of the 6 rolls shows, as "name*count"
const ROLLS = ["Standing*4|Knee on belly*3|Single leg*2|Turtle*5|Back control*14|Turtle*6|Side control*5|D'Arce choke*1", "Standing*8|Side control*6|Triangle*10|Closed guard*4|Omoplata*4|Mount*5|Armbar*3", "Standing*4|Knee on belly*3|Single leg*3|Guillotine*10|Side control*8|Turtle*11|D'Arce choke*1", "Standing*7|Side control*7|Turtle*4|Single leg*4|Mount*5|Half guard*8|Closed guard*5", "Standing*3|Back control*3|Rear naked choke*7|Standing*10|Half guard*7|Side control*9|North-south*1", "Standing*11|Closed guard*7|Butterfly guard*6|Turtle*3|Back control*11|Mount*2"]
  .map(s => s.split("|").flatMap(p => { const [n, c] = p.split("*"); return Array(+c).fill(n); }));
// one system for every screen: 3 colours. The field (page), the text on it, and the digits say the state of the match.
const PAPER = "#EDE4D0", INK = "#171614", HOT = "#C9291B", BY = { kanbara: "Hiroshige", ohashi: "Hiroshige" };
const tone = m => m.paused ? { g: INK, on: PAPER, dig: "#8C867A" } : m.state === "fight" ? (m.left <= 10000 ? { g: HOT, on: "#FFF8E8", dig: "#FFF8E8" } : { g: INK, on: PAPER, dig: PAPER }) : m.state === "over" ? { g: HOT, on: "#FFF8E8", dig: INK } : m.state === "prep" ? { g: PAPER, on: INK, dig: HOT } : { g: PAPER, on: INK, dig: INK };
const BEAT = 5000, dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cast = seed => { const r = dice((seed * 7 + 3) % 2147483646 + 1); r(); r(); r(); const pick = n => Math.floor(r() * n); return { kind: pick(ARENAS.length), roll: pick(6), way: pick(10) }; };
// ---------- state ----------
const DEF = { min: 5, rounds: 1, rest: 60, prep: 5, warn: true, half: false, count: true, horn: "horn", vol: 1, mute: false, vib: true, lang: "pt", look: "fight", arena: "r", way: "r", seed: Date.now() % 2147483000 + 1 };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = () => { try { localStorage.setItem("jj.cfg", JSON.stringify(cfg)); localStorage.setItem("jj.run", JSON.stringify(run)); } catch {} };
const cfg = { ...DEF, ...load("jj.cfg", {}) }; if (cfg.av !== 2) { cfg.arena = "r"; cfg.av = 2; }   // the list of backdrops changed: a saved choice no longer points at the same picture
let run = load("jj.run", null);   // {start, held (ms elapsed while paused, or null), segs}
if (run && run.held == null && Date.now() - run.start > run.segs.reduce((s, g) => s + g.ms, 0) + 60000) run = null;
const L = () => TEXT[cfg.lang];
const plan = () => { const a = []; if (cfg.prep) a.push({ t: "prep", ms: cfg.prep * 1000, n: 1 }); for (let i = 1; i <= cfg.rounds; i++) { a.push({ t: "fight", ms: cfg.min * 60000, n: i }); if (i < cfg.rounds && cfg.rest) a.push({ t: "rest", ms: cfg.rest * 1000, n: i + 1 }); } let at = 0; for (const g of a) { g.at = at; at += g.ms; } return a; };
const elapsed = () => run.held ?? Date.now() - run.start;
const read = () => {
  const c = cast(cfg.seed); if (ARENAS[cfg.arena]) c.kind = +cfg.arena; if (WAYS[cfg.way]) c.way = +cfg.way; const base = { ...c, state: "idle", left: cfg.min * 60000, frame: "s", where: "", k: 0, n: 1, of: cfg.rounds };
  if (!run) return base;
  const e = elapsed(), of = run.segs[run.segs.length - 1].n, g = run.segs.find(g => e < g.at + g.ms);
  if (!g) return { ...base, state: "over", left: 0, frame: "w", of, n: of };
  const left = g.at + g.ms - e, k = Math.floor((e - g.at) / BEAT), o = { ...base, state: g.t, paused: run.held != null, left, n: g.n, of, seg: g };
  if (g.t !== "fight") return o;
  const r = (c.roll + g.n - 1 + Math.floor(k / 40)) % 6, i = k % 40;
  return { ...o, k: k + (g.n - 1) * 100, frame: `${r}_${i}`, r, i, where: ROLLS[r][i] };
};
// ---------- sound: all cues of the match are booked ahead on the audio clock, so a busy or throttled page is never late ----------
const cues = segs => { const q = [], last = segs.length - 1;
  segs.forEach((g, i) => { const end = g.at + g.ms;
    if (g.t === "fight") { if (!i || segs[i - 1].t !== "fight") q.push([g.at, "start"]); if (cfg.half) q.push([g.at + g.ms / 2, "half"]); if (cfg.warn && g.ms > 60000) q.push([end - 60000, "warn"]); if (cfg.count) for (let s = 10; s; s--) q.push([end - s * 1000, s > 3 ? "tick" : "tock"]); q.push([end, i === last ? cfg.horn : "round"]); }
    else for (let s = 3; s; s--) q.push([end - s * 1000, "beep"]); });
  return q; };
let booked = null;   // audio time that stands for elapsed 0
const book = () => { Sound.stop(); booked = null; if (!run || run.held != null || !Sound.ready()) return; const e = elapsed(); Sound.volume(cfg.mute ? 0 : cfg.vol); booked = Sound.time() - e / 1000; for (const [at, name] of cues(run.segs)) if (at >= e - 30) Sound.play(name, (at - e) / 1000); };
const wake = async () => { const ok = await Sound.unlock(); Sound.volume(cfg.mute ? 0 : cfg.vol); if (ok && booked == null) book(); return ok; };
// after a phone call or a locked screen the audio clock has stood still: book the rest again, and sound the horn late rather than never
const check = m => { if (!run || run.held != null || !Sound.ready() || booked == null) return; const e = elapsed(), heard = (Sound.time() - booked) * 1000, total = run.segs[run.segs.length - 1]; if (Math.abs(e - heard) < 200) return; const end = total.at + total.ms, missed = heard < end && e >= end && e - end < 60000; book(); if (missed) Sound.play(cfg.horn); };
// ---------- screen lock ----------
let lock = null, asking = false;
const stayOn = async on => { try { if (on && !lock && !asking && document.visibilityState === "visible") { asking = true; const l = await navigator.wakeLock.request("screen"); lock = l; l.addEventListener("release", () => { if (lock === l) lock = null; }); } else if (!on && lock) { const l = lock; lock = null; await l.release(); } } catch {} asking = false; };
// ---------- picture ----------
const cv = $("stage"), cx = cv.getContext("2d"), bg = document.createElement("canvas"), pics = {}, calm = matchMedia("(prefers-reduced-motion: reduce)");
const pic = src => { if (!pics[src]) { const im = new Image(), p = pics[src] = { im, ok: false }; im.onload = () => { p.ok = true; bgKey = ""; dirty = true; }; im.onerror = () => { setTimeout(() => { delete pics[src]; dirty = true; }, 3000); }; im.src = src; } return pics[src]; };
let party = 0, W = 0, H = 0, D = 1, box = {}, bgKey = "", dirty = true, shown = null, prev = null, since = 0, idleBox = null;
const cell = (m, k) => k === "s" || k === "w" ? { src: `f/sw_${m.way}.webp`, x: k === "s" ? 0 : 1, y: 0 } : (([r, i]) => ({ src: `f/r${r}_${i < 20 ? 0 : 1}_${m.way}.webp`, x: i % 20 % 4, y: Math.floor(i % 20 / 4) }))(k.split("_").map(Number));
const measure = m => { const p = $("panel").getBoundingClientRect(), wide = W > H, pad = wide ? 16 : Math.round(p.left) || 16, y0 = wide ? pad : Math.round($("clock").getBoundingClientRect().bottom + 12), g = wide ? { x: pad, y: y0, w: Math.round(W * 0.54 - pad), h: H - 2 * pad } : { x: pad, y: y0, w: W - 2 * pad, h: Math.max(120, Math.round(p.top - 10 - y0)) }; const s = Math.min(g.w / 120, g.h * 0.96 / 92); return { ...g, s, ox: g.x + g.w / 2 - 80 * s, oy: g.y + Math.max(0, (g.h - 92 * s) / 2) - 7 * s }; };
const poly = (c, pts, fill, stroke, lw) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); if (fill) { c.closePath(); c.fillStyle = fill; c.fill(); } else { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const back = m => {
  const ar = ARENAS[m.kind], b = box, c = bg.getContext("2d"); bg.width = W * D; bg.height = H * D; c.setTransform(D, 0, 0, D, 0, 0);
  c.clearRect(0, 0, W, H); c.fillStyle = ar.ground[0]; c.fillRect(b.x, b.y, b.w, b.h);
  c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip();
  if (ar.img) { const p = pic(`art/${ar.img}.jpg`); if (p.ok) { const k = Math.max(b.w / p.im.width, b.h / p.im.height), w = p.im.width * k, h = p.im.height * k; c.drawImage(p.im, b.x + (b.w - w) / 2, b.y + (b.h - h) * 0.3, w, h); } }
  c.restore();
  c.save(); c.translate(b.ox, b.oy); c.scale(b.s, b.s);
  const m4 = ar.mat, d4 = (y, w, h, f) => poly(c, [[80 - w, y], [80, y - h], [80 + w, y], [80, y + h]], f), slab = (y, w, h, t, c1, c2) => { poly(c, [[80 - w, y], [80, y + h], [80, y + h + t], [80 - w, y + t]], c1); poly(c, [[80 + w, y], [80, y + h], [80, y + h + t], [80 + w, y + t]], c2); };
  slab(72.5, 58, 21.2, 4, STONE[1], STONE[2]); d4(72.5, 58, 21.2, STONE[0]); slab(68, 50, 18.3, 4.5, m4[2], m4[3]); d4(68, 50, 18.3, m4[0]); d4(68, 36.5, 13.4, m4[1]);
  for (const f of [1 / 3, 2 / 3]) { poly(c, [[30 + 50 * f, 68 + 18.3 * f], [80 + 50 * f, 49.7 + 18.3 * f]], 0, m4[2], 0.4); poly(c, [[30 + 50 * f, 68 - 18.3 * f], [80 + 50 * f, 86.3 - 18.3 * f]], 0, m4[2], 0.4); }
  poly(c, [[30.6, 68.3], [80, 86.3], [129.4, 68.3]], 0, "#FFFFFF73", 0.7); c.restore();
};
const fighters = (key, m, a, pop) => { const q = cell(m, key), p = pic(q.src); if (!p.ok) return false; const S = 98.6 * pop; cx.globalAlpha = a; cx.drawImage(p.im, q.x * 448, q.y * 448, 448, 448, 80 - S / 2, 53 + 49.3 - S * 0.985 - 0.7, S, S); cx.globalAlpha = 1; return true; };
const paint = (m, now) => {
  if (cfg.look === "board") return;
  const nextBox = measure(m), bk = [m.kind, W, H, D, Math.round(nextBox.h), Math.round(nextBox.y)].join(); if (bk !== bgKey) { box = nextBox; bgKey = bk; back(m); dirty = true; }
  const key = m.way + ":" + m.frame; if (!shown || shown.key !== key) { if (pic(cell(m, m.frame).src).ok) { prev = shown; shown = { key, m: { way: m.way }, frame: m.frame }; since = now; } }
  if (m.r != null && m.i >= 8 && m.i < 20) pic(`f/r${m.r}_1_${m.way}.webp`); if (m.i >= 28) pic(`f/r${(m.r + 1) % 6}_0_${m.way}.webp`);
  const fall = !calm.matches && ARENAS[m.kind].fall, t = calm.matches ? 1 : Math.min(1, (now - since) / 420); if (!dirty && !fall && t >= 1 && !paint.moving && now > party + 100) return; paint.moving = t < 1; dirty = false;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(bg, 0, 0); cx.setTransform(D * box.s, 0, 0, D * box.s, D * box.ox, D * box.oy);
  const art = (n, x, y, s) => { const p = pic(`art/${n}.png`); if (p.ok) cx.drawImage(p.im, x - s / 2, y - s / 2, s, s); };
  const u = 1 - Math.pow(1 - t, 3); if (prev && t < 1) fighters(prev.frame, prev.m, 1 - Math.max(0, t - 0.4) / 0.6, 1); if (shown) fighters(shown.frame, shown.m, prev ? Math.min(1, t * 1.8) : 1, 1 + 0.05 * Math.sin(Math.PI * u) * (prev ? 1 : 0));
  if (now < party) { cx.setTransform(D, 0, 0, D, 0, 0); const t2 = (now - (party - 7000)) / 1000, r = dice(9), cols = [PAPER, INK, HOT, PAPER, INK, "#FFF8E8"]; cx.save(); cx.beginPath(); cx.rect(box.x, box.y, box.w, box.h); cx.clip(); cx.globalAlpha = Math.min(1, (party - now) / 1200);
    for (let i = 0; i < 110; i++) { const x0 = box.x + r() * box.w, v = 150 + r() * 260, d = r() * 1.6, sp = 2 + r() * 6, sz = 6 + r() * 8, tt = t2 - d; r(); if (tt < 0) continue; const y = box.y - 20 + v * tt + 40 * tt * tt, x = x0 + Math.sin(tt * sp + i) * 26; if (y > H + 20) continue; cx.save(); cx.translate(x, y); cx.rotate(tt * sp); cx.fillStyle = cols[i % 6]; cx.fillRect(-sz / 2, -sz / 4 * Math.cos(tt * sp * 1.7), sz, sz / 2 * Math.cos(tt * sp * 1.7)); cx.restore(); } cx.restore(); cx.globalAlpha = 1; }
  if (fall) { cx.setTransform(D, 0, 0, D, 0, 0); cx.save(); cx.beginPath(); cx.rect(box.x, box.y, box.w, box.h); cx.clip(); const r = dice(77), snow = fall === "snow"; cx.strokeStyle = snow ? "#fffd" : "#D5DEF0aa"; cx.lineCap = "round"; cx.beginPath();
    for (let i = 0; i < 46; i++) { const v = (snow ? 0.03 : 0.5) * (0.7 + r() * 0.6), y = box.y + (r() * box.h + now * v) % (box.h + 40) - 20, x = box.x + (r() * box.w + (snow ? Math.sin(now / 1400 + i) * 12 : -(y - box.y) * 0.3) + box.w) % box.w; cx.moveTo(x, y); cx.lineTo(x + (snow ? 0.1 : -5), y + (snow ? 0.1 : 17)); } cx.lineWidth = snow ? 4 : 1.4; cx.stroke(); cx.restore(); }
};
const trim = m => { const keep = m.r == null ? [] : [`r${m.r}_`, `r${(m.r + 1) % 6}_`]; for (const s in pics) if (s.startsWith("f/r") && !(s.endsWith(`_${m.way}.webp`) && keep.some(k => s.includes(k)))) { pics[s].im.src = ""; delete pics[s]; } };
// ---------- clock face: block numerals, new face and colours with every position ----------
const FACE = [0, 1, 2, 3, 4].map(i => ({ f: "F" + i, w: 0.7, c: 0.3 })), mc = document.createElement("canvas").getContext("2d");
document.fonts && Promise.all(FACE.map(a => document.fonts.load(`100px ${a.f}`))).then(() => { for (const a of FACE) { mc.font = `100px ${a.f}`; a.w = Math.max(..."0123456789".split("").map(d => mc.measureText(d).width)) / 100 + 0.01; a.c = mc.measureText(":").width / 100 + 0.02; } clockKey = ""; });
let clockKey = "";
const clock = m => {
  const s = Math.ceil(m.left / 1000), txt = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"), board = cfg.look === "board", a = FACE[2], ink = [tone(m).dig], el = $("clock");
  const wide = W > H, room = el.clientWidth, key = [txt.length, a.w, ink[0], room, H, board, run ? run.start + run.segs.length : cfg.min].join();
  if (key !== clockKey) { clockKey = key; const long = (run ? Math.max(...run.segs.map(g => g.ms)) : cfg.min * 60000) >= 600000, em = 3 * a.w + a.c, sx = long ? em / (4 * a.w + a.c) : 1, cap = H * (board ? (wide ? (H < 500 ? 0.36 : 0.5) : 0.42) : wide ? (H < 500 ? 0.44 : 0.56) : 0.33), size = Math.min(room / em, cap / 0.84), sy = Math.max(1, Math.min(1.45, cap / (size * 0.84))), d = 0; el.style.cssText = `font-family:${a.f};font-size:${size}px;height:${size * 0.84 * sy}px;transform:scale(${sx.toFixed(3)},${sy.toFixed(3)});color:${ink[0]}`; el.replaceChildren(...[...txt].map(ch => { const b = document.createElement("b"); b.style.width = (ch === ":" ? a.c : a.w) + "em"; b.textContent = ch; return b; })); el.dataset.t = txt; }
  else if (el.dataset.t !== txt) { [...txt].forEach((ch, i) => { const b = el.children[i]; if (b.textContent !== ch) b.textContent = ch; }); el.dataset.t = txt; }
};
// ---------- controls ----------
const ICON = { play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>', reset: '<path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 3.5v5h5"/>', shuffle: '<path d="M3 7h3.5L15 17h5M3 17h3.5L9 14M12.5 10 15 7h5M17.5 4 20.5 7l-3 3M17.5 14l3 3-3 3"/>', next: '<path d="M4 12h15M13 6l6 6-6 6"/>', skip: '<path d="M5 5v14l10-7zM19 5v14"/>', gear: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>', loud: '<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>', quiet: '<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>' };
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`, face = (id, icon, label, text) => { const k = icon + label + text, el = $(id); if (el.dataset.k === k) return; el.dataset.k = k; el.innerHTML = svg(icon) + (text ? `<span>${label}</span>` : ""); el.setAttribute("aria-label", label); };
const set = (id, v) => { const el = $(id); if (el.textContent !== v) { const first = !el.textContent; el.textContent = v; if (id === "title" && !first && !calm.matches && el.animate) el.animate([{ opacity: 0, transform: "translateY(40%)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); } };
const reroll = () => { cfg.seed = (cfg.seed * 31 + Date.now()) % 2147483000 + 1; };
const go = async () => { const m = read();
  if (m.state === "over") { Sound.stop(); run = null; reroll(); }
  else if (m.state === "idle") { run = { start: Date.now(), held: null, segs: plan() }; Sound.silent(true); await Sound.unlock(); if (run && elapsed() < 1500) run.start = Date.now(); book(); }
  else if (m.paused) { run.start = Date.now() - run.held; run.held = null; Sound.silent(true); await Sound.unlock(); book(); }
  else { run.held = elapsed(); Sound.stop(); booked = null; }
  save(); tick(); };
let armed = 0;
const side = () => { const m = read(); if (m.state === "idle") reroll(); else if ((m.state === "prep" || m.state === "rest") && !m.paused) { run.start -= m.left; book(); } else if (Date.now() > armed) { armed = Date.now() + 3000; setTimeout(tick, 3050); } else { armed = 0; run = null; Sound.stop(); booked = null; } save(); tick(); };
$("go").onclick = go; $("side").onclick = side;
const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement), fsCan = !!(root.requestFullscreen || root.webkitRequestFullscreen) && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
$("full").onclick = () => { try { const p = fsOn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (root.requestFullscreen || root.webkitRequestFullscreen).call(root); p?.catch?.(() => {}); } catch {} }; for (const ev of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(ev, () => tick());
const mute = () => { cfg.mute = !cfg.mute; Sound.volume(cfg.mute ? 0 : cfg.vol); save(); tick(); }; $("mute").onclick = mute;
const setMin = (v, scroll = true) => { v = Math.max(3, Math.min(30, v)); if (v !== cfg.min) { cfg.min = v; save(); } marks(); if (scroll) center(true); tick(); };
$("wheel").innerHTML = Array.from({ length: 28 }, (_, i) => `<button data-v="${i + 3}" tabindex="-1">${i + 3}</button>`).join("");
const BELT_MIN = [5, 6, 7, 8, 10];
$("belts").innerHTML = BELT_MIN.map((v, i) => `<button data-b="${i}" data-v="${v}"><i style="background:${BELTS[i]}"></i>${v}</button>`).join("");
$("belts").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.b; if (!WAYS[cfg.way]) for (let n = 0; n < 300 && WAYS[cast(cfg.seed).way][2] !== i; n++) cfg.seed = (cfg.seed * 31 + 7 + n) % 2147483000 + 1; setMin(BELT_MIN[i]); save(); };
const marks = () => { document.querySelectorAll("#belts button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === cfg.min)); document.querySelectorAll("#wheel button").forEach(b => { const on = +b.dataset.v === cfg.min; b.setAttribute("aria-pressed", on); if (b.parentNode.id === "wheel") b.textContent = b.dataset.v + (on ? " min" : ""); }); };
const center = smooth => $("wheel").scrollTo({ left: (cfg.min - 3) * 64, behavior: smooth && !calm.matches ? "smooth" : "instant" });
$("wheel").onclick = e => { const b = e.target.closest("button"); if (b) setMin(+b.dataset.v); };
let settle; $("wheel").onscroll = () => { clearTimeout(settle); settle = setTimeout(() => { if (!$("setup").hidden) setMin(Math.round($("wheel").scrollLeft / 64) + 3, false); }, 110); };
$("less").onclick = () => setMin(cfg.min - 1); $("more").onclick = () => setMin(cfg.min + 1); $("less").innerHTML = svg("left"); $("more").innerHTML = svg("right");
$("wheel").onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); setMin(cfg.min + d); } };
addEventListener("keydown", e => { if ($("sheet").open || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("select,input")) return; const k = e.key.toLowerCase();
  if (e.code === "Space" && !e.target.closest("button")) { e.preventDefault(); go(); } else if (k === "r") side(); else if (k === "m") mute(); else if (k === "f") $("full").click(); else if (!run && (k === "arrowup" || k === "arrowdown")) { e.preventDefault(); setMin(cfg.min + (k === "arrowup" ? 1 : -1)); } });
// ---------- settings ----------
const secs = s => s ? (s % 60 ? (s > 60 ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : s + " s") : s / 60 + " min") : L().none;
const STEPS = { rounds: [...Array(20)].map((_, i) => i + 1), rest: [0, 15, 30, 45, 60, 90, 120, 180, 240, 300], prep: [0, 3, 5, 10, 15, 30] };
const rows = () => { const t = L(), step = (k, label, val) => `<div class="row"><span>${label}</span><div class="step"><button data-s="${k}" data-d="-1" aria-label="${label} −">−</button><output>${val}</output><button data-s="${k}" data-d="1" aria-label="${label} +">+</button></div></div>`, sw = (k, label) => `<label class="row"><span>${label}</span><input type="checkbox" id="c-${k}" data-c="${k}" ${cfg[k] ? "checked" : ""}></label>`, sel = (k, label, o, more = "") => `<div class="row"><span id="l-${k}">${label}</span><select id="c-${k}" data-c="${k}" aria-labelledby="l-${k}">${Object.entries(o).map(([v, n]) => `<option value="${v}" ${cfg[k] === v ? "selected" : ""}>${n}</option>`).join("")}</select>${more}</div>`;
  $("rows").innerHTML = sel("look", t.look, t.looks) + sel("horn", t.horn, t.horns, `<button class="play" id="test">${t.test}</button>`) + `<label class="row"><span>${t.vol}</span><input type="range" id="c-vol" data-c="vol" min="0.1" max="1" step="0.05" value="${cfg.vol}"></label>` + step("rounds", t.rounds, cfg.rounds) + step("rest", t.restT, secs(cfg.rest)) + step("prep", t.prepT, secs(cfg.prep)) + sw("half", t.half) + sw("warn", t.warn) + sw("count", t.count) + (navigator.vibrate ? sw("vib", t.vib) : "") + sel("arena", t.arena, { r: t.random, ...t.arenas }) + sel("way", t.gis, { r: t.random, ...WAYS.map(w => `${t.gi[w[0]] || w[0]} ${t.vs} ${t.gi[w[1]] || w[1]}`) }) + sel("lang", t.lang, { pt: "Português", en: "English" });
  document.querySelectorAll("#belts button").forEach((b, i) => b.setAttribute("aria-label", `${t.beltTime} ${t.bl[i]}: ${BELT_MIN[i]} min`)); document.querySelectorAll("[data-t]").forEach(e => (e.textContent = t[e.dataset.t])); set("creditText", CREDITS + " Version " + VERSION + "."); set("hint", t.hint + (self === top && !matchMedia("(display-mode: standalone)").matches ? " " + t.install : "")); $("close").innerHTML = svg("x"); $("close").setAttribute("aria-label", t.close); $("less").setAttribute("aria-label", t.less); $("more").setAttribute("aria-label", t.more); root.lang = cfg.lang === "pt" ? "pt-BR" : "en"; };
let sample; const hear = async () => { await Sound.unlock(); Sound.volume(cfg.vol); try { sample?.stop(); } catch {} sample = Sound.play(cfg.horn); };
$("rows").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.id === "test") return hear(); const k = b.dataset.s, a = STEPS[k], i = Math.max(0, Math.min(a.length - 1, a.indexOf(cfg[k]) + +b.dataset.d)); cfg[k] = a[i]; b.parentNode.querySelector("output").textContent = k === "rounds" ? cfg[k] : secs(cfg[k]); save(); tick(); };
$("rows").onchange = e => { const k = e.target.dataset.c; if (!k) return; cfg[k] = e.target.type === "checkbox" ? e.target.checked : k === "vol" ? +e.target.value : e.target.value; save(); if (k === "lang") rows(); if (k === "look") { clockKey = bgKey = ""; dirty = true; } if (k === "horn" || k === "vol") { if (k === "vol") cfg.mute = false; if (read().state !== "fight") hear(); } if (run && k !== "lang" && k !== "vol") book(); if (k === "vol") Sound.volume(cfg.vol); tick(); };
$("open").onclick = () => { rows(); $("sheet").showModal(); }; $("sheet").onclick = e => { if (e.target === $("sheet")) $("sheet").close(); }; $("sheet").onclose = () => { try { sample?.stop(); } catch {} if (run && Sound.ready()) Sound.volume(cfg.mute ? 0 : cfg.vol); };
// a match that runs on after a reload has no sound until the first touch
for (const ev of ["touchend", "click", "keydown"]) addEventListener(ev, () => { if (run && run.held == null && !Sound.ready()) { Sound.silent(true); wake(); } }, true);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { dirty = true; if (run && run.held == null) wake().then(() => check()); tick(); } });
// ---------- loop ----------
let was = "", counted = 0, toast = null;
const day = () => { const d = new Date(); return d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate(); };
const stamp = (word, quick) => { const st = $("stamp"); st.textContent = word; st.classList.remove("go", "quick"); void st.offsetWidth; st.classList.add(quick ? "quick" : "go"); };
// swipe sideways on the scene: next or previous backdrop
let sx = null; $("stage").parentNode.addEventListener("pointerdown", e => { sx = e.target.closest("button,#panel,dialog") ? null : e.clientX; });
addEventListener("pointerup", e => { if (sx == null || cfg.look === "board") return; const d = e.clientX - sx; sx = null; if (Math.abs(d) < 50) return; const n = ARENAS.length, k = (read().kind + (d < 0 ? 1 : n - 1)) % n; cfg.arena = String(k); toast = { text: L().arenas[k], until: Date.now() + 2200 }; setTimeout(tick, 2300); save(); tick(); });
const tick = () => { const m = read(), t = L(), active = m.state === "fight" || m.state === "prep" || m.state === "rest", way = WAYS[m.way], gi = n => t.gi[n] || n, versus = `${gi(way[0])} ${t.vs} ${gi(way[1])}`;
  const phase = m.paused ? t.paused : m.of > 1 && m.state === "fight" ? `${t.round} ${m.n} ${t.of} ${m.of}` : m.state === "fight" ? "" : m.state === "idle" ? [cfg.rounds > 1 ? `${cfg.rounds} rounds` : "", cfg.day === day() && cfg.done ? t.today(cfg.done) : ""].filter(Boolean).join(" · ") : "", silent = run && active && !m.paused && !Sound.ready() && !cfg.mute, ph = toast && Date.now() < toast.until ? toast.text : silent ? t.tap : phase; if ($("phase").textContent !== ph) $("phase").innerHTML = ph ? `<span>${ph}</span>` : "";
  const board = cfg.look === "board"; root.classList.toggle("board", board);
  if (board) set("title", m.state === "over" ? t.over : m.state === "prep" ? t.prep : m.state === "rest" ? `${t.rest}. ${t.nextUp} ${m.n}` : m.state === "idle" ? "" : m.of > 1 ? `${t.round} ${m.n} ${t.of} ${m.of}` : t.fightWord); else
  set("title", m.state === "over" ? t.over : m.state === "prep" ? t.prep : m.state === "rest" ? t.rest : m.where ? t.pos[m.where] || m.where : "");
  const beltName = cfg.lang === "pt" ? `${t.belt} ${t.bl[way[2]]}` : `${t.bl[way[2]]} ${t.belt}`, sub = m.state === "rest" ? `${t.nextUp} ${m.n} ${t.of} ${m.of}` : m.where || m.state === "prep" || m.state === "over" ? `${versus}, ${beltName}` : beltName; if ($("sub").dataset.k !== sub) { $("sub").dataset.k = sub; $("sub").innerHTML = `<i style="background:${BELTS[way[2]]}"></i><span></span>`; $("sub").lastChild.textContent = sub; }
  const hide = m.state !== "idle"; if ($("setup").hidden !== hide) { $("setup").hidden = hide; if (!hide) requestAnimationFrame(() => center(false)); }
  if (active && !m.paused) face("go", "pause", t.pause, 1); else if (m.paused) face("go", "play", t.resume, 1); else if (m.state === "over") face("go", "next", t.next, 1); else face("go", "play", t.start, 1);
  $("side").hidden = m.state === "over"; if (m.state === "idle") face("side", "shuffle", t.shuffle); else if ((m.state === "prep" || m.state === "rest") && !m.paused) face("side", "skip", t.skip); else { const on = Date.now() < armed; $("side").classList.toggle("armed", on); face("side", "reset", on ? t.again : t.reset, on ? 1 : 0); } if (m.state === "idle" || m.state === "over" || ((m.state === "prep" || m.state === "rest") && !m.paused)) $("side").classList.remove("armed");
  face("mute", cfg.mute ? "quiet" : "loud", cfg.mute ? t.unmute : t.mute); face("open", "gear", t.settings); $("full").hidden = !fsCan; if (fsCan) face("full", "full", fsOn() ? t.fullOff : t.fullOn);
  root.classList.toggle("last", m.state === "fight" && !m.paused && m.left <= 10000); root.classList.toggle("over", m.state === "over"); const tn = tone(m); if (root.dataset.g !== tn.g + tn.on) { root.dataset.g = tn.g + tn.on; root.style.setProperty("--ground", tn.g); root.style.setProperty("--on", tn.on); document.querySelector("meta[name=theme-color]").content = tn.g; }
  const ak = ARENAS[m.kind], capTxt = board ? "" : t.arenas[m.kind] + (ak.img ? ", " + (BY[ak.img] || "Hokusai") : ""); if ($("cap").textContent !== capTxt) $("cap").textContent = capTxt;
  root.classList.toggle("resting", m.state === "rest");
  if ((m.state === "prep" || m.state === "rest") && !m.paused && m.left <= 3000) { const n = Math.ceil(m.left / 1000); if (n !== counted) { counted = n; stamp(String(n), true); } } else counted = 0;
  const now = m.state + m.n; if (was && was !== now) { const word = m.state === "fight" ? (m.of > 1 ? `${t.round} ${m.n}` : t.fight) : m.state === "over" ? t.time : m.state === "rest" ? t.rest : ""; if (word) stamp(word); if (m.state === "over") { cfg.done = (cfg.day === day() ? cfg.done || 0 : 0) + 1; cfg.day = day(); save(); } if (m.state === "over" && !calm.matches) party = performance.now() + 7000; if (cfg.vib && navigator.vibrate) navigator.vibrate(m.state === "over" ? [600, 200, 600, 200, 1200] : m.state === "idle" ? 0 : 250); trim(m); if (m.state === "over") setTimeout(() => { if (read().state === "over") Sound.silent(false); }, 7000); if (m.state === "idle") Sound.silent(false); } was = now;
  const bar = $("bar"); bar.hidden = !run || m.state === "over"; if (run && !bar.hidden) { const fs = run.segs.filter(g => g.t !== "prep"), e = elapsed(), key = fs.length + m.state; if (bar.dataset.k !== key) { bar.dataset.k = key; bar.innerHTML = fs.map(g => `<div class="${g.t}" style="flex:${g.t === "rest" ? 0.25 : 1}"><i></i></div>`).join(""); } fs.forEach((g, i) => { bar.children[i].firstChild.style.width = Math.max(0, Math.min(100, (e - g.at) / g.ms * 100)).toFixed(1) + "%"; }); }
  stayOn(active && !m.paused); clock(m); check(m); cv.setAttribute("aria-label", versus); return m; };
let lastDraw = 0, lastTick = 0, cur;
const size = () => { D = Math.min(2.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; bgKey = clockKey = ""; dirty = true; };
const loop = now => { if (now - lastTick > 90 || !cur) { lastTick = now; cur = tick(); } if (now - lastDraw > 30) { lastDraw = now; paint(cur, now); } requestAnimationFrame(loop); };
addEventListener("resize", () => { size(); tick(); }); setInterval(() => { if (document.hidden) tick(); }, 1000);
size(); rows(); marks(); center(false); requestAnimationFrame(loop);
if (self === top && "serviceWorker" in navigator && location.protocol === "https:") { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => { document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); }); }).catch(() => {});
  // a new version took over: load it at once, unless a match is on
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !run && !sessionStorage.getItem("jj.re")) { sessionStorage.setItem("jj.re", "1"); location.reload(); } }); }
}
