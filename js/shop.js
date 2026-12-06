(function () {
  'use strict';
  var F = window.Flemio;
  if (!F) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ Кав'ярні ============ */
  // години: хвилини від початку доби
  var POINTS = [
    { id: 'center', name: 'Центр', addr: 'вул. Хрещатик, 22', ll: [50.4478, 30.5222], open: 8 * 60, close: 21 * 60 },
    { id: 'podil', name: 'Поділ', addr: 'вул. Петра Сагайдачного, 25', ll: [50.4632, 30.5186], open: 7 * 60 + 30, close: 22 * 60 },
    { id: 'pechersk', name: 'Печерськ', addr: 'вул. Лютеранська, 10', ll: [50.4447, 30.5301], open: 8 * 60, close: 21 * 60 },
    { id: 'obolon', name: 'Оболонь', addr: 'просп. Оболонський, 21', ll: [50.5103, 30.4984], open: 8 * 60, close: 21 * 60 },
    { id: 'left', name: 'Лівий берег', addr: 'вул. Євгена Сверстюка, 11', ll: [50.4497, 30.5937], open: 8 * 60, close: 20 * 60 }
  ];
  function hm(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return h + ':' + (mm < 10 ? '0' : '') + mm; }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function isOpen(p) { var n = nowMin(); return n >= p.open && n < p.close; }
  function openLabel(p) {
    return isOpen(p) ? 'Відчинено до ' + hm(p.close) : 'Зачинено · з ' + hm(p.open);
  }
  function pointById(id) { for (var i = 0; i < POINTS.length; i++) if (POINTS[i].id === id) return POINTS[i]; return null; }
  function uah(n) { return n.toLocaleString('uk-UA') + ' ₴'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ============ Кошик ============ */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('flemio-cart') || '{}') || {}; } catch (_) { cart = {}; }
  Object.keys(cart).forEach(function (id) { if (!F.find(id) || !(cart[id] > 0)) delete cart[id]; });
  function save() { try { localStorage.setItem('flemio-cart', JSON.stringify(cart)); } catch (_) {} }
  function count() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function total() { var s = 0; for (var k in cart) s += F.find(k).price * cart[k]; return s; }

  var badge = document.getElementById('badge');
  var cartBtn = document.getElementById('cartBtn');
  function updBadge(bump) {
    var n = count();
    badge.textContent = n;
    badge.classList.toggle('on', n > 0);
    cartBtn.setAttribute('aria-label', 'Кошик, товарів: ' + n);
    if (bump && !RM) {
      cartBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
      badge.animate([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }

  // кнопки «Додати»
  var addBtns = [].slice.call(document.querySelectorAll('[data-add]'));
  function updAdd(it) {
    addBtns.forEach(function (b) {
      b.querySelector('.add-price').textContent = it.price + ' ₴';
      b.setAttribute('aria-label', 'Додати в кошик: ' + it.name + ', ' + it.price + ' гривень');
    });
  }
  updAdd(F.item());
  document.addEventListener('flemio:item', function (e) { updAdd(e.detail); });

  function flyToCart(img, done) {
    if (RM || !img) { done(); return; }
    var r = img.getBoundingClientRect(), c = cartBtn.getBoundingClientRect();
    if (!r.width) { done(); return; }
    var f = document.createElement('img');
    f.src = img.src; f.className = 'fly'; f.alt = '';
    f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; f.style.width = r.width + 'px'; f.style.height = r.height + 'px';
    document.body.appendChild(f);
    var dx = c.left + c.width / 2 - (r.left + r.width / 2), dy = c.top + c.height / 2 - (r.top + r.height / 2);
    var k = Math.min(0.2, 40 / r.height);
    var lift = Math.min(160, Math.abs(dy) * 0.35 + 60);
    var a = f.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: 'translate(' + dx * 0.4 + 'px,' + (dy * 0.4 - lift) + 'px) scale(' + (0.45 + k) + ') rotate(-10deg)', opacity: 1, offset: 0.45 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ') rotate(-18deg)', opacity: 0.2 }
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
    a.onfinish = function () { f.remove(); done(); };
  }

  function add(id, img) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    flyToCart(img, function () { updBadge(true); renderCart(); });
  }
  addBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var it = F.item();
      F.pauseAuto();
      add(it.id, F.centerImg());
    });
  });

  /* ============ Панель ============ */
  var drawer = document.getElementById('drawer');
  var panel = drawer.querySelector('.panel');
  var titleEl = document.getElementById('panelTitle');
  var steps = {};
  [].forEach.call(drawer.querySelectorAll('.step'), function (s) { steps[s.getAttribute('data-step')] = s; });
  var TITLES = { cart: 'Кошик', checkout: 'Оформлення', done: 'Замовлення прийнято' };
  var lastFocus = null, at = 'cart';

  function go(step) {
    at = step;
    for (var k in steps) steps[k].classList.toggle('on', k === step);
    panel.setAttribute('data-at', step);
    titleEl.textContent = TITLES[step];
    if (step === 'checkout') refreshTime();
  }
  function lockScroll(on) {
    var sb = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = on ? 'hidden' : '';
    document.body.style.paddingRight = on && sb > 0 ? sb + 'px' : '';
    document.querySelector('.nav').style.paddingRight = on && sb > 0 ? 'calc(' + (window.innerWidth < 820 ? 16 : 40) + 'px + ' + sb + 'px)' : '';
  }
  function open(step) {
    lastFocus = document.activeElement;
    renderCart();
    go(step || 'cart');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    F.hold(true);
    setTimeout(function () { drawer.querySelector('.x').focus({ preventScroll: true }); }, 60);
  }
  function close() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    closeDD();
    F.hold(false);
    setTimeout(function () { lockScroll(false); }, 350);
    if (at === 'done') go('cart');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  cartBtn.addEventListener('click', function () { open('cart'); });
  [].forEach.call(document.querySelectorAll('[data-open-cart]'), function (b) { b.addEventListener('click', function () { open('cart'); }); });
  [].forEach.call(drawer.querySelectorAll('[data-close]'), function (b) { b.addEventListener('click', close); });
  document.getElementById('backBtn').addEventListener('click', function () { go('cart'); });
  document.addEventListener('keydown', function (e) {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') { if (dd.classList.contains('open')) closeDD(true); else close(); }
    if (e.key === 'Tab') { // фокус не виходить за панель
      var f = [].filter.call(panel.querySelectorAll('button, input, [tabindex="0"]'), function (el) { return el.offsetParent !== null && !el.disabled; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.getElementById('toMenu').addEventListener('click', function () {
    close();
    document.getElementById('menu').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  });

  /* ============ Крок 1: список ============ */
  var linesEl = document.getElementById('lines');
  var emptyEl = document.getElementById('empty');
  var cartFoot = document.getElementById('cartFoot');
  function renderCart() {
    var ids = Object.keys(cart);
    linesEl.innerHTML = ids.map(function (id) {
      var it = F.find(id);
      return '<li class="line" data-id="' + id + '">' +
        '<div class="line-img" style="background:' + it.color + '"><img src="' + it.src + '" alt="" loading="lazy"></div>' +
        '<div><h3>' + esc(it.name) + '</h3><p>' + uah(it.price) + (cart[id] > 1 ? ' × ' + cart[id] + ' = ' + uah(it.price * cart[id]) : '') + '</p></div>' +
        '<div class="qty"><button type="button" data-d="-1" aria-label="Менше: ' + esc(it.name) + '">−</button><span aria-live="polite">' + cart[id] + '</span>' +
        '<button type="button" data-d="1" aria-label="Більше: ' + esc(it.name) + '">+</button></div></li>';
    }).join('');
    var has = ids.length > 0;
    emptyEl.classList.toggle('on', !has);
    cartFoot.style.display = has ? '' : 'none';
    document.getElementById('sum').textContent = uah(total());
    if (typeof renderPrice === 'function' && chosen) renderPrice();
    document.getElementById('mini').innerHTML = ids.map(function (id) { return esc(F.find(id).name) + ' × ' + cart[id]; }).join('<br>');
  }
  linesEl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-d]');
    if (!b) return;
    var id = b.closest('.line').getAttribute('data-id');
    cart[id] += +b.getAttribute('data-d');
    if (cart[id] <= 0) delete cart[id];
    save(); updBadge(false); renderCart();
    if (!count()) document.getElementById('toMenu').focus();
  });
  document.getElementById('toCheckout').addEventListener('click', function () { if (count()) go('checkout'); });

  /* ============ Крок 2: оформлення ============ */
  var form = document.getElementById('form');
  var chosen = { point: null, when: 'asap', slot: null };

  // власний випадний список кав'ярень
  var dd = document.getElementById('dd');
  var ddBtn = dd.querySelector('.dd-btn');
  var ddList = dd.querySelector('.dd-list');
  var ddVal = document.getElementById('ddVal');
  var hl = 0;
  ddList.innerHTML = POINTS.map(function (p, i) {
    return '<li class="dd-opt" role="option" id="opt-' + p.id + '" data-i="' + i + '" aria-selected="false"><span><b>' + p.name + '</b><em>' + p.addr + '</em></span><small></small></li>';
  }).join('');
  var opts = [].slice.call(ddList.children);
  function setHL(i) { hl = (i + POINTS.length) % POINTS.length; opts.forEach(function (o, j) { o.classList.toggle('hl', j === hl); }); ddList.setAttribute('aria-activedescendant', opts[hl].id); }
  function openDD() {
    opts.forEach(function (o, i) { o.querySelector('small').textContent = openLabel(POINTS[i]); });
    dd.classList.add('open'); ddBtn.setAttribute('aria-expanded', 'true');
    setHL(chosen.point ? POINTS.indexOf(chosen.point) : 0);
    ddList.focus({ preventScroll: true });
  }
  function closeDD(focusBtn) {
    if (!dd.classList.contains('open')) return;
    dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false');
    if (focusBtn) ddBtn.focus({ preventScroll: true });
  }
  function choosePoint(p) {
    chosen.point = p; chosen.slot = null;
    ddVal.textContent = p.name + ' · ' + p.addr;
    ddVal.classList.remove('is-ph');
    opts.forEach(function (o, i) { o.setAttribute('aria-selected', POINTS[i] === p ? 'true' : 'false'); });
    dd.closest('.field').classList.remove('bad');
    refreshTime();
  }
  ddVal.classList.add('is-ph');
  ddBtn.addEventListener('click', function () { dd.classList.contains('open') ? closeDD(true) : openDD(); });
  ddList.addEventListener('click', function (e) {
    var o = e.target.closest('.dd-opt'); if (!o) return;
    choosePoint(POINTS[+o.getAttribute('data-i')]); closeDD(true);
  });
  ddList.addEventListener('mousemove', function (e) { var o = e.target.closest('.dd-opt'); if (o) setHL(+o.getAttribute('data-i')); });
  ddList.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { setHL(hl + 1); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { setHL(hl - 1); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { choosePoint(POINTS[hl]); closeDD(true); e.preventDefault(); }
    else if (e.key === 'Tab') closeDD(false);
  });
  ddBtn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { openDD(); e.preventDefault(); } });
  document.addEventListener('pointerdown', function (e) { if (!dd.contains(e.target)) closeDD(false); });

  // коли забрати
  var segBtns = [].slice.call(form.querySelectorAll('[data-when]'));
  var hint = document.getElementById('asapHint');
  var slotsEl = document.getElementById('slots');
  segBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.disabled) return;
      chosen.when = b.getAttribute('data-when');
      refreshTime();
    });
  });
  // «Якнайшвидше»: відчинено — протягом 5 хв; зачинено — першим на відкритті
  function asapInfo(p) {
    var n = nowMin();
    if (isOpen(p) && n + 5 <= p.close) return { t: n + 5, day: 0, now: true };
    if (n < p.open) return { t: p.open + 15, day: 0, now: false };
    return { t: p.open + 15, day: 1, now: false };
  }
  // націнка / знижка
  var RATE = { asap: 0.10, time: 0.05 };
  var RATE_NAME = { asap: 'Термінове приготування +10%', time: 'Приготування до обраного часу +5%' };
  function priceInfo() {
    var base = total(), r = RATE[chosen.when], adj = (r < 0 ? -1 : 1) * Math.round(base * Math.abs(r));
    return { base: base, adj: adj, pay: base + adj, label: RATE_NAME[chosen.when] };
  }
  function renderPrice() {
    var pi = priceInfo();
    document.getElementById('adj').innerHTML =
      '<div><span>Замовлення</span><span>' + uah(pi.base) + '</span></div>' +
      '<div class="' + (pi.adj < 0 ? 'minus' : 'plus') + '"><span>' + pi.label + '</span><span>' + (pi.adj < 0 ? '−' : '+') + uah(Math.abs(pi.adj)) + '</span></div>';
    document.getElementById('sum2').textContent = uah(pi.pay);
  }
  function slotList(p) {
    var n = nowMin(), list = [], start = Math.ceil((n + 20) / 15) * 15;
    for (var t = Math.max(start, p.open + 15); t <= p.close - 15; t += 15) list.push({ t: t, day: 0 });
    if (list.length < 8) {
      for (var t2 = p.open + 15; t2 <= p.close - 15 && list.length < 16; t2 += 15) list.push({ t: t2, day: 1 });
    }
    return list.slice(0, 16);
  }
  function refreshTime() {
    var p = chosen.point;
    segBtns.forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-when') === chosen.when ? 'true' : 'false'); });
    renderPrice();

    if (!p) {
      hint.textContent = chosen.when === 'asap' ? 'Приготуємо ваше замовлення протягом 5 хвилин. Оберіть кав\'ярню.' : 'Оберіть кав\'ярню — покажемо вільний час.';
      slotsEl.classList.remove('on'); return;
    }
    if (chosen.when === 'asap') {
      var a = asapInfo(p);
      hint.textContent = a.now ? 'Приготуємо ваше замовлення протягом 5 хвилин.'
        : 'Кав\'ярня зараз зачинена — приготуємо першим, ' + (a.day ? 'завтра ' : '') + 'о ' + hm(a.t) + '.';
      slotsEl.classList.remove('on');
      form.querySelector('[data-err="time"]').parentNode.classList.remove('bad');
      return;
    }
    hint.textContent = 'Оберіть зручний час (працює ' + hm(p.open) + '–' + hm(p.close) + ').';
    var list = slotList(p), html = '', lastDay = -1;
    list.forEach(function (s) {
      if (s.day !== lastDay) { html += '<p class="slots-day">' + (s.day ? 'Завтра' : 'Сьогодні') + '</p>'; lastDay = s.day; }
      var on = chosen.slot && chosen.slot.t === s.t && chosen.slot.day === s.day;
      html += '<button type="button" class="slot" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-t="' + s.t + '" data-day="' + s.day + '">' + hm(s.t) + '</button>';
    });
    slotsEl.innerHTML = html;
    slotsEl.classList.add('on');
  }
  slotsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.slot'); if (!b) return;
    chosen.slot = { t: +b.getAttribute('data-t'), day: +b.getAttribute('data-day') };
    [].forEach.call(slotsEl.querySelectorAll('.slot'), function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
    b.closest('.field').classList.remove('bad');
  });

  // телефон: +380 XX XXX XX XX
  var phone = form.elements.phone, nameInp = form.elements.name;
  function fmtPhone(v) {
    var d = v.replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(3); else if (d.indexOf('0') === 0) d = d.slice(1);
    d = d.slice(0, 9);
    var out = '+380';
    if (d.length) out += ' ' + d.slice(0, 2);
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += ' ' + d.slice(5, 7);
    if (d.length > 7) out += ' ' + d.slice(7, 9);
    return { text: out, n: d.length };
  }
  phone.addEventListener('focus', function () { if (!phone.value) phone.value = '+380 '; });
  phone.addEventListener('blur', function () { if (phone.value.replace(/\D/g, '') === '380') phone.value = ''; });
  phone.addEventListener('input', function () {
    var f = fmtPhone(phone.value);
    phone.value = f.n ? f.text : '+380 ';
    if (f.n === 9) phone.closest('.field').classList.remove('bad');
  });
  nameInp.addEventListener('input', function () { if (nameInp.value.trim()) nameInp.closest('.field').classList.remove('bad'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    function mark(key, isBad) { var el = form.querySelector('[data-err="' + key + '"]').parentNode; el.classList.toggle('bad', isBad); if (isBad) bad.push(el); }
    mark('point', !chosen.point);
    mark('time', !!chosen.point && chosen.when === 'time' && !chosen.slot);
    mark('name', !nameInp.value.trim());
    mark('phone', fmtPhone(phone.value).n !== 9);
    if (bad.length) {
      bad[0].scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' });
      var f = bad[0].querySelector('input, .dd-btn'); if (f) f.focus({ preventScroll: true });
      return;
    }
    var p = chosen.point, t, day = 0;
    var pi = priceInfo();
    var a = chosen.when === 'asap' ? asapInfo(p) : null;
    if (a) { t = a.t; day = a.day; } else { t = chosen.slot.t; day = chosen.slot.day; }
    var num = 'F-' + (100 + Math.floor(Math.random() * 900));
    document.getElementById('doneNum').textContent = num;
    document.getElementById('doneTxt').innerHTML = esc(nameInp.value.trim()) + ', чекаємо вас у кав\'ярні <b>' + esc(p.name) + '</b> (' + esc(p.addr) + '). ' +
      'Замовлення буде готове ' + (a && a.now ? '<b>протягом 5 хвилин</b>' : day ? '<b>завтра о ' + hm(t) + '</b>' : 'о <b>' + hm(t) + '</b>') + '.';
    document.getElementById('doneList').innerHTML = Object.keys(cart).map(function (id) {
      var it = F.find(id); return '<li><span>' + esc(it.name) + ' × ' + cart[id] + '</span><span>' + uah(it.price * cart[id]) + '</span></li>';
    }).join('') + '<li><span>' + pi.label + '</span><span>' + (pi.adj < 0 ? '−' : '+') + uah(Math.abs(pi.adj)) + '</span></li>' +
      '<li><b>До сплати</b><b>' + uah(pi.pay) + '</b></li>';
    cart = {}; save(); updBadge(false);
    go('done');
    if (!RM) document.querySelector('.tick svg').animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'ease-out' });
    document.getElementById('doneBtn').focus({ preventScroll: true });
  });
  document.getElementById('doneBtn').addEventListener('click', function () {
    form.reset(); chosen.slot = null; chosen.when = 'asap';
    close();
  });

  updBadge(false);
  renderCart();

  /* ============ Список кав'ярень і карта ============ */
  var plist = document.getElementById('plist');
  plist.innerHTML = POINTS.map(function (p, i) {
    return '<li class="pl rv" tabindex="0" data-i="' + i + '" aria-label="' + p.name + ', ' + p.addr + '">' +
      '<div class="pl-top"><h3>' + p.name + '</h3><span class="pl-open"></span></div>' +
      '<p class="pl-addr">' + p.addr + ' · ' + hm(p.open) + '–' + hm(p.close) + '</p>' +
      '<div class="pl-btns"><a class="chip" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + p.ll[0] + ',' + p.ll[1] + '">Маршрут</a>' +
      '<button type="button" class="chip dark" data-order="' + p.id + '">Замовити сюди</button></div></li>';
  }).join('');
  var plEls = [].slice.call(plist.children);
  function updOpen() { plEls.forEach(function (el, i) { var s = el.querySelector('.pl-open'); s.textContent = openLabel(POINTS[i]); s.classList.toggle('on', isOpen(POINTS[i])); }); }
  updOpen(); setInterval(updOpen, 60000);

  var map = null, pins = [], activeI = -1;
  function selectPoint(i, fly) {
    activeI = i;
    plEls.forEach(function (el, j) { el.classList.toggle('active', j === i); });
    if (!map) return;
    pins.forEach(function (m, j) { var el = m.getElement(); if (el) el.classList.toggle('active', j === i); });
    if (fly) map.flyTo(POINTS[i].ll, 15, { duration: RM ? 0 : 0.9 });
    pins[i].openPopup();
  }
  plist.addEventListener('click', function (e) {
    var ob = e.target.closest('[data-order]');
    if (ob) { e.stopPropagation(); var p = pointById(ob.getAttribute('data-order')); choosePoint(p); open(count() ? 'checkout' : 'cart'); return; }
    if (e.target.closest('a')) return;
    var li = e.target.closest('.pl'); if (li) selectPoint(+li.getAttribute('data-i'), true);
  });
  plist.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('pl')) { selectPoint(+e.target.getAttribute('data-i'), true); e.preventDefault(); }
  });

  var CUP = '<svg viewBox="0 0 24 24"><path d="M5 10h12l-1 7.5a2.5 2.5 0 0 1-2.5 2H8.5a2.5 2.5 0 0 1-2.5-2z"/><path d="M16.8 11.5h1a2 2 0 0 1 0 4h-1.6"/><path d="M9 7.5c-.9-1-.9-2 0-3M12.5 7.5c-.9-1-.9-2 0-3"/></svg>';
  function initMap() {
    if (map || !window.L) {
      if (!window.L) document.getElementById('map').innerHTML = '<p style="padding:24px;font-size:15px">Карта не завантажилася. Адреси — у списку зліва.</p>';
      return;
    }
    var touch = matchMedia('(hover: none)').matches;
    map = L.map('map', { scrollWheelZoom: false, dragging: !touch, zoomControl: true, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    pins = POINTS.map(function (p, i) {
      var m = L.marker(p.ll, { icon: L.divIcon({ className: 'pin', html: '<span>' + CUP + '</span>', iconSize: [44, 44], iconAnchor: [22, 44], popupAnchor: [0, -46] }), title: p.name, keyboard: false })
        .addTo(map)
        .bindPopup('<b>' + p.name + '</b><br>' + p.addr + '<br>' + hm(p.open) + '–' + hm(p.close));
      m.on('click', function () { selectPoint(i, false); });
      return m;
    });
    map.fitBounds(L.latLngBounds(POINTS.map(function (p) { return p.ll; })), { padding: [50, 50] });
    new ResizeObserver(function () { map.invalidateSize(); }).observe(document.getElementById('map'));
  }
  var mapIO = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) { mapIO.disconnect(); initMap(); }
  }, { rootMargin: '600px 0px' });
  mapIO.observe(document.getElementById('map'));

  /* ============ Поява блоків ============ */
  function whenImgs(el, cb) {
    var imgs = [].filter.call(el.querySelectorAll('img'), function (i) { return !i.complete; });
    if (!imgs.length) { cb(); return; }
    var left = imgs.length, fired = false;
    function one() { if (--left <= 0 && !fired) { fired = true; cb(); } }
    imgs.forEach(function (i) { i.loading = 'eager'; i.addEventListener('load', one); i.addEventListener('error', one); });
    setTimeout(function () { if (!fired) { fired = true; cb(); } }, 1500);
  }
  var rvIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      rvIO.unobserve(e.target);
      var el = e.target, sib = [].filter.call(el.parentNode.children, function (c) { return c.classList.contains('rv'); });
      el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 90 + 'ms';
      whenImgs(el, function () { el.classList.add('in'); });
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  [].forEach.call(document.querySelectorAll('.rv'), function (el) { rvIO.observe(el); });
  // картинки «Про нас» вантажимо заздалегідь
  var preIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.loading = 'eager'; preIO.unobserve(e.target); } });
  }, { rootMargin: '1400px 0px' });
  [].forEach.call(document.querySelectorAll('.about img'), function (i) { preIO.observe(i); });

  // головний екран ніколи не прокручується всередині (старі браузери без overflow:clip)
  var heroEl = document.getElementById('menu');
  heroEl.addEventListener('scroll', function () { if (heroEl.scrollTop || heroEl.scrollLeft) { heroEl.scrollTop = 0; heroEl.scrollLeft = 0; } });

  /* ============ Шапка ============ */
  var nav = document.querySelector('.nav'), hero = document.getElementById('menu'), ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle('solid', window.scrollY > hero.offsetHeight - nav.offsetHeight - 80);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
