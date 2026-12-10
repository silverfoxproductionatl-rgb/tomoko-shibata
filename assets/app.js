/* Shared interactions: fixed nav state, hero slideshow, reveal, and the card viewer
   (tap to enlarge, swipe/drag left-right, swipe down / outside click / Esc to close). */
(() => {
  'use strict';
  const doc = document, root = doc.documentElement;
  root.classList.add('js');
  const T = window.__T || { close: 'Close', play: 'Play' };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = doc) => c.querySelector(s), $$ = (s, c = doc) => [...c.querySelectorAll(s)];

  /* header solid state + active section */
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  let activeId = '';
  const navLinks = $$('[data-nav]');
  const sections = navLinks.map(a => $('#' + a.dataset.nav)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { activeId = e.target.id; navLinks.forEach(a => { const on = a.dataset.nav === activeId; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        const act = $('.gnav a.on'); if (act && matchMedia('(max-width:980px)').matches) { const n = act.closest('.gnav'); n.scrollTo({ left: act.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' }); } } });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(el => rv.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('in'));
  /* language switch keeps the same section */
  const ls = $('[data-lang-switch]');
  if (ls) { const base = ls.getAttribute('href'); const upd = () => ls.setAttribute('href', base + (location.hash || (activeId ? '#' + activeId : ''))); ls.addEventListener('click', upd); ls.addEventListener('focus', upd); ls.addEventListener('pointerdown', upd); }

  /* hero slideshow */
  const slides = $$('.slide');
  if (slides.length > 1 && !reduce) {
    let k = 0; const step = () => { if (doc.hidden) return; slides[k].classList.remove('on'); k = (k + 1) % slides.length; slides[k].classList.add('on'); };
    setInterval(step, 7000);
  }

  /* ---------- card viewer ---------- */
  const viewer = $('#viewer'), vcard = $('.vcard', viewer), slot = $('.v-slot', viewer), back = $('.v-back', viewer);
  const prevB = $('.v-nav.prev', viewer), nextB = $('.v-nav.next', viewer);
  let st = null; // {cards, i, opener}
  let busy = false, lockY = 0;
  const lock = () => { lockY = scrollY; const b = doc.body.style; b.position = 'fixed'; b.top = -lockY + 'px'; b.left = '0'; b.right = '0'; b.width = '100%'; root.style.scrollBehavior = 'auto'; };
  const unlock = () => { const b = doc.body.style; b.position = b.top = b.left = b.right = b.width = ''; scrollTo(0, lockY); root.style.scrollBehavior = ''; };
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));

  function mount(li) {
    const d = $('.detail', li);
    const c = d.cloneNode(true); c.hidden = false; c.removeAttribute('hidden');
    slot.replaceChildren(c);
    vcard.dataset.layout = d.dataset.layout;
    vcard.setAttribute('aria-label', d.dataset.label || '');
    const b = doc.createElement('button'); b.type = 'button'; b.className = 'v-close'; b.setAttribute('aria-label', T.close); b.addEventListener('click', close);
    ($('.d-media', c) || vcard).appendChild(b);
    $$('.d-body', c).forEach(x => x.scrollTop = 0);
    $$('img', c).forEach(im => { im.loading = 'eager'; im.draggable = false; });
    const yt = $('[data-yt]', c); if (yt) yt.addEventListener('click', () => {
      const f = doc.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + yt.dataset.yt + '?autoplay=1&rel=0'; f.title = d.dataset.label || ''; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; yt.replaceWith(f);
    });
  }
  function open(cards, i, opener) {
    st = { cards, i, opener };
    viewer.classList.toggle('multi', cards.length > 1);
    mount(cards[i]);
    lock(); viewer.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { viewer.classList.add('open'); const cb = $('.v-close', vcard); cb && cb.focus({ preventScroll: true }); }));
  }
  async function close() {
    if (!st || busy) return; busy = true;
    viewer.classList.remove('open'); vcard.style.setProperty('--dy', '0px');
    const op = st.opener; await wait(380);
    viewer.hidden = true; unlock(); slot.replaceChildren(); st = null; busy = false;
    vcard.classList.remove('dragging'); vcard.style.setProperty('--dx', '0px'); vcard.style.setProperty('--dy', '0px');
    op && op.focus && op.focus({ preventScroll: true });
  }
  async function go(dir, fromX = 0) {
    if (!st || busy || st.cards.length < 2) return; busy = true;
    const n = st.cards.length, w = Math.min(innerWidth, 900);
    vcard.classList.remove('dragging');
    vcard.style.setProperty('--dx', (-dir * w * .55) + 'px'); vcard.style.setProperty('--op', '0');
    await wait(200);
    st.i = (st.i + dir + n) % n; mount(st.cards[st.i]);
    vcard.classList.add('dragging'); vcard.style.setProperty('--dx', (dir * w * .45) + 'px'); void vcard.offsetWidth;
    vcard.classList.remove('dragging'); vcard.style.setProperty('--dx', '0px'); vcard.style.setProperty('--op', '1');
    await wait(60); const cb = $('.v-close', vcard); cb && cb.focus({ preventScroll: true });
    busy = false;
  }
  prevB.addEventListener('click', () => go(-1)); nextB.addEventListener('click', () => go(1));
  back.addEventListener('click', close);
  viewer.addEventListener('click', e => { if (e.target === viewer) close(); });

  /* open from cards */
  $$('ul[data-block]').forEach(ul => {
    const cards = $$(':scope > li', ul);
    cards.forEach((li, i) => $('.card-btn', li).addEventListener('click', e => open(cards, i, e.currentTarget)));
  });
  $$('[data-open-card]').forEach(b => b.addEventListener('click', () => {
    const [blk, idx] = b.dataset.openCard.split(':'); const ul = $(`ul[data-block="${blk}"]`);
    if (ul) open($$(':scope > li', ul), +idx, b);
  }));

  /* see more / show fewer */
  $$('.more-btn').forEach(b => b.addEventListener('click', () => {
    const ul = $(`ul[data-block="${b.dataset.expand}"]`); const on = ul.classList.toggle('expanded');
    b.setAttribute('aria-expanded', on); $('.ml', b).textContent = on ? b.dataset.less : b.dataset.more;
    if (!on) ul.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }));

  const bm = $('.bio-more');
  if (bm) bm.addEventListener('click', () => { const t = bm.closest('.bio-text'); const on = t.classList.toggle('open'); bm.setAttribute('aria-expanded', on); bm.textContent = on ? bm.dataset.less : bm.dataset.more; if (!on) $('#biography').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); });

  /* keyboard */
  doc.addEventListener('keydown', e => {
    if (!st) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'Tab') {
      const f = $$('button,a[href],iframe', viewer).filter(x => x.offsetParent !== null && getComputedStyle(x).display !== 'none');
      if (!f.length) return; const a = doc.activeElement, i = f.indexOf(a);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* drag: touch anywhere on card; mouse only on the photo area (keeps text selectable) */
  let g = null, moved = false;
  const point = e => (e.touches ? e.touches[0] : e);
  function begin(e, isTouch) {
    if (!st || busy) return;
    const t = e.target;
    if (!isTouch) { if (e.button !== 0 || !t.closest('.d-media') || t.closest('iframe,.v-close')) return; }
    else if (t.closest('iframe')) return;
    const p = point(e), body = t.closest('.d-body');
    const det = t.closest('.detail');
    g = { x: p.x ?? p.clientX, y: p.y ?? p.clientY, mode: null, atTop: (!body || body.scrollTop <= 0) && (!det || det.scrollTop <= 0), touch: isTouch };
    moved = false;
  }
  function move(e) {
    if (!g) return;
    const p = point(e), dx = p.clientX - g.x, dy = p.clientY - g.y;
    if (!g.mode) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) g.mode = 'h';
      else if (dy > 0 && g.atTop) g.mode = 'v';
      else { g = null; return; }
      vcard.classList.add('dragging');
    }
    moved = true;
    if (e.cancelable) e.preventDefault();
    if (g.mode === 'h') { vcard.style.setProperty('--dx', dx + 'px'); vcard.style.setProperty('--op', String(Math.max(.35, 1 - Math.abs(dx) / (innerWidth * .9)))); }
    else { vcard.style.setProperty('--dy', Math.max(0, dy) + 'px'); vcard.style.setProperty('--op', String(Math.max(.3, 1 - dy / 500))); }
    g.dx = dx; g.dy = dy;
  }
  function end() {
    if (!g) return; const m = g; g = null;
    if (!m.mode) return;
    vcard.classList.remove('dragging');
    const th = Math.min(110, innerWidth * .2);
    if (m.mode === 'h' && Math.abs(m.dx) > th && st.cards.length > 1) { go(m.dx < 0 ? 1 : -1); }
    else if (m.mode === 'v' && m.dy > 110) { close(); }
    else { vcard.style.setProperty('--dx', '0px'); vcard.style.setProperty('--dy', '0px'); vcard.style.setProperty('--op', '1'); }
    setTimeout(() => { moved = false; }, 0);
  }
  vcard.addEventListener('touchstart', e => begin(e, true), { passive: true });
  vcard.addEventListener('touchmove', move, { passive: false });
  vcard.addEventListener('touchend', end); vcard.addEventListener('touchcancel', end);
  vcard.addEventListener('mousedown', e => begin(e, false));
  addEventListener('mousemove', e => { if (g && !g.touch) move(e); });
  addEventListener('mouseup', () => { if (g && !g.touch) end(); });
  vcard.addEventListener('dragstart', e => e.preventDefault());
  vcard.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  /* trackpad: horizontal wheel flips cards */
  let wl = 0;
  vcard.addEventListener('wheel', e => { if (!st || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.6 || Math.abs(e.deltaX) < 40) return; const now = Date.now(); if (now - wl < 600) return; wl = now; e.preventDefault(); go(e.deltaX > 0 ? 1 : -1); }, { passive: false });
})();
