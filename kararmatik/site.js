'use strict';
/* ------------------------------------------------------------------
   Uygulama Google Play'de yayınlanınca false yerine true yazın:
   "Çok yakında" etiketi indirme düğmesine dönüşür.                  */
const YAYINDA = false;
const PLAY = 'https://play.google.com/store/apps/details?id=com.kararmatik.app';
/* ------------------------------------------------------------------ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return Math.floor(a[0] / 4294967296 * n); };
const mod = (a, n) => ((a % n) + n) % n;

/* ---------- temalar (uygulamadakiyle aynı) ---------- */
// ad, dilimler, üst, alt, çerçeve, ampul açık, ampul kapalı, ibre, vurgu, koyu mu
const THEMES = {
  klasik: ['Klasik', 'E63946 F4A261 E9C46A 2A9D8F 457B9D 8E44AD EC407A 43AA8B', '2A1B5C', '120C2C', '3B2A78', 'FFE08A', '6B5AA8', 'FFC23D', 'FFC23D', 1],
  pastel: ['Pastel', 'FFB5C2 FFD6A5 FDFFB6 CAFFBF 9BF6FF A0C4FF BDB2FF FFC6FF', 'FFF4F8', 'EDE7FF', 'FFFFFF', 'FF8FAB', 'F3D1DC', 'FF6F91', 'E0567D', 0],
  neon: ['Neon', 'FF00A8 00F0FF B4FF00 FF7A00 8A2BFF 00FF85 FFE600 0066FF', '0B0B1A', '000000', '16162E', '00F0FF', '2C2C55', 'FF00A8', '00F0FF', 1],
  okyanus: ['Okyanus', '03045E 0077B6 00B4D8 48CAE4 023E8A 0096C7 90E0EF 006D77', '023047', '001219', 'E0FBFC', 'FFFFFF', '8ECAE6', 'FFB703', '48CAE4', 1],
  gunbatimi: ['Gün Batımı', 'FF4E50 FC913A F9D62E EAE374 E2734C D7263D F46036 C5283D', '3D1A4A', '1B0B26', '5A2167', 'FFD166', '8E4A8C', 'FFFFFF', 'FC913A', 1],
  orman: ['Orman', '2D6A4F 52B788 95D5B2 1B4332 74C69D 40916C B7E4C7 081C15', '1B3A2B', '0B1A12', '6F4E37', 'FFE8A3', '4B3526', 'FFB703', '74C69D', 1],
  seker: ['Şeker', 'FF5D8F FFC857 4ECDC4 A76DFF FF8A5B 5BC0EB C3F73A FF70A6', 'FFF0F6', 'FFE3EF', 'FF5D8F', 'FFFFFF', 'FFA8C5', '6A4CFF', 'FF3D7F', 0],
  galaksi: ['Galaksi', '240046 5A189A 9D4EDD 3C096C 7B2CBF C77DFF 10002B E0AAFF', '10002B', '000000', '240046', 'E0AAFF', '3C096C', 'F8F9FA', 'C77DFF', 1],
  retro: ['Retro', 'E76F51 F4A261 E9C46A 2A9D8F 264653 D62828 FCBF49 003049', 'FDF0D5', 'F2DFC1', '3D2C2E', 'FFD166', '6D5A4F', 'D62828', 'D62828', 0],
  albayrak: ['Al Bayrak', 'E30A17 FFFFFF', '7A0010', '2B0006', 'FFFFFF', 'E30A17', 'F2B8BC', 'FFD700', 'FF4D57', 1],
  altin: ['Lüks Altın', '1C1C1C D4AF37 2E2E2E B8860B 111111 F5D76E', '1A1A1A', '000000', 'B8860B', 'FFF4C2', '5C4400', 'FFFFFF', 'D4AF37', 1],
  monokrom: ['Monokrom', '111111 444444 777777 AAAAAA 222222 5E5E5E 8F8F8F C8C8C8', 'F5F5F5', 'DDDDDD', '111111', 'FFFFFF', '555555', 'E63946', '222222', 0],
};
for (const k in THEMES) {
  const [name, seg, top, bot, rim, on, off, pointer, accent, dark] = THEMES[k], h = x => '#' + x;
  THEMES[k] = { name, seg: seg.split(' ').map(h), top: h(top), bot: h(bot), rim: h(rim), on: h(on), off: h(off), pointer: h(pointer), accent: h(accent), dark: !!dark };
}
const lum = hex => {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
};
const ink = hex => lum(hex) > .36 ? '#1A1526' : '#FFFFFF';

