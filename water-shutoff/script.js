// VECTOR Home · Water shutoff — zero dependencies.
// The markup in index.html is Maple House, Flat 3B, on Mon, Dec 21, 2026 at 19:42: the kitchen sink sensor got wet at 19:38.
// Home: Shut off water turns the main valve handle across the pipe; the flow stops at the valve and every pipe after it goes grey.
// Water: 24 hours and 7 days rebuild the bars bar by bar; the total counts to the new period.
// Sensors: pick a sensor to see the photo of where it lies, its status and its place on the plan.
;(() => {
  'use strict';

  const mount = (root) => {
    const cfg = JSON.parse(root.dataset.cfg);
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const st = { view: 'home', closed: false, period: '24h', sensor: 'hall' };
    const raf = new Set();
    const text = (el, v) => { if (el) el.textContent = v; };

    // ——— views ———
    const setView = (v) => {
      st.view = v;
      qa('[data-view]').forEach(el => el.classList.toggle('is-on', el.dataset.view === v));
      qa('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };
    qa('[data-nav]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const v = a.dataset.nav;
      if (v in cfg.views) setView(v);
    }));

    // a number that counts from what it shows now to v (whole frames of the screen's clock)
    const count = (el, to, ms, digits) => {
      if (!el) return;
      const from = parseFloat(el.textContent.replace(/[^\d.]/g, '')) || 0;
      const t0 = performance.now();
      const fmt = (x) => digits ? x.toFixed(digits) : Math.round(x).toLocaleString('en-US');
      let id;
      const step = (now) => {
        raf.delete(id);
        const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(from + (to - from) * e);
        if (k < 1) { id = requestAnimationFrame(step); raf.add(id); }
      };
      id = requestAnimationFrame(step); raf.add(id);
    };

    // ——— Home: the main valve ———
    const plan = q('[data-view="home"] .wl-plan'), vcard = q('[data-valve]');
    const shut = q('[data-shut]'), done = q('[data-done]');
    const setValve = (closed, instant) => {
      st.closed = closed;
      root.classList.toggle('is-shut', closed);
      plan.classList.toggle('is-shut', closed);
      vcard.classList.toggle('is-closed', closed);
      shut.hidden = closed; done.hidden = !closed;
      text(q('[data-vpill]'), closed ? 'Closed' : 'Open');
      q('[data-vpill]').className = 'wl-pill ' + (closed ? 'is-closed' : 'is-open');
      text(q('[data-flowsub]'), closed ? cfg.flow.closedSub : cfg.flow.openSub);
      const flow = q('[data-flow]');
      if (instant) text(flow, closed ? '0.0' : cfg.flow.open.toFixed(1));
      else count(flow, closed ? 0 : cfg.flow.open, 420, 1);
    };
    shut.addEventListener('click', () => { if (!st.closed) setValve(true); });

    // ——— Water: period ———
    const use = q('.wl-use');
    const setPeriod = (p, instant) => {
      if (p === st.period && !instant) return;
      st.period = p;
      use.dataset.period = p;
      qa('[data-period]', use).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.period === p)));
      const P = cfg.periods[p];
      text(q('[data-cap]', use), P.cap); text(q('[data-cmp]', use), P.cmp);
      text(q('[data-rcap]'), P.rcap);
      if (instant) text(q('[data-total]', use), String(P.total));
      else count(q('[data-total]', use), P.total, 280, 0);
      qa('[data-rooms]').forEach(ul => ul.hidden = ul.dataset.rooms !== p);
    };
    qa('[data-period]', use).forEach(b => b.addEventListener('click', () => setPeriod(b.dataset.period)));

    // ——— Sensors: one panel per sensor, crossfaded; the list is the same in all three ———
    const setSensor = (k) => {
      st.sensor = k;
      qa('[data-sensors]').forEach(el => el.classList.toggle('is-pick', el.dataset.sensors === k));
    };
    qa('[data-sensor]').forEach(b => b.addEventListener('click', () => setSensor(b.dataset.sensor)));

    const reset = () => {
      raf.forEach(cancelAnimationFrame); raf.clear();
      root.classList.add('is-cut');
      setView('home'); setValve(false, true); setPeriod('24h', true); setSensor('hall');
      void root.offsetWidth;
      root.classList.remove('is-cut');
    };
    reset();
    root.wl = { reset, setView, setValve, setPeriod, setSensor, state: st };
  };

  document.querySelectorAll('.wl[data-live]').forEach(mount);
})();
