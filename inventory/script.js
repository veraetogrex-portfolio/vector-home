// VECTOR Home · My Stuff — zero dependencies.
// The markup in index.html is Alex Reed's Maple St apartment on Mon, Dec 21, 2026: 24 items with their receipts and warranty cards.
// My Stuff: type a name or a model — when one item is left, the grid gives way to that item, its documents and where it is.
// 85 mm Lens: Receipt opens the store receipt with the lens line marked; Warranty card shows the date the card is valid until,
// and the item's own warranty row picks the same date up. Build service card puts the photo, model and serial, receipt,
// warranty card and the date onto one PDF sheet, one part at a time.
;(() => {
  'use strict';
  const NAV = { items: 'items', lens: 'items', service: 'service' };   // view → the sidebar section it belongs to
  const MIN = 4;   // the grid filters from four typed characters: «85» alone still shows everything

  const mount = (root) => {
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const items = q('[data-view="items"]'), lens = q('[data-view="lens"]'), sheet = q('[data-sheet]');
    const input = q('[data-in]'), shown = q('[data-q]'), hit = q('[data-hit]'), src = q('[data-src]');
    const cards = qa('.hi-card'), steps = qa('[data-step]', sheet), rows = qa('[data-doc-row]', lens);
    const names = { open: src.textContent, receipt: q('.hi-receipt .hi-p-shop b').textContent, warranty: q('.hi-wdoc .hi-p-shop small').textContent.split(' · ')[0] };
    let landT = 0, buildT = [], laterT = [];
    const later = (fn, ms) => laterT.push(setTimeout(fn, ms));

    const view = (v) => {
      qa('.hi-view').forEach(el => el.classList.toggle('is-on', el.dataset.view === v));
      qa('[data-nav]').forEach(a => a.dataset.nav === NAV[v] ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };

    // ——— My Stuff: search ———
    const land = (card) => {   // the photo flies from its card into the result row (FLIP from the card's box)
      const a = q('img', card).getBoundingClientRect();
      items.dataset.state = 'found';
      const img = q('img', hit), b = img.getBoundingClientRect(), k = img.offsetWidth ? b.width / img.offsetWidth : 1;
      img.style.transition = 'none';
      img.style.transform = `translate(${(a.left - b.left) / k}px, ${(a.top - b.top) / k}px) scale(${a.width / b.width}, ${a.height / b.height})`;
      img.getBoundingClientRect();
      img.style.transition = img.style.transform = '';
    };
    const search = (v) => {
      shown.textContent = v;
      if (input.value !== v) input.value = v;
      const s = v.trim().toLowerCase(), on = s.length >= MIN;
      const left = on ? cards.filter(c => c.textContent.toLowerCase().includes(s)) : cards;
      cards.forEach(c => c.classList.toggle('is-out', !left.includes(c)));
      const one = on && left.length === 1 && left[0].dataset.item === hit.dataset.hit;
      if (one && items.dataset.state !== 'found' && !landT) landT = setTimeout(() => { landT = 0; land(left[0]); }, 180);
      if (!one) { clearTimeout(landT); landT = 0; items.dataset.state = 'start'; }
    };
    input.addEventListener('input', () => search(input.value));
    hit.addEventListener('click', e => { e.preventDefault(); view('lens'); later(() => search(''), 320); });   // the field clears once the item is open

    // ——— 85 mm Lens: documents ———
    const doc = (k) => {
      if (lens.dataset.state === k) return;
      lens.dataset.state = k;
      rows.forEach(r => r.dataset.docRow === k ? r.setAttribute('aria-current', 'true') : r.removeAttribute('aria-current'));
      src.textContent = names[k];
    };
    rows.forEach(r => {
      const k = r.dataset.docRow in names ? r.dataset.docRow : 'open';
      r.addEventListener('click', () => doc(k));
      if (k === 'warranty') r.addEventListener('pointerover', () => doc(k));
    });

    // ——— Service card ———
    const build = () => {
      buildT.forEach(clearTimeout);
      sheet.classList.remove('is-built');
      steps.forEach(s => s.classList.remove('is-on'));
      buildT = steps.map((s, i) => setTimeout(() => s.classList.add('is-on'), 420 + i * 340));
      buildT.push(setTimeout(() => sheet.classList.add('is-built'), 420 + steps.length * 340));
    };
    q('[data-build]').addEventListener('click', () => { view('service'); build(); });
    qa('[data-nav], .hi-crumbs a').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const v = a.dataset.nav || a.getAttribute('href').slice(1);
      if (v in NAV) view(v);
    }));

    // back to the first state at once, no transitions (the reel cuts to frame 0)
    const reset = (query = '') => {
      clearTimeout(landT); landT = 0;
      buildT.forEach(clearTimeout); buildT = [];
      laterT.forEach(clearTimeout); laterT = [];
      root.classList.add('hi-still');
      search(query);
      items.dataset.state = 'start';
      lens.dataset.state = 'open';
      rows.forEach(r => r.removeAttribute('aria-current'));
      src.textContent = names.open;
      sheet.classList.remove('is-built');
      steps.forEach(s => s.classList.remove('is-on'));
      view('items');
      root.getBoundingClientRect();
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('hi-still')));
    };
    root.hi = { reset, search, view, doc, build };
    reset();
  };

  document.querySelectorAll('section.hi').forEach(mount);
})();