let theme = THEMES.klasik;
const wheels = [];
function setTheme(id) {
  if (!THEMES[id]) id = 'klasik';
  theme = THEMES[id];
  const d = theme.dark, s = document.documentElement.style;
  const vars = {
    top: theme.top, bot: theme.bot, rim: theme.rim, accent: theme.accent, 'on-accent': lum(theme.accent) > .2 ? '#1A1238' : '#FFFFFF',
    link: d ? theme.accent : `color-mix(in srgb, ${theme.accent} 72%, #000)`,
    text: d ? '#F6F3FF' : '#1F1830', soft: d ? `color-mix(in srgb, ${theme.top} 22%, #EDE8FA)` : '#4C4460',
    panel: d ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.6)', panel2: d ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.75)',
    line: d ? 'rgba(255,255,255,.17)' : 'rgba(40,20,60,.2)', card: d ? `color-mix(in srgb, ${theme.top} 84%, #FFF)` : '#FFFFFF',
    shade: d ? 'rgba(0,0,0,.45)' : 'rgba(60,30,80,.24)',
  };
  for (const k in vars) s.setProperty('--' + k, vars[k]);
  s.colorScheme = d ? 'dark' : 'light';
  $('meta[name=theme-color]')?.setAttribute('content', theme.top);
  $$('[data-theme]').forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === id));
  try { localStorage.setItem('kararmatik-tema', id); } catch {}
  wheels.forEach(w => w.build());
}

/* ---------- ses ---------- */
let sound = false, ac;
function tone(freq, len, vol, type = 'triangle', at = 0) {
  if (!sound || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
const tick = () => tone(1150, .035, .09, 'square');
const win = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .32, .13, 'triangle', i * .09));
$('[data-sound]')?.addEventListener('click', e => {
  sound = !sound;
  if (sound) { ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); tone(784, .2, .12); }
  e.currentTarget.setAttribute('aria-pressed', sound);
});

/* ---------- konfeti ---------- */
const conf = $('#confetti');
let bits = [], confOn = false;
function confetti(el) {
  if (calm || !conf) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .45;
  for (let i = 0; i < 130; i++) {
    const a = Math.random() * TAU, v = 240 + Math.random() * 560;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 320, r: Math.random() * 6, vr: Math.random() * 14 - 7, s: 6 + Math.random() * 8, c: theme.seg[i % theme.seg.length], t: 0 });
  }
  if (confOn) return;
  confOn = true;
  let last = performance.now();
  requestAnimationFrame(function loop(now) {
    const dt = Math.min(.04, (now - last) / 1000), dpr = Math.min(2, devicePixelRatio || 1); last = now;
    conf.width = innerWidth * dpr; conf.height = innerHeight * dpr;
    const c = conf.getContext('2d'); c.scale(dpr, dpr);
    bits = bits.filter(b => b.t < 3 && b.y < innerHeight + 30);
    for (const b of bits) {
      b.t += dt; b.vy += 900 * dt; b.vx *= 1 - 1.3 * dt; b.vy *= 1 - .7 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
      c.save(); c.globalAlpha = Math.min(1, 3 - b.t); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.cos(b.t * 9 + b.s));
      c.fillStyle = b.c; c.fillRect(-b.s / 2, -b.s / 3, b.s, b.s / 1.5); c.restore();
    }
    if (bits.length) requestAnimationFrame(loop); else { confOn = false; c.clearRect(0, 0, innerWidth, innerHeight); }
  });
}

