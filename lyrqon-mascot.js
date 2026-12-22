/* Lyrqon mascot. Танцует под музыку, на паузе засыпает. Без зависимостей.
   const m = new LyrqonMascot(canvas);          // {look:'front'} - всегда смотрит на зрителя, {background:true} - светлый фон
   m.play();  m.pause();                        // вызывать вместе с плеером
   m.connect(analyserNode);                     // если есть доступ к звуку: ловит бит сам
   m.setBpm(128);                               // если доступа к звуку нет: движется в этом темпе
   m.beat();                                    // или передавать удары вручную
   Опции: crop:[верх,низ] - какую часть сцены показать, travel - размах, glow:true - подсветка для тёмного фона,
   tail - запас длины хвоста, low - высота сна, jump - высота прыжка, zs - размер букв z, shadow:false - без тени (для маленького логотипа),
   active:()=>bool - рисовать ли сейчас, still:true - без анимации.
   m.destroy(); */
(function (root) {
  'use strict';
  const PI = Math.PI, R = 172, TL = 0.8, Q = PI / 2;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, u) => a + (b - a) * u;
  const C = [[12, 12, 14], [36, 87, 255], [125, 240, 255]];
  const col = u => { const [a, b, t] = u < .42 ? [C[0], C[1], sm(u / .42)] : [C[1], C[2], (u - .42) / .58];
    return `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join()})`; };
  class LyrqonMascot {
    constructor(canvas, opt = {}) {
      this.cv = canvas; this.k = canvas.getContext('2d'); this.opt = opt;
      this.t = 0; this.ph = 0; this.fix = 0; this.per = 0.5; this.playing = false;
      this.e = 0; this.s = 1; this.pulse = 0; this.face = 0; this.vol = 1; this.hop = 9; this.sw = 0;
      this.hist = []; this.zz = []; this.zt = 0; this.bl = -9; this.nb = 2; this.last = -9; this.gaps = []; this.avg = 0; this.beats = 0;
      for (let i = 0; i < 201; i++) this.hist.push(this._pos());
      if (!opt.manual) { let p = 0; this.seen = true;
        if (root.IntersectionObserver) { this.io = new IntersectionObserver(e => { this.seen = e[e.length - 1].isIntersecting; }); this.io.observe(canvas); }
        const f = n => { this.raf = requestAnimationFrame(f); if (!this.seen || (opt.active && !opt.active())) { p = 0; return; }
          if (this.opt.still) { if (this.was === this.playing && this.cw === canvas.clientWidth) return; this.was = this.playing; this.cw = canvas.clientWidth; for (let i = 0; i < 240; i++) this.step(1 / 60); this.zz = []; this.bl = -9; this.hop = 9; this.draw(); return; }
          this.was = null; this.step(p ? Math.min(.05, (n - p) / 1000) : 0); p = n; this.draw(); };
        this.raf = requestAnimationFrame(f); }
    }
    play() { if (!this.playing) { this.playing = true; if (this.s > .5) this.hop = 0; this.nb = this.t + 1.2; } }
    pause() { this.playing = false; }
    toggle() { this.playing ? this.pause() : this.play(); }
    setBpm(b) { if (b > 0) { let p = 60 / b; while (p < .38) p *= 2; while (p > .86) p /= 2; this.per = p; } }
    tempo(per, since) { // темп из звука: per - секунд на удар, since - сколько прошло с последнего удара
      this.setBpm(60 / per); const want = ((since / this.per) % 1) * Q, have = ((this.ph % Q) + Q) % Q; let d = want - have;
      if (d > Q / 2) d -= Q; if (d < -Q / 2) d += Q; this.fix = d * .6;
    }
    connect(an) { this.an = an; this.buf = an ? new Uint8Array(an.frequencyBinCount) : null; this.avg = 0; this.gaps = []; }
    destroy() { cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); this.an = null; }
    beat() { // удар: толчок телом и подстройка фазы, чтобы разворот совпадал с битом
      const g = this.t - this.last; this.last = this.t; this.beats++; this.pulse = 1;
      const k = Math.round(this.ph / Q) * Q; this.fix = (k - this.ph) * .5;
      if (g > .27 && g < 1.8) { this.gaps.push(g); if (this.gaps.length > 14) this.gaps.shift();
        if (this.gaps.length > 3) { const m = [...this.gaps].sort((a, b) => a - b)[this.gaps.length >> 1], w = this.gaps.filter(v => Math.abs(v - m) < m * .15); this.setBpm(60 * w.length / w.reduce((a, b) => a + b, 0)); } }
    }
    _listen(dt) {
      if (!this.an || !this.playing) { this.vol += (1 - this.vol) * Math.min(1, dt * 3); return; }
      this.an.getByteFrequencyData(this.buf); const hz = this.an.context.sampleRate / this.an.fftSize, n = Math.max(2, Math.round(110 / hz));
      let lo = 0, all = 0; const N = Math.min(this.buf.length, Math.round(6000 / hz));
      for (let i = 1; i <= n; i++) lo += this.buf[i]; for (let i = 0; i < N; i++) all += this.buf[i]; lo /= n * 255; all /= N * 255;
      const up = lo - (this.plo || 0); this.plo = mix(this.plo || 0, lo, Math.min(1, dt * 30));
      if (lo > .25 && up > .05 && lo > this.avg * 1.15 && this.t - this.last > .3) this.beat();
      this.avg = mix(this.avg, lo, Math.min(1, dt * 1.6)); this.vol = mix(this.vol, cl(.45 + all * 1.6, .45, 1.1), Math.min(1, dt * 2.5));
    }
    _pos() {
      const A = this.e * this.vol, h = this.hop < .55 ? (this.opt.jump || 95) * Math.sin(PI * this.hop / .55) : 0;
      return [512 + 232 * (this.opt.travel || 1) * A * Math.sin(this.ph), mix(500 - 46 * (this.opt.sway || 1) * A * Math.sin(2 * this.ph), this.opt.low || 640, sm(this.s)) - h];
    }
    step(dt) { // dt в секундах
      this._listen(dt);
      let n = Math.max(1, Math.ceil(dt * 120 - 1e-6)), h = dt / n; if (!dt) return;
      while (n--) {
        this.t += h; this.hop += h;
        const T = this.playing ? 1 : 0; this.e += (T - this.e) * (1 - Math.exp(-h * (T ? 3.2 : 2.2)));
        const ts = T ? 0 : sm((.35 - this.e) / .3); this.s += (ts - this.s) * (1 - Math.exp(-h * (T ? 9 : 2.4)));
        const f = this.fix * Math.min(1, h * 7); this.fix -= f;
        if (this.e > .02) this.ph += f + h * 2 * PI / (4 * this.per) * mix(.45, 1, this.e);
        if (T && !this.an) { const q = Math.floor(this.ph / Q); if (q !== this.pq) { this.pq = q; this.pulse = 1; } }
        this.pulse *= Math.exp(-h * 7);
        const d = Math.cos(this.ph + .45); this.sw = Math.tanh(1.6 * Math.cos(this.ph - .35)) / .9217; this.face = (this.opt.look === 'front' ? .12 : 1) * Math.tanh(2.2 * d) / .9757 * this.e;
        if (this.t > this.nb && T) { this.bl = this.t; this.dbl = Math.random() < .35; this.nb = this.t + 1.7 + Math.random() * 1.8; }
        this.ac = (this.ac || 0) + h; while (this.ac >= TL / 200 - 1e-9) { this.ac -= TL / 200; this.hist.unshift(this._pos()); this.hist.length = 201; }
        this.zt += h; if (this.s > .85 && this.zt > 1.3 * (this.opt.zs || 1)) { this.zt = 0; this.zz.push(0); }
        this.zz = this.zz.map(z => z + h / (T ? .9 : 2.9)).filter(z => z < 1);
      }
    }
    draw() {
      const c = this.cv, k = this.k, dpr = root.devicePixelRatio || 1;
      if (!this.opt.manual && c.clientWidth) { const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }
      const cr = this.opt.crop, S = cr ? c.height / (cr[1] - cr[0]) : Math.min(c.width, c.height) / 1024; k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, c.width, c.height);
      if (this.opt.background) { const g = k.createRadialGradient(c.width / 2, c.height * .4, 0, c.width / 2, c.height / 2, Math.max(c.width, c.height) * .72); g.addColorStop(0, '#fff'); g.addColorStop(1, '#d9dbe0'); k.fillStyle = g; k.fillRect(0, 0, c.width, c.height); }
      k.setTransform(S, 0, 0, S, c.width / 2 - 512 * S, cr ? -cr[0] * S : c.height / 2 - 512 * S);
      const [x, y0] = this._pos(), s = sm(this.s), t = this.t, br = Math.sin(t * 2 * PI / 3.2), v = Math.abs(Math.cos(this.ph)) * this.e, P = this.pulse * this.e;
      const sx = 1 + .05 * v + .07 * P + s * (.09 - .018 * br), sy = 1 - .04 * v - .08 * P + s * (-.11 + .03 * br), y = y0 + R * (1 - sy) * .8;
      if (this.opt.glow) { const q = R * (this.opt.halo || 1.75), g = k.createRadialGradient(x, y, R * .7, x, y, q); g.addColorStop(0, `rgba(120,160,255,${.30 - .12 * s + .16 * P})`); g.addColorStop(1, 'rgba(120,160,255,0)'); k.fillStyle = g; k.beginPath(); k.arc(x, y, q, 0, 7); k.fill(); }
      if (this.opt.shadow !== false) { k.save(); k.translate(x, 800); k.scale(1, .12); const q = R * (1.15 + .12 * s), g = k.createRadialGradient(0, 0, 0, 0, 0, q); g.addColorStop(0, `rgba(0,0,0,${.34 + .1 * s})`); g.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, q, 0, 7); k.fill(); k.restore(); }
      // хвост: в движении тянется следом, во сне сворачивается вокруг, как у кота
      const tail = (a, b) => { const M = 200; for (let i = M * a | 0; i > M * b; i -= .5) {
        const u = i / M, j = i | 0, z = i - j, p = this.hist[j], q = this.hist[Math.min(200, j + 1)];
        let px = mix(p[0], q[0], z), py = mix(p[1], q[1], z) + this.e * (30 * u * Math.sin(2 * PI * 1.5 * t - 5 * u) - 34 * u * u);
        px -= (this.opt.tail || 0) * this.sw * this.e * Math.pow(u, .8); let r = R * .92 * Math.pow(1 - u, .95) * (.6 + .4 * Math.min(1, Math.hypot(px - x, py - y) / 60));
        if (s > .001) { const an = -.35 + 2.75 * u, w = R * mix(.62, 1.04, sm(u / .3)); px = mix(px, x + Math.cos(an) * w * 1.1, s); py = mix(py, y + Math.sin(an) * w * .80 + 2 * br, s); r = mix(r, R * .30 * Math.pow(1 - u, .55), s); }
        k.fillStyle = col(u); k.beginPath(); k.arc(px, py, Math.max(r, .5), 0, 7); k.fill(); } };
      tail(1, 0);
      k.save(); k.translate(x, y); k.rotate(.13 * this.face * v); k.scale(sx, sy);
      let g = k.createRadialGradient(-R * .32, -R * .47, R * .04, 0, 0, R);
      [[0, '#55555c'], [.55, '#1d1d21'], [.9, '#0c0c0e'], [1, this.opt.glow ? '#9a9dae' : '#5a5a66']].forEach(a => g.addColorStop(a[0], a[1])); k.fillStyle = g; k.beginPath(); k.arc(0, 0, R, 0, 7); k.fill();
      k.beginPath(); k.arc(0, 0, R * .985, 0, 7); k.clip(); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = 'round';
      const bmp = d => sm(d / .085) * (1 - sm((d - .115) / .085)), d = t - this.bl;
      const bq = Math.max(bmp(d), this.dbl ? bmp(d - .27) : 0), sl = sm((this.s - .12) / .6), q = Math.max(bq * (1 - sl), sl);
      for (const sd of [-1, 1]) {
        const th = .5 * this.face + sd * .30, W = 48 * Math.cos(th) + 14 * q, H = 100 * (1 - q) * (1 - .12 * v) + 13 * q;
        k.save(); k.translate(R * Math.sin(th), -14 + 10 * q + 14 * s);
        if (q > .8) { const z = (q - .8) / .2, dy = (sl > bq ? 18 : -20) * z; k.lineWidth = 13; k.beginPath(); k.moveTo(-W / 2 + 5, 0); k.bezierCurveTo(-W / 5, dy, W / 5, dy, W / 2 - 5, 0); k.stroke(); }
        else { const r = Math.min(W, H) / 2; k.beginPath(); k.roundRect(-W / 2, -H / 2, W, H, r); k.fill(); }
        k.restore();
      }
      k.restore();
      k.lineJoin = 'round'; k.lineCap = 'round'; const zs = this.opt.zs || 1;
      for (const z of this.zz) { const a = sm(z / .18) * (1 - sm((z - .6) / .4)), w = (20 + 30 * z) * zs; k.save(); k.globalAlpha = a; k.translate(x + 135 + 105 * z + 14 * Math.sin(z * 7), y - 165 - 200 * z / zs); k.rotate(-.12 + .2 * Math.sin(z * 5)); k.strokeStyle = col(.42 + .5 * z); k.lineWidth = (9 + 4 * z) * zs; k.beginPath(); k.moveTo(-w / 2, -w / 2); k.lineTo(w / 2, -w / 2); k.lineTo(-w / 2, w / 2); k.lineTo(w / 2, w / 2); k.stroke(); k.restore(); }
    }
  }
  root.LyrqonMascot = LyrqonMascot; if (typeof module !== 'undefined') module.exports = LyrqonMascot;
})(typeof window !== 'undefined' ? window : globalThis);
