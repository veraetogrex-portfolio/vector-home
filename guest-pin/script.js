// VECTOR Home · Guest PIN — zero dependencies.
// The markup in index.html is Maple House, Flat 3B, on Wed, Dec 23, 2026 at 20:14: Theo left the front door unlocked at 19:52, Noor comes at 21:00.
// Home: Lock door throws the bolt; the door on the plan turns from amber to green, the house is Secured.
// Lock: Create guest PIN types 4 8 2 9 into the door keypad one digit at a time; the PIN is valid until 23:00 for one entry.
// Access: Share PIN sends the code to Noor; her access is active until 23:00.
;(() => {
  'use strict';

  const mount = (root) => {
    const cfg = JSON.parse(root.dataset.cfg);
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const st = { view: 'home', locked: false, typed: 0, sent: false };
    const timers = new Set();
    const later = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };

    // ——— views ———
    const setView = (v) => {
      st.view = v;
      qa('[data-view]').forEach(el => el.classList.toggle('is-on', el.dataset.view === v));
      qa('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };
    qa('[data-nav]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      if (a.dataset.nav in cfg.views) setView(a.dataset.nav);
    }));

    // a state panel of a view: the panels of one view share their layout, so only what changed moves
    const setPanel = (view, name) => qa(`[data-view="${view}"] > [data-st]`).forEach(p => p.classList.toggle('is-pick', p.dataset.st === name));

    // ——— Home: the front door ———
    const setLocked = (on) => {
      st.locked = on;
      root.classList.toggle('is-locked', on);
      setPanel('home', on ? 'locked' : 'open');
    };
    q('[data-lock]').addEventListener('click', () => { if (!st.locked) setLocked(true); });

    // ——— Lock: the guest PIN, typed on the door keypad ———
    const pad = q('[data-pad]');
    const slots = qa('.wl-slot', pad), keys = qa('[data-key]', pad);
    const showDigits = (n) => {
      st.typed = n;
      slots.forEach((s, i) => {
        s.textContent = i < n ? cfg.pin[i] : '';
        s.classList.toggle('is-set', i < n);
        s.classList.toggle('is-new', i === n - 1);
      });
      const lit = new Set(cfg.pin.slice(0, Math.max(0, n - 1)).split(''));
      keys.forEach(k => {
        k.classList.toggle('is-lit', lit.has(k.dataset.key));
        k.classList.toggle('is-hit', n > 0 && k.dataset.key === cfg.pin[n - 1]);
      });
      const ready = n === cfg.pin.length;
      root.classList.toggle('is-pin', ready);
      q('[data-valid]').classList.toggle('is-on', ready);
      q('[data-create]').hidden = n > 0;
      q('[data-pindone]').hidden = !ready;
      const pill = q('[data-padpill]');
      pill.textContent = ready ? 'New PIN' : n ? 'Typing' : 'Idle';
      pill.className = 'wl-pill' + (n ? ' is-ok' : '');
    };
    q('[data-create]').addEventListener('click', () => {
      if (st.typed) return;
      cfg.typeAt.forEach((ms, i) => later(ms, () => showDigits(i + 1)));
    });

    // ——— Access: share the PIN with the guest ———
    const setSent = (on) => {
      st.sent = on;
      root.classList.toggle('is-sent', on);
      setPanel('access', on ? 'sent' : 'ready');
    };
    q('[data-share]').addEventListener('click', () => { if (!st.sent) setSent(true); });

    const reset = () => {
      timers.forEach(clearTimeout); timers.clear();
      root.classList.add('is-cut');
      setView('home'); setLocked(false); showDigits(0); setSent(false);
      void root.offsetWidth;
      root.classList.remove('is-cut');
    };
    reset();
    root.wl = { reset, setView, setLocked, showDigits, setSent, state: st };
  };

  document.querySelectorAll('.wl[data-live]').forEach(mount);
})();