/* ---------- çark ---------- */
class Wheel {
  constructor(box, { items = [], colors = null, idle = false, onStart, onDone, onEmpty } = {}) {
    Object.assign(this, { box, items, colors, idle, onStart, onDone, onEmpty, rot: 0, kick: 0, spinning: false, blink: 0, visible: true });
    this.cv = $('canvas', box); this.ctx = this.cv.getContext('2d'); this.face = document.createElement('canvas');
    new ResizeObserver(() => this.build()).observe(box);
    new IntersectionObserver(e => { this.visible = e[0].isIntersecting; if (this.visible) this.run(); }).observe(box);
    this.drag();
    wheels.push(this);
  }
  set(items, colors = null) { this.items = items; this.colors = colors; this.rot = 0; this.build(); }
  color(i) {
    const p = this.colors || theme.seg, n = this.items.length;
    if (i === n - 1 && n > 2 && n % p.length === 1 && p.length > 2) return p[p.length >> 1]; // ilk ve son dilim aynı renk olmasın
    return p[i % p.length];
  }
  build() {
    const w = this.box.clientWidth; if (!w) return;
    const dpr = Math.min(2, devicePixelRatio || 1), n = this.items.length;
    this.w = w; this.dpr = dpr; this.R = w * .435;
    this.cv.width = this.cv.height = Math.round(w * dpr);
    const f = this.face, R = this.R; f.width = f.height = Math.ceil(R * 2 * dpr);
    const c = f.getContext('2d'); c.scale(dpr, dpr); c.translate(R, R);
    c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip();
    if (!n) {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, R);
      g.addColorStop(0, theme.dark ? 'rgba(255,255,255,.2)' : '#fff'); g.addColorStop(1, theme.dark ? 'rgba(0,0,0,.34)' : 'rgba(255,255,255,.35)');
      c.fillStyle = theme.top; c.fillRect(-R, -R, 2 * R, 2 * R); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
      if (this.idle) { c.setLineDash([8, 10]); c.lineWidth = 2; c.strokeStyle = theme.dark ? 'rgba(255,255,255,.35)' : 'rgba(40,20,60,.3)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * TAU / 6) * R, Math.sin(i * TAU / 6) * R); c.stroke(); } }
    } else {
      const a = TAU / n, q = -Math.PI / 2;
      const size = Math.max(9, Math.min(R * .105, a * R * .36));
      c.font = `700 ${size}px Roboto, system-ui, "Segoe UI", sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'right';
      for (let i = 0; i < n; i++) {
        const col = this.color(i);
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, q + i * a, q + (i + 1) * a); c.closePath(); c.fillStyle = col; c.fill();
        if (n > 1) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = Math.max(1, R * .006); c.stroke(); }
        c.save(); c.rotate(q + (i + .5) * a);
        let t = this.items[i]; const max = R * .59, wide = c.measureText(t).width;
        if (wide > max) c.font = c.font.replace(/[\d.]+px/, Math.max(size * .62, size * max / wide * .98) + 'px'); // uzun adı önce küçült, sonra kısalt
        if (c.measureText(t).width > max) { while (t.length > 2 && c.measureText(t + '…').width > max) t = t.slice(0, -1); t = t.trim() + '…'; }
        const k = ink(col); c.fillStyle = k;
        if (k === '#FFFFFF') { c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 3 * dpr; c.shadowOffsetY = dpr; }
        c.fillText(t, R * .86, 0); c.restore();
      }
      const g = c.createRadialGradient(0, 0, R * .55, 0, 0, R); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.2)');
      c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
    }
    this.draw(); this.run();
  }
  draw() {
    const { ctx: c, w, dpr, R } = this; if (!w) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, w); c.translate(w / 2, w / 2);
    const O = w * .485, M = (O + R) / 2;
    c.beginPath(); c.arc(0, w * .012, O, 0, TAU); c.fillStyle = theme.dark ? 'rgba(0,0,0,.3)' : 'rgba(60,30,80,.18)'; c.fill();
    c.beginPath(); c.arc(0, 0, O, 0, TAU); c.fillStyle = theme.rim; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1.5; c.stroke();
    c.save(); c.rotate(this.rot); c.drawImage(this.face, -R, -R, R * 2, R * 2); c.restore();
    for (let i = 0; i < 24; i++) {
      const a = i * TAU / 24 - Math.PI / 2, on = (i + this.blink) % 2, x = Math.cos(a) * M, y = Math.sin(a) * M;
      if (on) { c.globalAlpha = .35; c.beginPath(); c.arc(x, y, w * .017, 0, TAU); c.fillStyle = theme.on; c.fill(); c.globalAlpha = 1; }
      c.beginPath(); c.arc(x, y, w * .0095, 0, TAU); c.fillStyle = on ? theme.on : theme.off; c.fill();
    }
    if (this.items.length || this.idle) { // ibre
      c.save(); c.translate(0, -O + w * .008); c.rotate(this.kick);
      const s = w * .052;
      c.beginPath(); c.moveTo(-s, -s * .1); c.lineTo(s, -s * .1); c.lineTo(0, s * 1.75); c.closePath();
      c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 10; c.shadowOffsetY = 3; c.lineWidth = w * .009;
      const white = lum(theme.pointer) > .8; c.strokeStyle = white ? theme.rim : '#fff'; c.stroke(); c.shadowColor = 'transparent';
      c.fillStyle = theme.pointer; c.fill();
      c.beginPath(); c.arc(0, 0, s * .5, 0, TAU); c.fillStyle = 'rgba(0,0,0,.24)'; c.fill();
      c.beginPath(); c.arc(0, 0, s * .23, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.restore();
    }
  }
  run() {
    if (this.on || !this.w) return;
    this.on = true;
    let last = performance.now();
    const loop = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const before = Math.floor(this.rot / (TAU / (this.items.length || 1)));
      if (this.spinning) {
        const p = Math.min(1, (now - this.t0) / this.dur);
        this.rot = this.from + (this.to - this.from) * (1 - (1 - p) ** 4);
        if (p === 1) { this.spinning = false; this.rot = mod(this.rot, TAU); this.used = true; this.kick = 0; this.draw(); this.done(); }
        else if (Math.floor(this.rot / (TAU / this.items.length)) !== before) { this.kick = -.34 * Math.sign(this.to - this.from); if (now - (this.tk || 0) > 34) { tick(); this.tk = now; } }
      } else if (this.idle && !this.used && !this.held && !calm && this.items.length) this.rot += dt * .1;
      this.kick *= Math.exp(-dt * 13);
      this.blink = calm ? 0 : Math.floor(now / (this.spinning ? 130 : 620)) % 2;
      this.draw();
      if (this.visible || this.spinning) requestAnimationFrame(loop); else this.on = false;
    };
    requestAnimationFrame(loop);
  }
  spin(dir = 1, power = 1) {
    const n = this.items.length;
    if (this.spinning) return;
    if (n < 2) { this.onEmpty?.(); return; }
    this.win = rnd(n); // sonuç, dönüş başlamadan eşit olasılıkla seçilir
    const goal = -(this.win + .14 + Math.random() * .72) * TAU / n, turns = Math.round(5 * power) + rnd(2);
    this.from = this.rot;
    this.to = dir > 0 ? this.rot + mod(goal - this.rot, TAU) + turns * TAU : this.rot - mod(this.rot - goal, TAU) - turns * TAU;
    this.dur = calm ? 300 : 4300 + 500 * power; this.t0 = performance.now(); this.spinning = true;
    this.onStart?.(); this.run();
  }
  done() { win(); this.onDone?.(this.items[this.win], this.win); }
  drag() {
    const ang = e => { const r = this.box.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
    let a, v = 0, t, moved = 0;
    this.cv.addEventListener('pointerdown', e => {
      if (this.spinning || !this.items.length) { if (!this.items.length) this.onEmpty?.(); return; }
      this.held = true; a = ang(e); v = 0; moved = 0; t = e.timeStamp; this.cv.setPointerCapture(e.pointerId); this.cv.classList.add('drag');
    });
    this.cv.addEventListener('pointermove', e => {
      if (!this.held) return;
      const b = ang(e), d = mod(b - a + Math.PI, TAU) - Math.PI, dt = Math.max(1, e.timeStamp - t);
      this.rot += d; moved += Math.abs(d); v = v * .6 + d / dt * 1000 * .4; a = b; t = e.timeStamp;
    });
    const up = e => {
      if (!this.held) return;
      this.held = false; this.cv.classList.remove('drag');
      if (e.type === 'pointercancel') return;
      if (moved < .04) this.spin(); else if (Math.abs(v) > 1 && e.timeStamp - t < 120) this.spin(Math.sign(v), Math.min(1.6, .7 + Math.abs(v) / 14));
    };
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
  }
}

/* ---------- indirme düğmesi ---------- */
$$('[data-play]').forEach(el => {
  const icon = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M5 3.300c0-.9 1-1.500 1.800-1l13.700 8.600c.8.500.8 1.700 0 2.200L6.800 21.700c-.8.500-1.800-.1-1.800-1z"/></svg>';
  if (!YAYINDA) { el.innerHTML = icon + '<span><small>Çok yakında</small>Google Play’de</span>'; return; }
  const a = document.createElement('a');
  a.className = 'btn play live'; a.href = PLAY; a.innerHTML = icon + '<span><small>Ücretsiz indir</small>Google Play</span>';
  el.replaceWith(a);
});

/* ---------- ana sayfa ---------- */
// ad, simge, renk, kategori, kategorideki liste sayısı, seçenekler
const LISTS = [
  ['Ne Yesek?', '🍽️', '#E8603C', 'Yemek', 9, 'Pizza|Döner|Hamburger|Lahmacun|Mantı|Köfte|Sushi|Makarna|Kebap|Pide|Tavuk Döner|Çiğ Köfte|Balık|Ev Yemeği'],
  ['Film Türü', '🎬', '#3949AB', 'Film & Dizi', 4, 'Komedi|Aksiyon|Korku|Romantik|Bilim Kurgu|Animasyon|Dram|Gerilim|Fantastik|Belgesel|Polisiye|Müzikal|Western|Biyografi|Suç'],
  ['Bulaşığı Kim Yıkar?', '🏠', '#5D8A3A', 'Ev & Aile', 5, 'Annem|Babam|Ablam|Abim|Ben|Kardeşim|Herkes birlikte|Bulaşık makinesi'],
  ['Hafta Sonu Planı', '🎯', '#00897B', 'Aktiviteler', 6, 'Piknik|Sinema|Müze|Doğa Yürüyüşü|Brunch|Bisiklet Turu|Konser|Alışveriş|Sahil Gezisi|Evde Dinlenme|Arkadaş Ziyareti|Yeni Bir Kafe|Bowling|Kaçış Odası|Tiyatro|Pazar Gezisi'],
  ['Kutu Oyunları', '🎲', '#7C4DFF', 'Oyun Gecesi', 6, 'Monopoly|Tabu|Risk|Scrabble|Satranç|Tavla|Okey|Jenga|Uno|Catan|Dixit|Codenames|Carcassonne|Ticket to Ride|Pictionary'],
  ['Kim Ödeyecek?', '💸', '#EF6C00', 'Şans & Sayılar', 9, 'Ben|Sen|Hesabı bölüşelim|En son gelen|Doğum günü olan değil|Kaybeden|Bu sefer sen, sonra ben|Çark tekrar karar versin'],
  ['Türkiye’de Nereye?', '✈️', '#0288D1', 'Seyahat', 4, 'Kapadokya|Antalya|Bodrum|Fethiye|Kaş|Mardin|Trabzon|Rize|Çeşme|Ayvalık|Safranbolu|Pamukkale|Gaziantep|Bozcaada|Amasra|Eskişehir|Van|Datça|Kars|Sinop'],
  ['Doğruluk mu Cesaret mi?', '🔥', '#D84315', 'Doğruluk mu Cesaret mi', 3, 'Doğruluk|Cesaret|Doğruluk|Cesaret|Joker: Sen seç|Pas'],
  ['Tatlılar', '🍰', '#E0457B', 'Tatlı & Atıştırmalık', 4, 'Baklava|Künefe|Sütlaç|Kazandibi|Profiterol|Tiramisu|Cheesecake|Kalburabastı|Revani|Trileçe|Magnolia|Brownie|Waffle|Supangle|Tavuk Göğsü|Aşure|Güllaç|Şekerpare|Lokma|Katmer'],
  ['Kahve', '☕', '#8D6E63', 'İçecekler', 3, 'Türk Kahvesi|Espresso|Americano|Latte|Cappuccino|Flat White|Mocha|Filtre Kahve|Cold Brew|Iced Latte|Macchiato|Affogato|Dibek Kahvesi'],
  ['Günün Egzersizi', '💪', '#2E7D32', 'Spor & Sağlık', 4, '20 şınav|30 squat|1 dk plank|50 jumping jack|20 lunge|30 mekik|15 burpee|2 dk ip atlama|20 dips|1 dk duvar oturuşu|30 mountain climber|20 glute bridge|10 dk yürüyüş|5 dk esneme'],
  ['Sokak Oyunları', '🧸', '#1E88E5', 'Aile Zamanı', 5, 'Saklambaç|Körebe|Seksek|İp atlama|Yağ satarım|Mendil kapmaca|Su balonu savaşı|Kutu kutu pense|Heykel|Elim sende|Hazine avı|Yakan top'],
];

if ($('#heroWheel')) {
  const MAX = 60, box = $('#heroWheel'), res = $('.result', box), hint = $('#hint'), chips = $('#chips'), input = $('#addInput');
  const tip = 'Çarka dokun ya da tutup savur.';
  const say = t => { hint.textContent = t; };
  const lock = on => $$('[data-spin],[data-again],#clear,#lists button').forEach(b => { b.disabled = on; });
  const hero = new Wheel(box, {
    items: LISTS[0][5].split('|'), idle: true,
    onStart() { res.hidden = true; lock(true); say('Dönüyor…'); },
    onDone(name) {
      lock(false); $('#resName').textContent = name; res.hidden = false; $('#live').textContent = 'Çark kararını verdi: ' + name; say(tip); confetti(box);
    },
    onEmpty() { say('Çevirmek için en az 2 seçenek ekle.'); input.focus(); },
  });
  const render = () => {
    chips.replaceChildren(...hero.items.map((t, i) => {
      const li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button');
      li.style.setProperty('--c', hero.color(i)); s.textContent = t; b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', t + ' seçeneğini sil');
      b.onclick = () => { if (hero.spinning) return; edit(hero.items.filter((_, j) => j !== i)); (chips.children[Math.min(i, hero.items.length - 1)]?.querySelector('button') || input).focus(); };
      li.append(s, b); return li;
    }));
  };
  const edit = (items, name) => {
    res.hidden = true; hero.set(items); if (name) $('#listName').textContent = name; render();
    say(items.length < 2 ? (items.length ? 'Bir seçenek daha ekle, çark hazır.' : 'Seçeneklerini yaz, her biri çarkta bir dilim olsun.') : tip);
  };
  const go = () => { hero.spin(); if (hero.spinning && box.getBoundingClientRect().bottom > innerHeight + 60) box.scrollIntoView({ block: 'center' }); };
  $$('[data-spin],[data-again]').forEach(b => b.addEventListener('click', go));
  $('[data-close]').onclick = () => { res.hidden = true; $('.hub', box).focus({ preventScroll: true }); };
  addEventListener('keydown', e => { if (e.key === 'Escape') res.hidden = true; });
  $('#clear').onclick = () => { edit([], 'Senin çarkın'); mark(-1); input.focus({ preventScroll: true }); };
  $('#addForm').onsubmit = e => {
    e.preventDefault();
    const t = input.value.trim(); if (!t || hero.spinning) return;
    if (hero.items.length >= MAX) { say('Çark doldu: en fazla 60 seçenek eklenebilir.'); return; }
    edit([...hero.items, t]); input.value = ''; chips.scrollTop = chips.scrollHeight;
  };
  const mark = i => $$('#lists button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#lists').append(...LISTS.map((l, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', l[2]);
    b.innerHTML = `<i>${l[1]}</i>${l[0]}<small>${l[3]}, ${l[4]} liste</small>`;
    b.onclick = () => { edit(l[5].split('|'), l[0]); mark(i); $('#cark').scrollIntoView(); if (innerWidth <= 940) box.scrollIntoView({ block: 'center' }); setTimeout(() => hero.spin(), calm ? 0 : 750); };
    return b;
  }));
  mark(0);

  /* temalar */
  $('#themes').append(...Object.entries(THEMES).map(([id, t]) => {
    const b = document.createElement('button'), n = t.seg.length; b.type = 'button'; b.dataset.theme = id;
    b.style.cssText = `--t:${t.top};--b:${t.bot};--r:${t.rim};--x:${t.dark ? '#fff' : '#1F1830'};--g:conic-gradient(${t.seg.map((c, i) => `${c} ${i / n * 360}deg ${(i + 1) / n * 360}deg`).join(',')})`;
    b.innerHTML = `<i></i>${t.name}`; b.onclick = () => { setTheme(id); render(); };
    return b;
  }));

  /* zar, para, evet/hayır, sayı */
  const pbox = $('#playWheel'), out = $('#outcome'), act = $('#act'), dice = $('#dice'), coin = $('#coin'), flip = $('.flip'), phub = $('.hub', pbox);
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const PUT = { 1: '', 6: 'rotateY(180deg)', 3: 'rotateY(90deg)', 4: 'rotateY(-90deg)', 2: 'rotateX(90deg)', 5: 'rotateX(-90deg)' };
  const SHOW = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 2: [-90, 0], 5: [90, 0] };
  const faces = [1, 2, 3, 4, 5, 6].map(n => `<div class="core" style="transform:${PUT[n]} translateZ(calc(var(--d)*.485))"></div><div class="face f${n}" style="transform:${PUT[n]} translateZ(calc(var(--d)/2))">${PIPS[n].map(p => `<i class="pip" style="grid-area:${Math.ceil(p / 3)}/${(p - 1) % 3 + 1}"></i>`).join('')}</div>`).join('');
  dice.innerHTML = `<div class="die"><div class="cube">${faces}</div></div>`.repeat(2);
  const cubes = $$('.cube').map(el => ({ el, x: 0, y: 0 }));
  const show = (c, n, turns) => { const next = (cur, to) => cur + mod(to - cur, 360) + turns * 360; c.x = next(c.x, SHOW[n][0]); c.y = next(c.y, SHOW[n][1]); c.el.style.transform = `rotateX(${c.x}deg) rotateY(${c.y}deg)`; };
  const DIG = ['', 'yek', 'dü', 'se', 'cihar', 'beş', 'şeş'], DBL = ['', 'Hep yek', 'Dubara', 'Dü se', 'Dört cihar', 'Dü beş', 'Düşeş'];
  const tavla = (a, b) => { if (a === b) return DBL[a]; const s = DIG[Math.max(a, b)] + ' ' + DIG[Math.min(a, b)]; return s[0].toLocaleUpperCase('tr') + s.slice(1); };
  let mode = 'dice', busy = false, deg = 0;
  const setBusy = b => { busy = b; act.disabled = b; $$('#modes button').forEach(x => { x.disabled = b; }); };
  const end = (text, pop) => { setBusy(false); out.textContent = text; if (pop) confetti(pbox); };
  const play = new Wheel(pbox, { onStart() { setBusy(true); out.textContent = 'Dönüyor…'; }, onDone(t) { end(mode === 'number' ? 'Sayın: ' + t : t + '!', true); }, onEmpty() { roll(); } });
  function roll() {
    if (busy) return;
    if (mode === 'yesno' || mode === 'number') return play.spin();
    setBusy(true); out.textContent = mode === 'dice' ? 'Yuvarlanıyor…' : 'Havada…';
    if (mode === 'dice') {
      const r = [rnd(6) + 1, rnd(6) + 1];
      cubes.forEach((c, i) => { show(c, r[i], 2 + i); const d = c.el.parentNode; d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); });
      [0, .3, .65, .88].forEach(t => tone(210, .07, .16, 'square', t));
      setTimeout(() => { const top = r[0] + r[1] === 12; end(`${tavla(...r)}: ${r[0]} + ${r[1]} = ${r[0] + r[1]}`, top); if (top) win(); }, calm ? 50 : 1400);
    } else {
      const tail = rnd(2); deg += mod((tail ? 180 : 0) - deg, 360) + 360 * 6; flip.style.transform = `rotateX(${deg}deg)`;
      coin.classList.remove('toss'); void coin.offsetWidth; coin.classList.add('toss'); tone(1760, .5, .09, 'sine');
      setTimeout(() => { end(tail ? 'Yazı!' : 'Tura!'); tone(1320, .4, .1, 'sine'); }, calm ? 50 : 1750);
    }
  }
  const MODES = {
    dice: ['Zarları at', 'Zarlar hazır', 'Uygulamada tek zar ya da çift zar seçebilirsin. Çift zarda tavla adı da söylenir.', []],
    coin: ['Parayı at', 'Yazı mı, tura mı?', 'Uygulama kaç kez yazı, kaç kez tura geldiğini de sayar.', []],
    yesno: ['Cevabı çevir', 'Sorunu düşün', 'Kararsız cevap sevmiyorsan “Belki” dilimini uygulamada kapatabilirsin.', ['EVET', 'HAYIR', 'BELKİ', 'EVET', 'HAYIR', 'BELKİ'], ['#22C55E', '#EF4444', '#F59E0B']],
    number: ['Sayı çek', '1 ile 12 arası', 'Uygulamada başlangıç ve bitiş sayısını sen belirlersin.', [...Array(12)].map((_, i) => String(i + 1))],
  };
  function setMode(m) {
    if (busy) return; mode = m;
    const [label, text, note, items, colors] = MODES[m];
    act.textContent = label; out.textContent = text; $('#modeNote').textContent = note;
    dice.hidden = m !== 'dice'; coin.hidden = m !== 'coin'; phub.hidden = !items.length;
    $$('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    play.set(items, colors);
  }
  $$('#modes button').forEach(b => { b.onclick = () => setMode(b.dataset.mode); });
  $$('[data-act]').forEach(b => { b.onclick = roll; });
  show(cubes[0], 5, 0); show(cubes[1], 3, 0); setMode('dice');
  render(); say(tip);
  setTimeout(render); // tema yüklendikten sonra renkleri tazele
}

let saved; try { saved = localStorage.getItem('kararmatik-tema'); } catch {}
setTheme(saved || 'klasik');
