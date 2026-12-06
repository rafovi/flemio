(function () {
  'use strict';

  /* ============ Меню ============ */
  // photo:true — коли буде справжня картинка img/<id>.webp; поки малюємо заглушку.
  var CATS = [
    { name: 'Кава', bits: ['bean', 'bean2'], items: [
      { id: 'kava-1', name: 'Еспресо', desc: 'Подвійний шот, горіхова крема', price: 60, color: '#D9B691', kind: 'small', liquid: '#6b3d22', foam: '#b9763f' },
      { id: 'kava-2', name: 'Капучино', desc: 'Еспресо, молоко, щільна пінка', price: 85, color: '#E8CFB2', kind: 'hot', liquid: '#f6e8d4', foam: '#c99566' },
      { id: 'kava-3', name: 'Лате', desc: 'Ніжне молоко і нотка кориці', price: 95, color: '#D3B08C', kind: 'tall', liquid: '#f1e0c8', foam: '#c58f5e' },
      { id: 'kava-4', name: 'Лавандовий раф', desc: 'Вершки, ваніль, лаванда', price: 120, color: '#CBBDE5', kind: 'tall', liquid: '#f3ecf6', foam: '#9b84c4' },
      { id: 'kava-5', name: 'Айс-лате', desc: 'Еспресо, молоко, багато льоду', price: 110, color: '#8EC5FF', kind: 'glass', liquid: '#c99a70', extra: 'ice' }
    ]},
    { name: 'Чай', bits: ['leaf', 'lemon'], items: [
      { id: 'chai-1', name: 'Матча-лате', desc: 'Японська матча на молоці', price: 130, color: '#BBD69E', kind: 'tall', liquid: '#cfe3a8', foam: '#7fa851' },
      { id: 'chai-2', name: 'Ягідний чай', desc: 'Малина, полуниця, свіжа м’ята', price: 90, color: '#EFA8AE', kind: 'glass', liquid: '#b8283e', extra: 'berries' },
      { id: 'chai-3', name: 'Імбирний чай', desc: 'Імбир, лимон, мед', price: 85, color: '#EECC82', kind: 'glass', liquid: '#d99a2b', extra: 'lemon' },
      { id: 'chai-4', name: 'Обліпиховий чай', desc: 'Обліпиха, апельсин, розмарин', price: 95, color: '#F4B583', kind: 'glass', liquid: '#ee7a18', extra: 'sea' },
      { id: 'chai-5', name: 'Масала', desc: 'Чорний чай, спеції, молоко', price: 105, color: '#DABA98', kind: 'hot', liquid: '#d2a679', foam: '#9a6a40' }
    ]},
    { name: 'Десерти', scale: 1.15, bits: ['berry', 'sugar'], items: [
      { id: 'desert-1', name: 'Чізкейк', desc: 'Нью-Йорк з полуницею', price: 140, color: '#F3C7C3', kind: 'cake', top: '#d8394d', body: '#f7e7c9', base: '#c48d55' },
      { id: 'desert-2', name: 'Круасан', desc: 'Вершкове масло, 27 шарів', price: 75, color: '#EED29F', kind: 'croissant' },
      { id: 'desert-3', name: 'Тірамісу', desc: 'Маскарпоне, еспресо, какао', price: 150, color: '#D6BEA5', kind: 'cake', top: '#5a341f', body: '#f4e6cf', base: '#8a5a37', layers: true },
      { id: 'desert-4', name: 'Еклер', desc: 'Заварний крем, чорний шоколад', price: 80, color: '#C2A48E', kind: 'eclair' },
      { id: 'desert-5', name: 'Сінабон', desc: 'Кориця, вершковий крем-сир', price: 95, color: '#A9D3FF', kind: 'roll' }
    ]}
  ];
  var N = 5;

  /* ============ Заглушки (SVG) ============ */
  function svgFor(it) {
    var s = '';
    var defs = '<defs>' +
      '<linearGradient id="cer" x1="0" x2="1"><stop offset="0" stop-color="#e3d4c1"/><stop offset=".32" stop-color="#fdf8f1"/><stop offset=".7" stop-color="#f1e6d7"/><stop offset="1" stop-color="#d9c7b0"/></linearGradient>' +
      '<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".15"/><stop offset=".8" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="pl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fbf6ef"/><stop offset="1" stop-color="#e2d3c0"/></linearGradient>' +
      '</defs>';
    var cx = 150, by = 372;
    if (it.kind === 'small' || it.kind === 'hot' || it.kind === 'tall') {
      var w = it.kind === 'small' ? 150 : it.kind === 'hot' ? 176 : 156;
      var h = it.kind === 'small' ? 128 : it.kind === 'hot' ? 196 : 262;
      var bw = w * 0.74, ty = by - h, ry = w * 0.13;
      s += '<path d="M' + (cx - w / 2) + ' ' + ty + 'L' + (cx + w / 2) + ' ' + ty + 'L' + (cx + bw / 2) + ' ' + (by - 14) +
        'Q' + (cx + bw / 2 - 2) + ' ' + by + ' ' + (cx + bw / 2 - 18) + ' ' + by + 'L' + (cx - bw / 2 + 18) + ' ' + by +
        'Q' + (cx - bw / 2 + 2) + ' ' + by + ' ' + (cx - bw / 2) + ' ' + (by - 14) + 'Z" fill="url(#cer)"/>';
      var sy = ty + h * 0.36, sh = h * 0.26;
      var k1 = (w - bw) / 2 / h;
      var x1 = w / 2 - k1 * (sy - ty), x2 = w / 2 - k1 * (sy + sh - ty);
      s += '<path d="M' + (cx - x1) + ' ' + sy + 'L' + (cx + x1) + ' ' + sy + 'L' + (cx + x2) + ' ' + (sy + sh) + 'L' + (cx - x2) + ' ' + (sy + sh) + 'Z" fill="#3B2418"/>';
      s += '<circle cx="' + cx + '" cy="' + (sy + sh / 2) + '" r="' + Math.min(14, sh * 0.28) + '" fill="none" stroke="#F2E8DA" stroke-width="2.4"/>';
      s += '<ellipse cx="' + cx + '" cy="' + ty + '" rx="' + w / 2 + '" ry="' + ry + '" fill="#efe3d3"/>';
      s += '<ellipse cx="' + cx + '" cy="' + (ty + 1.5) + '" rx="' + (w / 2 - 8) + '" ry="' + (ry - 5) + '" fill="' + it.liquid + '"/>';
      s += '<ellipse cx="' + cx + '" cy="' + (ty + 2) + '" rx="' + (w / 2 - 30) + '" ry="' + Math.max(3, ry - 13) + '" fill="' + it.foam + '" opacity=".55"/>';
    } else if (it.kind === 'glass') {
      var gw = 150, gbw = 120, gh = 268, gty = by - gh, lty = gty + 34;
      var gk = (gw - gbw) / 2 / gh;
      var lw = gw / 2 - gk * (lty - gty) - 5;
      s += '<path d="M' + (cx - lw) + ' ' + lty + 'L' + (cx + lw) + ' ' + lty + 'L' + (cx + gbw / 2 - 5) + ' ' + (by - 6) + 'L' + (cx - gbw / 2 + 5) + ' ' + (by - 6) + 'Z" fill="' + it.liquid + '" opacity=".88"/>';
      if (it.extra === 'ice') {
        s += '<path d="M' + (cx - lw) + ' ' + lty + 'L' + (cx + lw) + ' ' + lty + 'L' + (cx + lw - 4) + ' ' + (lty + 90) + 'L' + (cx - lw + 4) + ' ' + (lty + 90) + 'Z" fill="#f4ead9" opacity=".9"/>';
        [[-30, 30, 12], [18, 58, -10], [-8, 112, 20], [28, 150, -14]].forEach(function (c) {
          s += '<rect x="' + (cx + c[0] - 20) + '" y="' + (lty + c[1] - 20) + '" width="40" height="40" rx="8" fill="#fff" opacity=".5" transform="rotate(' + c[2] + ' ' + (cx + c[0]) + ' ' + (lty + c[1]) + ')"/>';
        });
        s += '<rect x="' + (cx + 22) + '" y="' + (gty - 70) + '" width="12" height="230" rx="6" fill="#3B2418" transform="rotate(12 ' + (cx + 28) + ' ' + (gty + 40) + ')"/>';
      } else if (it.extra === 'berries') {
        [[-28, 70, 15, '#d63b55'], [20, 110, 13, '#c22744'], [-10, 160, 14, '#e0566a'], [30, 52, 11, '#f0f0f0']].forEach(function (c) {
          s += '<circle cx="' + (cx + c[0]) + '" cy="' + (lty + c[1]) + '" r="' + c[2] + '" fill="' + c[3] + '" opacity="' + (c[3] === '#f0f0f0' ? 0 : .95) + '"/>';
        });
        s += '<path d="M' + (cx + 8) + ' ' + (lty + 20) + 'c18 -16 34 -10 38 2c-14 10 -28 12 -38 -2z" fill="#4f9a55"/>';
      } else if (it.extra === 'lemon') {
        s += '<circle cx="' + (cx - 10) + '" cy="' + (lty + 80) + '" r="34" fill="#f6dc5a" opacity=".95"/><circle cx="' + (cx - 10) + '" cy="' + (lty + 80) + '" r="27" fill="#fbeea2" opacity=".9"/>';
        for (var a = 0; a < 8; a++) s += '<path d="M' + (cx - 10) + ' ' + (lty + 80) + 'l' + (25 * Math.cos(a * Math.PI / 4)).toFixed(1) + ' ' + (25 * Math.sin(a * Math.PI / 4)).toFixed(1) + '" stroke="#f1d055" stroke-width="2.2"/>';
        s += '<rect x="' + (cx + 4) + '" y="' + (lty + 140) + '" width="34" height="18" rx="7" fill="#f4dfa6" opacity=".9" transform="rotate(-18 ' + (cx + 20) + ' ' + (lty + 150) + ')"/>';
      } else if (it.extra === 'sea') {
        [[-30, 60], [-12, 76], [14, 64], [26, 96], [-22, 120], [4, 140], [-34, 170], [22, 180]].forEach(function (c) {
          s += '<circle cx="' + (cx + c[0]) + '" cy="' + (lty + c[1]) + '" r="8" fill="#ffb347"/>';
        });
        s += '<path d="M' + (cx + 30) + ' ' + (gty - 30) + 'L' + (cx + 4) + ' ' + (lty + 120) + '" stroke="#4d7a4c" stroke-width="4" stroke-linecap="round"/>';
      }
      s += '<path d="M' + (cx - gw / 2) + ' ' + gty + 'L' + (cx + gw / 2) + ' ' + gty + 'L' + (cx + gbw / 2) + ' ' + by + 'L' + (cx - gbw / 2) + ' ' + by + 'Z" fill="url(#gl)" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linejoin="round"/>';
      s += '<ellipse cx="' + cx + '" cy="' + gty + '" rx="' + gw / 2 + '" ry="12" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"/>';
    } else {
      // тарілка
      s += '<ellipse cx="' + cx + '" cy="' + (by - 8) + '" rx="132" ry="26" fill="#d6c4ad"/>';
      s += '<ellipse cx="' + cx + '" cy="' + (by - 14) + '" rx="132" ry="26" fill="url(#pl)"/>';
      s += '<ellipse cx="' + cx + '" cy="' + (by - 14) + '" rx="96" ry="17" fill="#efe4d5"/>';
      var py = by - 20;
      if (it.kind === 'cake') {
        var top = py - 170;
        s += '<path d="M70 ' + (py - 10) + 'L70 ' + (top + 30) + 'L230 ' + (top + 10) + 'L230 ' + (py - 26) + 'Z" fill="' + it.body + '"/>';
        s += '<path d="M70 ' + (py - 10) + 'L70 ' + (py - 36) + 'L230 ' + (py - 50) + 'L230 ' + (py - 26) + 'Z" fill="' + it.base + '"/>';
        if (it.layers) {
          s += '<path d="M70 ' + (top + 76) + 'L230 ' + (top + 58) + 'L230 ' + (top + 80) + 'L70 ' + (top + 98) + 'Z" fill="' + it.base + '"/>';
          s += '<path d="M70 ' + (top + 128) + 'L230 ' + (top + 110) + 'L230 ' + (top + 130) + 'L70 ' + (top + 148) + 'Z" fill="' + it.base + '" opacity=".9"/>';
        }
        s += '<path d="M70 ' + (top + 30) + 'L150 ' + (top - 2) + 'L230 ' + (top + 10) + 'L230 ' + (top + 30) + 'Q150 ' + (top + 46) + ' 70 ' + (top + 52) + 'Z" fill="' + it.top + '"/>';
        if (!it.layers) {
          s += '<path d="M128 ' + (top - 6) + 'c-16 -30 22 -46 34 -24c10 18 -10 34 -34 24z" fill="#e2384f"/><path d="M136 ' + (top - 30) + 'l10 -12l8 12" stroke="#4f9a55" stroke-width="5" fill="none" stroke-linecap="round"/>';
          s += '<path d="M176 ' + (top + 2) + 'c-12 -24 18 -36 27 -19c8 14 -8 27 -27 19z" fill="#cf2d45"/>';
        }
      } else if (it.kind === 'croissant') {
        s += '<path d="M48 ' + (py - 40) + 'C60 ' + (py - 150) + ' 240 ' + (py - 150) + ' 252 ' + (py - 40) + 'C226 ' + (py - 70) + ' 200 ' + (py - 46) + ' 150 ' + (py - 46) + 'C100 ' + (py - 46) + ' 74 ' + (py - 70) + ' 48 ' + (py - 40) + 'Z" fill="#d7923f"/>';
        [[-56, 92], [-22, 118], [22, 118], [56, 92]].forEach(function (c) {
          s += '<path d="M' + (cx + c[0] - 6) + ' ' + (py - 50) + 'Q' + (cx + c[0] * 1.15) + ' ' + (py - c[1]) + ' ' + (cx + c[0] + 10) + ' ' + (py - 52) + '" stroke="#a9641f" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
        });
        s += '<path d="M90 ' + (py - 112) + 'Q150 ' + (py - 136) + ' 210 ' + (py - 112) + '" stroke="#f3c47c" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>';
      } else if (it.kind === 'eclair') {
        s += '<rect x="48" y="' + (py - 62) + '" width="204" height="52" rx="26" fill="#e2b06c"/>';
        s += '<rect x="52" y="' + (py - 70) + '" width="196" height="30" rx="15" fill="#3a2016"/>';
        s += '<rect x="60" y="' + (py - 128) + '" width="190" height="52" rx="26" fill="#e7b874" transform="rotate(-6 155 ' + (py - 102) + ')"/>';
        s += '<rect x="64" y="' + (py - 136) + '" width="182" height="30" rx="15" fill="#4a2a1b" transform="rotate(-6 155 ' + (py - 121) + ')"/>';
        s += '<path d="M90 ' + (py - 130) + 'Q150 ' + (py - 150) + ' 220 ' + (py - 146) + '" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>';
      } else if (it.kind === 'roll') {
        s += '<ellipse cx="' + cx + '" cy="' + (py - 50) + '" rx="108" ry="48" fill="#c98648"/>';
        s += '<ellipse cx="' + cx + '" cy="' + (py - 74) + '" rx="104" ry="52" fill="#dca061"/>';
        s += '<path d="M150 ' + (py - 74) + 'm0 0a10 8 0 0 1 20 0a28 20 0 0 1 -50 0a46 34 0 0 1 86 0a64 46 0 0 1 -120 0" stroke="#a8622a" stroke-width="7" fill="none" stroke-linecap="round"/>';
        s += '<path d="M64 ' + (py - 96) + 'Q90 ' + (py - 140) + ' 150 ' + (py - 134) + 'Q214 ' + (py - 140) + ' 236 ' + (py - 94) + 'Q226 ' + (py - 70) + ' 214 ' + (py - 92) + 'Q200 ' + (py - 54) + ' 184 ' + (py - 88) + 'Q160 ' + (py - 60) + ' 144 ' + (py - 90) + 'Q120 ' + (py - 58) + ' 108 ' + (py - 90) + 'Q90 ' + (py - 64) + ' 80 ' + (py - 88) + 'Q66 ' + (py - 74) + ' 64 ' + (py - 96) + 'Z" fill="#fbf6ee"/>';
      }
    }
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">' + defs + s + '</svg>');
  }

  CATS.forEach(function (c) {
    c.items.forEach(function (it) { it.src = it.photo === false ? svgFor(it) : 'img/' + it.id + '.webp?v=2'; });
  });

  /* ============ Декор (шматочки, що плавають) ============ */
  var BIT_SVG = {
    bean: '<svg viewBox="0 0 40 52"><ellipse cx="20" cy="26" rx="17" ry="24" fill="#5a3826"/><path d="M21 4c-7 8 6 14 0 22s7 14 0 22" stroke="#2c180f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    bean2: '<svg viewBox="0 0 40 52"><ellipse cx="20" cy="26" rx="17" ry="24" fill="#7b4f34"/><path d="M21 4c-7 8 6 14 0 22s7 14 0 22" stroke="#43271a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    leaf: '<svg viewBox="0 0 50 50"><path d="M5 45C5 19 21 6 46 4C44 29 31 45 5 45Z" fill="#7d9c55"/><path d="M8 42C20 30 30 20 42 8" stroke="#5c7a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
    lemon: '<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="22" fill="#f4d24e"/><circle cx="25" cy="25" r="17" fill="#fbeb9c"/><g stroke="#f1cf55" stroke-width="2">' +
      '<path d="M25 25V9M25 25V41M25 25H9M25 25H41M25 25L14 14M25 25L36 36M25 25L36 14M25 25L14 36"/></g></svg>',
    berry: '<svg viewBox="0 0 50 54"><path d="M25 52C8 40 4 26 8 18C13 10 21 12 25 15C29 12 37 10 42 18C46 26 42 40 25 52Z" fill="#df3f55"/><path d="M15 12L25 18L35 12L30 6L25 10L20 6Z" fill="#4f9a55"/>' +
      '<g fill="#f7d36a"><circle cx="18" cy="26" r="1.6"/><circle cx="31" cy="25" r="1.6"/><circle cx="25" cy="34" r="1.6"/><circle cx="17" cy="37" r="1.6"/><circle cx="33" cy="37" r="1.6"/><circle cx="25" cy="44" r="1.6"/></g></svg>',
    sugar: '<svg viewBox="0 0 50 50"><rect x="7" y="7" width="36" height="36" rx="7" fill="#fbf7f0"/><rect x="7" y="7" width="36" height="12" rx="6" fill="#fff"/><g fill="#e6dccd"><circle cx="16" cy="28" r="1.5"/><circle cx="30" cy="33" r="1.5"/><circle cx="24" cy="24" r="1.5"/><circle cx="34" cy="24" r="1.2"/></g></svg>'
  };
  var BITS = [ // x, y (частка екрана), розмір (u), поворот
    [.12, .22, 110, -18], [.87, .2, 90, 22], [.07, .72, 80, 12], [.66, .15, 70, -10], [.4, .17, 60, 30]
  ];

  /* ============ Утиліти ============ */
  function bez(x1, y1, x2, y2) {
    function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
    function b(p1, p2) { return 3 * p2 - 6 * p1; }
    function c(p1) { return 3 * p1; }
    function calc(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
    function slope(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var t = x;
      for (var i = 0; i < 8; i++) {
        var s = slope(t, x1, x2); if (Math.abs(s) < 1e-6) break;
        t -= (calc(t, x1, x2) - x) / s;
      }
      t = Math.min(1, Math.max(0, t));
      return calc(t, y1, y2);
    };
  }
  var glide = bez(.25, .75, .2, 1);
  var outExpo = bez(.16, 1, .3, 1);
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mod(n, m) { return ((n % m) + m) % m; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOUSE = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ============ Елементи ============ */
  var body = document.body;
  var hero = document.querySelector('.hero');
  var arc = document.querySelector('.arc');
  var revealEl = document.querySelector('.reveal');
  var titleEl = document.getElementById('title');
  var descEl = document.getElementById('desc');
  var countEl = document.getElementById('count');
  var bitsEl = document.querySelector('.bits');
  var autoBtn = document.getElementById('auto');
  var tabs = [].slice.call(document.querySelectorAll('.tab'));
  var tabHl = document.querySelector('.tab-hl');
  var root = document.documentElement;

  /* ============ Розміри ============ */
  var vw, H, u, cx, cy, phone, spread;
  // |k|: dx, dy, висота, rz, ry (у одиницях u)
  var SLOTS = [
    [0, 0, 400, 0, 0],
    [330, 34, 285, 5, 12],
    [565, 78, 236, 9, 18],
    [770, 128, 206, 13, 22],
    [950, 178, 186, 16, 26]
  ];
  function measure() {
    vw = document.documentElement.clientWidth;
    H = hero.clientHeight;
    phone = vw < 820;
    if (phone) {
      u = Math.min(vw / 480, H / 900);
      cy = H * 0.42;
      spread = 0.8;
    } else {
      u = Math.min(vw / 1440, H / 900);
      cy = H / 2 - 60 * u;
      spread = 1;
    }
    cx = vw / 2;
    // коло для зміни кольору: від центру дуги до найдальшого кута
    var R = 1.25 * Math.max(Math.hypot(cx, cy), Math.hypot(vw - cx, H - cy), Math.hypot(cx, H - cy));
    revealEl.style.width = revealEl.style.height = 2 * R + 'px';
    revealEl.style.left = cx - R + 'px';
    revealEl.style.top = cy - R + 'px';
    arc.style.perspectiveOrigin = cx + 'px ' + cy + 'px';
    fitTitle();
    placeTabHl();
  }

  /* ============ Пул товарів на дузі ============ */
  var POOL = 11;
  var nodes = [];
  for (var i = 0; i < POOL; i++) {
    var el = document.createElement('div');
    el.className = 'item';
    el.innerHTML = '<div class="sh"></div><img alt="" draggable="false" decoding="async">';
    arc.appendChild(el);
    nodes.push({ el: el, img: el.lastChild, src: '', k: 0, vis: false });
  }

  var cat = 0;
  var pos = 0, target = 0;
  var tween = null;
  var floatOn = !RM;
  var leave = 0; // 0..1 — товари йдуть униз при зміні вкладки
  var entered = false;

  function slotAt(k) {
    var a = Math.min(Math.abs(k), 4), i0 = Math.floor(a), i1 = Math.min(4, i0 + 1), f = a - i0;
    var s0 = SLOTS[i0], s1 = SLOTS[i1], sg = k < 0 ? -1 : 1;
    return {
      dx: sg * lerp(s0[0], s1[0], f), dy: lerp(s0[1], s1[1], f), h: lerp(s0[2], s1[2], f),
      rz: sg * lerp(s0[3], s1[3], f), ry: -sg * lerp(s0[4], s1[4], f)
    };
  }

  function render(now) {
    var base = Math.floor(pos) - 5;
    var items = CATS[cat].items;
    for (var i = 0; i < POOL; i++) {
      var n = nodes[i], j = base + i, k = j - pos, ak = Math.abs(k);
      var op = ak <= 3.3 ? 1 : ak >= 3.9 ? 0 : 1 - (ak - 3.3) / 0.6;
      op *= 1 - leave;
      if (!entered) op = 0;
      n.k = k;
      if (op <= 0.01) { if (n.vis) { n.el.style.visibility = 'hidden'; n.vis = false; } continue; }
      var it = items[mod(j, N)];
      if (n.src !== it.src) { n.img.src = it.src; n.src = it.src; }
      var s = slotAt(k);
      var x = cx + s.dx * u * spread, y = cy + s.dy * u, h = s.h * u, rz = s.rz;
      if (floatOn) {
        var b = Math.sin(now / 4600 * 2 * Math.PI + 1.37 * j);
        y -= (0.5 * b + 0.5) * 9 * u;
        rz += 0.6 * b;
      }
      y += leave * 90 * u;
      var sc = h / 400 * (CATS[cat].scale || 1);
      n.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (-ak * 40).toFixed(1) + 'px) rotateZ(' + rz.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      n.el.style.opacity = op.toFixed(3);
      n.el.style.zIndex = 20 - Math.round(ak * 4);
      if (!n.vis) { n.el.style.visibility = 'visible'; n.vis = true; }
    }
  }

  /* ============ Анімація pos ============ */
  function tweenTo(to, dur, ease, onMid) {
    tween = { from: pos, to: to, t0: performance.now(), dur: dur, ease: ease || glide, mid: onMid, midDone: false };
  }
  function current() { return mod(Math.round(target), N); }

  function goTo(t, opts) {
    opts = opts || {};
    var prev = current();
    target = t;
    if (RM) { pos = t; tween = null; }
    else {
      var dist = Math.abs(t - pos);
      var dur = opts.dur || Math.max(380, 650 + 160 * Math.max(0, dist - 1));
      tweenTo(t, dur, glide, null);
    }
    if (current() !== prev || opts.force) {
      setTimeout(function () { changeFlavour(opts.dir || (t >= pos ? 1 : -1)); }, RM ? 0 : 80);
    }
    touchAuto();
  }

  /* ============ Колір, назва, номер ============ */
  var revealAnim = null;
  function setFlav(c) { root.style.setProperty('--flav', c); }

  function reveal(color) {
    if (revealAnim) { revealAnim.finish(); }
    if (RM) { setFlav(color); return; }
    root.style.setProperty('--rv', color);
    revealAnim = revealEl.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.25,.75,.2,1)', fill: 'forwards' });
    var a = revealAnim;
    a.onfinish = function () {
      setFlav(color);
      requestAnimationFrame(function () {
        if (revealAnim === a) { a.cancel(); revealAnim = null; root.style.setProperty('--rv', 'transparent'); }
      });
    };
  }

  function buildTitle(name) {
    var frag = document.createDocumentFragment(), letters = [];
    name.split(' ').forEach(function (word, wi) {
      if (wi) frag.appendChild(document.createTextNode(' '));
      var w = document.createElement('span'); w.className = 'w';
      Array.from(word).forEach(function (ch) {
        var l = document.createElement('span'); l.className = 'l'; l.textContent = ch;
        w.appendChild(l); letters.push(l);
      });
      frag.appendChild(w);
    });
    return { frag: frag, letters: letters };
  }

  var measureCtx = document.createElement('canvas').getContext('2d');
  function fitTitle() {
    var it = CATS[cat].items[current()];
    if (!it) return;
    measureCtx.font = '700 100px Unbounded';
    var up = it.name.toUpperCase();
    var size;
    if (phone) {
      var longest = 0;
      up.split(' ').forEach(function (w) { longest = Math.max(longest, measureCtx.measureText(w).width); });
      size = Math.min(Math.max(30, Math.min(52, vw * 0.1)), (vw - 40) * 100 / longest);
    } else {
      var full = measureCtx.measureText(up).width;
      size = Math.min(78 * u, 740 * u * 100 / full);
    }
    titleEl.style.fontSize = size.toFixed(1) + 'px';
  }

  var titleAnims = [];
  function swapTitle(it, dir) {
    var oldL = [].slice.call(titleEl.querySelectorAll('.l'));
    titleAnims.forEach(function (a) { a.cancel(); });
    titleAnims = [];
    function put() {
      var b = buildTitle(it.name.toUpperCase());
      titleEl.textContent = '';
      titleEl.appendChild(b.frag);
      titleEl.setAttribute('aria-label', it.name);
      fitTitle();
      descEl.innerHTML = it.desc + '<b>' + it.price + ' ₴</b>';
      return b.letters;
    }
    if (RM || !oldL.length) { put(); return; }
    var outT = 300;
    oldL.forEach(function (l, i) {
      titleAnims.push(l.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(' + (-dir * 110) + '%)', opacity: 0 }],
        { duration: outT, delay: i * 11, easing: 'cubic-bezier(.45,0,.75,.3)', fill: 'forwards' }));
    });
    descEl.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 220, fill: 'forwards' });
    var t = setTimeout(function () {
      var letters = put();
      letters.forEach(function (l, i) {
        titleAnims.push(l.animate([{ transform: 'translateY(' + (dir * 110) + '%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 620, delay: 40 + i * 22, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
      });
      descEl.getAnimations().forEach(function (a) { a.cancel(); });
      descEl.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 160, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    }, outT * 0.6 + oldL.length * 6);
    titleAnims.push({ cancel: function () { clearTimeout(t); } });
  }

  function swapCount(n) {
    var txt = (n < 10 ? '0' : '') + n;
    if (RM) { countEl.textContent = txt; return; }
    countEl.getAnimations().forEach(function (a) { a.cancel(); });
    countEl.animate([{ translate: '0 0', opacity: 1 }, { translate: '0 -10px', opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    setTimeout(function () {
      countEl.getAnimations().forEach(function (a) { a.cancel(); });
      countEl.textContent = txt;
      countEl.animate([{ translate: '0 14px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    }, 280);
  }

  function changeFlavour(dir) {
    var idx = current(), it = CATS[cat].items[idx];
    reveal(it.color);
    swapTitle(it, dir);
    swapCount(idx + 1);
    document.dispatchEvent(new CustomEvent('flemio:item', { detail: it }));
  }

  /* ============ Вкладки ============ */
  function placeTabHl(c) {
    var a = tabs[c == null ? cat : c];
    if (!a) return;
    tabHl.style.left = a.offsetLeft + 'px';
    tabHl.style.width = a.offsetWidth + 'px';
  }
  var switching = false;
  function setCat(c) {
    if (c === cat || switching) return;
    tabs.forEach(function (t, i) { t.classList.toggle('active', i === c); t.setAttribute('aria-pressed', i === c ? 'true' : 'false'); });
    var prevCat = cat;
    touchAuto();
    if (RM) {
      cat = c; pos = target = 0; tween = null; placeTabHl(); setBits(false); changeFlavour(1); return;
    }
    switching = true;
    placeTabHl(c);
    var t0 = performance.now();
    // 1) поточні товари йдуть униз
    (function out(now) {
      var t = clamp((now - t0) / 280, 0, 1);
      leave = t * t;
      if (t < 1) { requestAnimationFrame(out); return; }
      // 2) нова категорія: товари заїжджають справа
      cat = c;
      target = 0; pos = -2.6; leave = 0;
      tweenTo(0, 1300, outExpo);
      changeFlavour(c > prevCat ? 1 : -1);
      setBits(true);
      switching = false;
    })(t0);
  }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { setCat(i); }); });

  /* ============ Декор ============ */
  var bitEls = [];
  function setBits(anim) {
    var kinds = CATS[cat].bits;
    var old = bitEls;
    bitEls = BITS.map(function (b, i) {
      var d = document.createElement('div');
      d.className = 'bit';
      d.style.setProperty('--s', b[2]);
      d.style.left = (b[0] * 100) + '%';
      d.style.top = (b[1] * 100) + '%';
      d.style.transform = 'rotate(' + b[3] + 'deg)';
      d.innerHTML = BIT_SVG[kinds[i % kinds.length]];
      if (i === 1 || i === 3 || i === 4) d.classList.add('ph-hide');
      bitsEl.appendChild(d);
      if (RM) { d.style.opacity = .55; return d; }
      d.animate([{ opacity: 0, translate: '0 20px' }, { opacity: .7, translate: '0 0' }], { duration: 900, delay: (anim ? 200 : 300) + 90 * i, easing: 'ease-out', fill: 'both' });
      var sx = (i % 2 ? -1 : 1) * (12 + i % 3);
      d.animate([{ translate: '0 0', rotate: '0deg' }, { translate: sx + 'px ' + (-(22 + 3 * i)) + 'px', rotate: (i % 2 ? -11 : 11) + 'deg' }, { translate: '0 0', rotate: '0deg' }],
        { duration: 7000 + 900 * i, iterations: Infinity, easing: 'ease-in-out', composite: 'add' });
      return d;
    });
    old.forEach(function (d) {
      if (RM) { d.remove(); return; }
      var a = d.animate([{ opacity: getComputedStyle(d).opacity }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      a.onfinish = function () { d.remove(); };
    });
  }

  /* ============ Перетягування / тап ============ */
  var drag = null, vel = 0;
  arc.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || switching) return;
    drag = { x: e.clientX, y: e.clientY, pos0: pos, active: false, lastX: e.clientX, lastT: performance.now(), id: e.pointerId };
    vel = 0;
  });
  arc.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    if (!drag.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
      drag.active = true; tween = null;
      try { arc.setPointerCapture(e.pointerId); } catch (_) {}
      body.classList.add('dragging');
    }
    var slotPx = SLOTS[1][0] * u * spread;
    var p = drag.pos0 - dx / slotPx;
    var now = performance.now(), dt = Math.max(1, now - drag.lastT);
    var v = -(e.clientX - drag.lastX) / slotPx / dt;
    vel = lerp(vel, v, 0.4);
    drag.lastX = e.clientX; drag.lastT = now;
    pos = p;
    touchAuto();
  });
  function release(e, cancel) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    body.classList.remove('dragging');
    if (d.active) {
      if (cancel && Math.abs(pos - Math.round(pos)) < 0.02) { pos = Math.round(pos); return; }
      var to = Math.round(pos + clamp(vel * 220, -2, 2));
      var dur = Math.max(380, 650 * Math.min(1, Math.abs(to - pos) + 0.35));
      goTo(to, { dur: dur, dir: to >= d.pos0 ? 1 : -1 });
      return;
    }
    if (cancel) return;
    // тап: який товар під пальцем
    var hit = hitTest(e.clientX, e.clientY);
    if (hit !== null && Math.round(hit) !== 0) goTo(target + Math.round(hit));
  }
  arc.addEventListener('pointerup', function (e) { release(e, false); });
  arc.addEventListener('pointercancel', function (e) { release(e, true); });

  function hitTest(x, y) {
    var best = null, bz = -1;
    nodes.forEach(function (n) {
      if (!n.vis) return;
      var r = n.img.getBoundingClientRect();
      // беремо середину картинки (без порожніх країв)
      var ix = r.left + r.width * 0.15, iw = r.width * 0.7, iy = r.top + r.height * 0.2, ih = r.height * 0.75;
      if (x >= ix && x <= ix + iw && y >= iy && y <= iy + ih) {
        var z = +n.el.style.zIndex;
        if (z > bz) { bz = z; best = n.k + (pos - target); }
      }
    });
    return best;
  }
  if (MOUSE) {
    arc.addEventListener('mousemove', function (e) {
      if (drag && drag.active) return;
      arc.style.cursor = hitTest(e.clientX, e.clientY) !== null ? 'pointer' : 'grab';
    });
  }

  /* ============ Кнопки, клавіші ============ */
  document.getElementById('next').addEventListener('click', function () { goTo(target + 1, { dir: 1 }); });
  document.getElementById('prev').addEventListener('click', function () { goTo(target - 1, { dir: -1 }); });
  document.addEventListener('keydown', function (e) {
    if (!entered || e.altKey || e.ctrlKey || e.metaKey) return;
    var r = hero.getBoundingClientRect();
    if (r.bottom < H * 0.5) return;
    if (e.key === 'ArrowRight') { goTo(target + 1, { dir: 1 }); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { goTo(target - 1, { dir: -1 }); e.preventDefault(); }
  });

  /* ============ Автогортання ============ */
  var autoOn = !RM, lastTouch = 0, AUTO_MS = 3200;
  var held = false; // панель кошика відкрита — не гортаємо
  function touchAuto() { lastTouch = performance.now(); }
  function setAuto(on) { autoOn = on; autoBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); touchAuto(); }
  setAuto(autoOn);
  autoBtn.addEventListener('click', function () { setAuto(!autoOn); });
  var heroVis = 1;
  new IntersectionObserver(function (es) { heroVis = es[0].intersectionRatio; }, { threshold: [0, .3, .6, 1] }).observe(hero);

  /* ============ Головний цикл ============ */
  function frame(now) {
    if (tween) {
      var t = clamp((now - tween.t0) / tween.dur, 0, 1);
      pos = lerp(tween.from, tween.to, tween.ease(t));
      if (t >= 1) { pos = tween.to; tween = null; }
    }
    if (entered && autoOn && !held && !drag && !switching && !document.hidden && heroVis >= 0.6 && now - lastTouch > AUTO_MS) {
      goTo(target + 1, { dir: 1 });
    }
    render(now);
    requestAnimationFrame(frame);
  }

  /* ============ Заставка ============ */
  var intro = document.getElementById('intro');
  var brand = document.querySelector('.brand');
  var nav = document.querySelector('.nav');

  function enterHero(fast) {
    if (entered) return;
    entered = true;
    body.classList.remove('locked');
    var it = CATS[cat].items[0];
    setFlav(it.color);
    swapTitle(it, 1);
    countEl.textContent = '01';
    setBits(false);
    var fade = function (sel, delay, from) {
      var el = document.querySelector(sel);
      if (RM || fast === 'instant') { el.style.opacity = 1; return; }
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: delay, easing: 'cubic-bezier(.22,.9,.24,1)', fill: 'backwards' });
      el.style.opacity = 1;
    };
    fade('.tabs', 150);
    fade('.nav-right', 250);
    fade('.rings', 0);
    fade('.controls', 500);
    fade('.count', 620);
    if (!RM) {
      titleEl.querySelectorAll('.l').forEach(function (l, i) {
        l.animate([{ transform: 'translateY(110%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 350 + i * 25, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      });
      descEl.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 600, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      pos = -2.6; target = 0;
      tweenTo(0, 1700, outExpo);
    }
    touchAuto();
    placeTabHl();
  }

  function runIntro() {
    if (RM) { intro.classList.add('gone'); brand.classList.add('on'); enterHero('instant'); return; }
    // копія логотипа шапки — ті самі букви і відстані, лише збільшена
    var r = brand.getBoundingClientRect();
    var logo = brand.cloneNode(true);
    logo.classList.add('intro-logo', 'on');
    logo.removeAttribute('href');
    logo.style.left = r.left + 'px';
    logo.style.top = r.top + 'px';
    logo.style.width = r.width + 'px';
    logo.style.height = r.height + 'px';
    body.appendChild(logo);
    var S = Math.min(vw * 0.7, 560) / r.width;
    var tx = vw / 2 - r.width * S / 2 - r.left;
    var ty = window.innerHeight / 2 - r.height * S / 2 - r.top;
    var start = 'translate(' + tx + 'px,' + ty + 'px) scale(' + S + ')';
    logo.style.transform = start;

    var done = false, timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    var cups = logo.querySelectorAll('.cup'), steams = logo.querySelectorAll('.steam'), letters = logo.querySelectorAll('.word span');
    cups.forEach(function (p, i) {
      p.animate([{ strokeDashoffset: 80 }, { strokeDashoffset: 0 }], { duration: 800, delay: 150 + i * 250, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    });
    steams.forEach(function (p, i) {
      p.animate([{ strokeDashoffset: 14, transform: 'translateY(3px)', opacity: 0 }, { strokeDashoffset: 0, transform: 'translateY(0)', opacity: .75 }],
        { duration: 900, delay: 750 + i * 180, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    });
    letters.forEach(function (l, i) {
      l.animate([{ opacity: 0, transform: 'translateY(60%)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 650, delay: 650 + i * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    });

    function finish(skip) {
      if (done) return; done = true;
      timers.forEach(clearTimeout);
      if (skip) {
        logo.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); });
      }
      // логотип летить у шапку, заставка зникає
      var fly = logo.animate([{ transform: start }, { transform: 'translate(0,0) scale(1)' }], { duration: skip ? 600 : 950, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: skip ? 450 : 700, delay: skip ? 0 : 200, easing: 'ease-out', fill: 'forwards' })
        .onfinish = function () { intro.classList.add('gone'); };
      later(function () { enterHero(); }, skip ? 120 : 380);
      fly.onfinish = function () { brand.classList.add('on'); logo.remove(); };
    }
    intro.querySelector('.skip').addEventListener('click', function () { finish(true); });
    later(function () { finish(false); }, 2300);
  }

  /* ============ Доступ для shop.js ============ */
  window.Flemio = {
    CATS: CATS,
    item: function () { return CATS[cat].items[current()]; },
    find: function (id) {
      for (var c = 0; c < CATS.length; c++) for (var i = 0; i < N; i++) if (CATS[c].items[i].id === id) return CATS[c].items[i];
      return null;
    },
    centerImg: function () {
      var best = null, bd = 9;
      nodes.forEach(function (n) { if (n.vis && Math.abs(n.k) < bd) { bd = Math.abs(n.k); best = n.img; } });
      return best;
    },
    pauseAuto: function () { touchAuto(); },
    hold: function (on) { held = !!on; touchAuto(); }
  };

  /* ============ Старт ============ */
  window.addEventListener('resize', measure);
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); }).observe(hero);
  measure();
  // перша назва (щоб шрифт уже був, коли міряємо)
  var fontsReady = document.fonts && document.fonts.load ? Promise.all([
    document.fonts.load('700 100px Unbounded'), document.fonts.load('600 22px Unbounded'), document.fonts.load('500 14px "JetBrains Mono"')
  ]).catch(function () {}) : Promise.resolve();
  var timeout = new Promise(function (r) { setTimeout(r, 1500); });
  // заздалегідь розпаковуємо картинки
  CATS.forEach(function (c) { c.items.forEach(function (it) { var im = new Image(); im.src = it.src; if (im.decode) im.decode().catch(function () {}); }); });
  Promise.race([fontsReady, timeout]).then(function () {
    measure();
    requestAnimationFrame(frame);
    runIntro();
  });
})();
