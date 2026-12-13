// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Sun, Dec 13, 15:40.
// Solar Shift: tomorrow's dishwasher cycle is set for 19:00 on grid power. Preview 13:00 moves the same cycle
// under the solar peak of the roof: 1.2 kWh of forecast surplus at 13:00, the wash needs 0.8 kWh, 0.4 kWh stays spare.
// Planner shows the whole day and the surplus the cycle takes, Energy draws the route from the roof panels
// to the dishwasher on a section of the house, Devices shows the cycle on the dishwasher itself.
// Done closes the preview and puts the plan back as it was. Every number below is taken from the lists.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    planner: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17h3"/>',
    energy: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/>',
    devices: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14.5" r="3.6"/><path d="M7 5.5h2"/>',
    dish: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7.5h16"/><circle cx="12" cy="14.5" r="4"/><path d="M10.2 13.2c1-.8 2.6-.8 3.6 0"/><circle cx="7" cy="5.3" r=".6"/><circle cx="9.2" cy="5.3" r=".6"/>',
    washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.5" r="4.6"/><path d="M7 6h3"/><path d="M9.5 14.6c1.4 1 3.6 1 5 0"/>',
    heat: '<rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="9" cy="12.5" r="3.2"/><path d="M15 10.5h3M15 13h3M15 15.5h3"/>',
    oven: '<rect x="3.5" y="3" width="17" height="18" rx="2"/><path d="M3.5 8h17"/><rect x="7" y="11" width="10" height="7" rx="1"/><circle cx="7.5" cy="5.5" r=".6"/><circle cx="10.5" cy="5.5" r=".6"/>',
    fridge: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M5 10h14M8.5 6v2M8.5 13v3"/>',
    hob: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="12" r="3"/><circle cx="15.5" cy="12" r="3"/>',
    panel: '<path d="M4 18 7 6h13l-3 12z"/><path d="M5.6 12h13M10.3 6 9 18M15.2 6 13.9 18"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v3a6 6 0 0 1-12 0zM12 16v6"/>',
    meter: '<rect x="4" y="3" width="16" height="18" rx="2"/><rect x="7" y="6.5" width="10" height="5" rx="1"/><path d="M8 15.5h2M14 15.5h2M8 18h8"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    leaf: '<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19 13 11"/>',
    arrow: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    grid: '<path d="M12 2 6 22M12 2l6 20M8.2 14h7.6M9.6 9h4.8M4 22h16"/>',
  };
  const NAV = [['home', 'Home'], ['planner', 'Planner'], ['energy', 'Energy'], ['devices', 'Devices']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // ——— tomorrow, Mon Dec 14: kWh per hour, the hour starting at the index ———
  const H0 = 6, H1 = 22;                         // the day on every timeline: 06:00 to 22:00
  const RISE = 7 + 38 / 60, SET = 16 + 52 / 60;  // daylight tomorrow: 07:38–16:52, the hill starts and ends there
  const SOLAR = { 7: .1, 8: .4, 9: .9, 10: 1.3, 11: 1.6, 12: 1.8, 13: 2.0, 14: 1.7, 15: 1.1, 16: .4 };
  const LOAD = { 6: .6, 7: .9, 8: .8, 9: .6, 10: .6, 11: .7, 12: .7, 13: .8, 14: .6, 15: .7, 16: .9, 17: 1.1, 18: 1.3, 19: 1.4, 20: 1.2, 21: .9 };
  const HOURS = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
  const sol = h => SOLAR[h] || 0, load = h => LOAD[h] || 0;
  const spare = h => Math.max(0, +(sol(h) - load(h)).toFixed(1));
  const SOLAR_DAY = +HOURS.reduce((a, h) => a + sol(h), 0).toFixed(1);
  const PEAK = HOURS.reduce((a, h) => (sol(h) > sol(a) ? h : a), H0);
  // the cycle: one hour, the same energy on either hour
  const WASH = { name: 'Quick wash', kwh: .8, min: 60, water: 9, was: 19, now: 13 };
  const LEFT = +(spare(WASH.now) - WASH.kwh).toFixed(1);
  const hh = h => `${String(h).padStart(2, '0')}:00`;
  const k1 = v => v.toFixed(1);
  // other appliances on tomorrow's plan: [id, name, icon, start, hours, source, kWh]
  const PLAN = [
    { id: 'heat', name: 'Heat pump', what: 'Morning boost', icon: 'heat', at: 6, len: 1, src: 'Grid', kwh: .9 },
    { id: 'washer', name: 'Washer', what: 'Cotton 40°', icon: 'washer', at: 10, len: 1, src: 'Solar', kwh: .6 },
  ];
  const APPLIANCES = [
    { id: 'dish', name: 'Dishwasher', room: 'Kitchen', icon: 'dish', state: 'Tomorrow · 19:00' },
    { id: 'washer', name: 'Washer', room: 'Bathroom', icon: 'washer', state: 'Tomorrow · 10:00' },
    { id: 'heat', name: 'Heat pump', room: 'Utility', icon: 'heat', state: 'Eco · 19.5°' },
    { id: 'oven', name: 'Oven', room: 'Kitchen', icon: 'oven', state: 'Off' },
    { id: 'hob', name: 'Induction hob', room: 'Kitchen', icon: 'hob', state: 'Off' },
    { id: 'fridge', name: 'Fridge', room: 'Kitchen', icon: 'fridge', state: '4° · 0.1 kW' },
  ];
  const TODAY = { solar: 6.4, grid: 5.1, export: 1.9, use: 9.6 };   // Sun Dec 13 so far, kWh: use = solar − export + grid

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = v => v * v * (3 - 2 * v);
  const eo = v => 1 - Math.pow(1 - v, 3);   // fades in: ease-out
  const F = f => f * 1000 / 60;   // timings are counted in frames of 60 fps after the click or the section opening
  const SHIFT = [0, 32];          // the tile leaves 19:00 on the click and lands under the peak 32 frames later
  const PULSE = [30, 84];         // Energy: the pulse leaves the roof 30 frames after the section opens, reaches the dishwasher at 84
  const TAKE = [56, 96];          // Planner: the wash takes its 0.8 kWh out of the 1.2 spare at 13:00, 56–96 frames after the section opens

  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  let A = 'assets/';
  const pic = (who, cls = 'vh-ava') => img(cls, A + PEOPLE[who].pic, PEOPLE[who].name);
  const tag = src => `<em class="vh-src" data-src="${src.toLowerCase()}">${svg(src === 'Solar' ? P.sun : P.grid, { s: 12, w: 2.2 })}${src}</em>`;

  // ——— the day chart: solar as a warm hill, the home load as grey steps, spare solar where the hill rises above it ———
  // w: width of the hour area in px, h: chart height; x of an hour's start
  const chart = (key, w, h, o = {}) => {
    const x = t => ((t - H0) / (H1 - H0)) * w, top = 14, max = 2.2, y = v => h - (v / max) * (h - top);
    const pts = [[H0, 0], [RISE, 0], ...HOURS.filter(t => t + .5 > RISE && t + .5 < SET).map(t => [t + .5, sol(t)]), [SET, 0], [H1, 0]];
    // a smooth hill through the hour centres (Catmull-Rom → Bézier)
    const c = pts.map(([t, v]) => [x(t), y(v)]);
    let d = `M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;
    for (let i = 0; i < c.length - 1; i++) {
      const p0 = c[i - 1] || c[i], p1 = c[i], p2 = c[i + 1], p3 = c[i + 2] || p2;
      const cy1 = Math.min(h, p1[1] + (p2[1] - p0[1]) / 6), cy2 = Math.min(h, p2[1] - (p3[1] - p1[1]) / 6);   // never below zero before sunrise or after sunset
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${cy1.toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${cy2.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    const steps = HOURS.map(t => `${t === H0 ? 'M' : 'L'}${x(t).toFixed(1)} ${y(load(t)).toFixed(1)}H${x(t + 1).toFixed(1)}`).join('');
    const grid = [0, .5, 1, 1.5, 2].map(v => `<path class="vh-cgrid" d="M0 ${y(v).toFixed(1)}H${w}"/>${o.yLabels ? `<text class="vh-cy" x="-8" y="${(y(v) + 3.5).toFixed(1)}">${v ? k1(v) : '0'}</text>` : ''}`).join('');
    const px = x(PEAK + .5), py = y(sol(PEAK));
    return `<svg class="vh-chart" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" aria-hidden="true">
      <defs><linearGradient id="vh-sun-${key}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFC56E" stop-opacity=".78"/><stop offset=".6" stop-color="#FFB14F" stop-opacity=".26"/><stop offset="1" stop-color="#FFB14F" stop-opacity=".04"/></linearGradient>
      <clipPath id="vh-cl-${key}"><path d="${d}V${h}H0Z"/></clipPath></defs>
      ${grid}
      <path class="vh-hill" d="${d}V${h}H0Z" fill="url(#vh-sun-${key})"/>
      <path class="vh-hill-line" d="${d}"/>
      <path class="vh-load" d="${steps}"/>
      <path class="vh-load-fill" d="${steps}V${h}H0Z" clip-path="url(#vh-cl-${key})"/>
      <g class="vh-peak" transform="translate(${px.toFixed(1)} ${py.toFixed(1)})"><circle class="vh-peak-halo" r="11"/><circle class="vh-peak-dot" r="5"/></g>
      ${o.peakTag ? `<g class="vh-peaktag" transform="translate(${(px + 14).toFixed(1)} ${(py - 6).toFixed(1)})"><rect x="0" y="-13" width="118" height="26" rx="13"/><text x="12" y="4.5">Peak ${hh(PEAK)} · <tspan>${k1(sol(PEAK))} kWh</tspan></text></g>` : ''}
    </svg>`;
  };
  const axis = () => `<div class="vh-axis">${HOURS.filter(t => t % 2 === 0).concat(H1).map(t => `<span style="left:${(((t - H0) / (H1 - H0)) * 100).toFixed(3)}%">${hh(t)}</span>`).join('')}</div>`;
  const pct = t => (((t - H0) / (H1 - H0)) * 100).toFixed(3) + '%';
  const slot = (cls, t, len, inner, attrs = '') => `<div class="${cls}" style="left:${pct(t)};width:${((len / (H1 - H0)) * 100).toFixed(3)}%"${attrs}>${inner}</div>`;

  // ——— shell ———
  const side = () => `<aside class="vh-side">
    <div class="vh-brand"><span class="vh-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Home</i></span></div>
    <nav class="vh-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vh-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'planner' ? '<em>Tomorrow</em>' : id === 'devices' ? `<em>${APPLIANCES.length}</em>` : ''}</button>`).join('')}</nav>
    <div class="vh-side-sec">
      <p class="vh-side-h">Quick actions</p>
      <button class="vh-quick">${svg(P.sun, { s: 16 })}<span>Solar first</span></button>
      <button class="vh-quick">${svg(P.door, { s: 16 })}<span>Leaving home</span></button>
    </div>
    <div class="vh-side-sun">
      <span class="vh-side-h">Roof now</span>
      <b>0.6 kW</b><i>12 panels · 4.2 kWp</i>
      <span class="vh-side-bar"><i style="width:14%"></i></span>
    </div>
    <div class="vh-side-foot">
      <div class="vh-members">${pic('nora')}${pic('theo')}<span>2 members</span></div>
      <button class="vh-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vh-top">
    <button class="vh-house"><span class="vh-house-i">${svg(P.home, { s: 18 })}</span><span><b>Maple House</b><i>Flat 3B · top floor · 86 m²</i></span>${svg(P.chev, { s: 15 })}</button>
    <span class="vh-day" role="group" aria-label="Day"><button>${svg(P.left, { s: 14 })}</button><b>Tomorrow · Mon, Dec 14</b><button>${svg(P.right, { s: 14 })}</button></span>
    <label class="vh-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search devices and rooms" aria-label="Search devices and rooms"></label>
    <span class="vh-chip">${svg(P.sun, { s: 16 })}4° · Sunny</span>
    <span class="vh-time">Sun, Dec 13 · 15:40</span>
    <button class="vh-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vh-me">${pic('nora')}<span><b>Nora Lind</b><i>Owner</i></span></span>
  </header>`;

  const crumbs = (...path) => `<nav class="vh-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const badge = () => `<span class="vh-preview" data-pv>Preview</span>`;
  const meta = rows => `<dl class="vh-gmeta">${rows.map(([i, t, v]) => `<div><dt>${svg(P[i], { s: 14 })}${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

  // ——— Home ———
  const TW = 640, TL = 92;   // the Home timeline: 16 hours on 640 px after a 92 px label column → 40 px an hour
  const lane = (label, icon, inner) => `<div class="vh-lane"><span class="vh-lane-l">${svg(P[icon], { s: 15 })}${label}</span><div class="vh-lane-t">${inner}</div></div>`;
  const home = () => `<section class="vh-view" data-v="home" aria-label="Home">
    <div class="vh-card vh-tlcard">
      <div class="vh-ch"><div><h2>Tomorrow · Mon, Dec 14</h2><p>Solar forecast and planned appliances · ${k1(SOLAR_DAY)} kWh from the roof</p></div>
        <span class="vh-legend"><i class="lg-sun"></i>Solar <i class="lg-load"></i>Home load <i class="lg-spare"></i>Spare solar</span>
        <button class="vh-ghost vh-openplan" data-go="planner">${svg(P.planner, { s: 14 })}Open planner</button></div>
      <div class="vh-tl">
        <div class="vh-tl-chart"><span class="vh-tl-y">kWh</span>${chart('home', TW, 226, { peakTag: true, yLabels: true })}</div>
        <div class="vh-tl-axis">${axis()}</div>
        ${lane('Heat pump', 'heat', slot('vh-slot is-grid', PLAN[0].at, PLAN[0].len, `<b>${PLAN[0].what}</b>`))}
        ${lane('Washer', 'washer', slot('vh-slot is-sun', PLAN[1].at, PLAN[1].len, `<b>Cotton 40°</b>`))}
        ${lane('Dishwasher', 'dish', `${slot('vh-was', WASH.was, 1, `<span>Was ${hh(WASH.was)}</span>`, ' data-was')}
          <div class="vh-dish" data-dish style="left:${pct(WASH.was + .5)}"><span class="vh-dish-i">${svg(P.dish, { s: 16 })}</span><span class="vh-dish-t"><b>Dishwasher · <span data-dtime>${hh(WASH.was)}</span></b><i>${WASH.name} · ${k1(WASH.kwh)} kWh</i></span><span class="vh-dish-src">${tag('Grid')}${tag('Solar')}</span><u class="vh-dish-hour"></u></div>
          <button class="vh-btn vh-pvbtn" data-preview>${svg(P.sun, { s: 14, w: 2 })}Preview ${hh(WASH.now)}</button>`)}
      </div>
      <div class="vh-tl-foot"><span>${svg(P.sun, { s: 14 })}At ${hh(PEAK)} the roof makes <b>${k1(sol(PEAK))} kWh</b>, the home uses ${k1(load(PEAK))} — <b>${k1(spare(PEAK))} kWh spare</b></span><span data-tlnote>Dishwasher on grid at ${hh(WASH.was)}</span></div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-housecard">${img('vh-photo', A + 'house.jpg', 'Maple House with solar panels on the roof')}<span class="vh-live"><i></i>Producing 0.6 kW</span>
        <div class="vh-cam-cap"><b>Maple House roof</b><i>12 panels · 4.2 kWp · south-west</i></div></div>
      <div class="vh-card vh-forecast">
        <div class="vh-ch"><span class="vh-tile-i is-sun">${svg(P.sun, { s: 17 })}</span><div><h2>Solar forecast</h2><p>Tomorrow · sunny, 1° to 6°</p></div><span class="vh-pill is-sun">Forecast</span></div>
        <div class="vh-fc"><div class="vh-big">${k1(SOLAR_DAY)}<sup>kWh</sup><i>expected from the roof</i></div>
          <dl><div><dt>${svg(P.clock, { s: 14 })}Peak hour</dt><dd>${hh(PEAK)}</dd></div><div><dt>${svg(P.sun, { s: 14 })}Daylight</dt><dd>07:38–16:52</dd></div><div><dt>${svg(P.cloud, { s: 14 })}Cloud</dt><dd>8%</dd></div></dl></div>
        <div class="vh-fc-days">${[['Mon', 11.3, 'sun'], ['Tue', 6.8, 'cloud'], ['Wed', 9.4, 'sun'], ['Thu', 3.1, 'cloud']].map(([d, v, i], n) => `<span${n === 0 ? ' class="is-on"' : ''}>${svg(P[i], { s: 14 })}<b>${d}</b><i>${k1(v)}</i></span>`).join('')}</div>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p>${APPLIANCES.length} appliances · all online</p></div><button class="vh-ghost" data-go="devices">${svg(P.devices, { s: 14 })}All</button></div>
        <ul class="vh-devlist">${APPLIANCES.slice(0, 4).map(d => `<li${d.id === 'dish' ? ' class="is-sched"' : ''}><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${d.room}</i><em${d.id === 'dish' ? ' data-dstate' : ''}>${d.state}</em></li>`).join('')}</ul>
      </div>
    </div>
    <div class="vh-row3">
      <div class="vh-card vh-usage"><div class="vh-ch"><div><h2>Usage today</h2><p>Since 00:00 · ${k1(TODAY.use)} kWh</p></div></div>
        <div class="vh-usage-n"><span><b>${k1(TODAY.solar)}</b><i>kWh solar</i></span><span><b>${k1(TODAY.grid)}</b><i>kWh grid</i></span><span><b>${k1(TODAY.export)}</b><i>kWh export</i></span></div>
        <div class="vh-bars-day">${[3, 2, 2, 2, 3, 5, 6, 5, 4, 3, 3, 4, 4, 5, 6, 7].map((v, i) => `<span style="--v:${v / 7}"${i > 8 && i < 15 ? ' class="is-sun"' : ''}></span>`).join('')}</div>
        <div class="vh-axis-s"><span>00</span><span>08</span><span>12</span><span>Now</span></div></div>
      <div class="vh-card vh-kitchencard">${img('vh-photo', A + 'kitchen.jpg', 'The kitchen of flat 3B with the dishwasher under the worktop')}
        <div class="vh-cam-cap"><b>Kitchen</b><i>Dishwasher under the worktop · Quick wash ready</i></div><span class="vh-cam-plan">${svg(P.dish, { s: 14 })}Loaded · 12 place settings</span></div>
      <div class="vh-card vh-whohome"><div class="vh-ch"><div><h2>Who's home</h2><p>2 of 2 at home</p></div></div>
        <ul><li>${pic('nora')}<span><b>Nora</b><i>Since 12:10</i></span><em>Home</em></li><li>${pic('theo')}<span><b>Theo</b><i>Since 14:35</i></span><em>Home</em></li></ul></div>
    </div>
  </section>`;

  // ——— Planner: the whole day, the surplus per hour, the selected cycle ———
  const PW = 640;   // hour area of the planner grid, 40 px an hour
  const planner = () => `<section class="vh-view" data-v="planner" aria-label="Planner">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['planner', 'Planner'], ['planner', 'Tomorrow'])}<div><h1>Tomorrow · Mon, Dec 14</h1><p>Solar-first plan · ${PLAN.length + 1} appliances · forecast ${k1(SOLAR_DAY)} kWh</p></div>${badge()}</div>
    <div class="vh-card vh-days">${[['Today', 'Sun 13', 6.4, 'sun'], ['Tomorrow', 'Mon 14', SOLAR_DAY, 'sun'], ['Tue', 'Dec 15', 6.8, 'cloud'], ['Wed', 'Dec 16', 9.4, 'sun'], ['Thu', 'Dec 17', 3.1, 'cloud']].map(([d, s, v, i], n) => `<span${n === 1 ? ' class="is-sel"' : ''}>${svg(P[i], { s: 16 })}<b>${d}</b><i>${s} · ${k1(v)} kWh</i></span>`).join('')}</div>
    <div class="vh-card vh-pgrid">
      <div class="vh-ch"><div><h2>Hour by hour</h2><p>Spare solar after the home's own load · appliances on top</p></div><span class="vh-legend"><i class="lg-spare"></i>Spare solar <i class="lg-take"></i>On appliances</span></div>
      <div class="vh-pg">
        <div class="vh-pg-hl" data-hlhour style="left:${TL + (WASH.now - H0) * PW / (H1 - H0)}px;width:${PW / (H1 - H0)}px"><span>${hh(WASH.now)}–${hh(WASH.now + 1)}</span></div>
        <div class="vh-pg-row is-bars"><span class="vh-lane-l">${svg(P.sun, { s: 15 })}Spare kWh</span><div class="vh-lane-t">${HOURS.map(t => { const s = spare(t), take = t === WASH.now ? WASH.kwh : PLAN.find(p => p.at === t && p.src === 'Solar')?.kwh || 0;
            const hp = (s / 1.4 * 82).toFixed(1);
            return `<span class="vh-sb${t === WASH.now ? ' is-hl' : ''}" style="left:${pct(t)}">${s ? `<i class="vh-sb-f" style="height:${hp}%"><u style="height:${(Math.min(take, s) / s * 100).toFixed(1)}%"></u></i><em style="bottom:calc(${hp}% + 5px)">${k1(s)}</em>` : ''}</span>`; }).join('')}</div></div>
        <div class="vh-pg-axis">${axis()}</div>
        <div class="vh-pg-row"><span class="vh-lane-l">${svg(P.heat, { s: 15 })}Heat pump</span><div class="vh-lane-t">${slot('vh-slot is-grid', PLAN[0].at, PLAN[0].len, `<b>Boost · grid</b>`)}</div></div>
        <div class="vh-pg-row"><span class="vh-lane-l">${svg(P.washer, { s: 15 })}Washer</span><div class="vh-lane-t">${slot('vh-slot is-sun', PLAN[1].at, PLAN[1].len, `<b>${k1(PLAN[1].kwh)} kWh solar</b>`)}</div></div>
        <div class="vh-pg-row is-dish"><span class="vh-lane-l">${svg(P.dish, { s: 15 })}Dishwasher</span><div class="vh-lane-t">${slot('vh-slot vh-orig', WASH.was, 1, `<b>Original · ${hh(WASH.was)}</b>`)}${slot('vh-slot is-sun is-new', WASH.now, 1, `<b>${WASH.name} · ${k1(WASH.kwh)} kWh solar</b>`)}</div></div>
        <div class="vh-pg-row"><span class="vh-lane-l">${svg(P.oven, { s: 15 })}Oven</span><div class="vh-lane-t">${slot('vh-slot is-grid', 18, 1, `<b>Dinner · grid</b>`)}</div></div>
      </div>
      <div class="vh-pg-sum">${[['sun', `${k1(SOLAR_DAY)} kWh`, 'solar forecast'], ['plug', `${k1(HOURS.reduce((a, t) => a + load(t), 0))} kWh`, 'home load 06–22'], ['leaf', `${k1(WASH.kwh + PLAN[1].kwh)} kWh`, 'appliances on solar']].map(([i, b, t]) => `<span>${svg(P[i], { s: 15 })}<b>${b}</b><i>${t}</i></span>`).join('')}</div>
    </div>
    <div class="vh-col vh-pcol">
      <div class="vh-card vh-cycle">
        <div class="vh-ch"><span class="vh-tile-i is-sun">${svg(P.dish, { s: 17 })}</span><div><h2>Dishwasher</h2><p>${WASH.name} · ${WASH.min} min · ${WASH.water} L</p></div>${badge()}</div>
        <div class="vh-cy-time"><b>${hh(WASH.now)}–${hh(WASH.now + 1)}</b>${tag('Solar')}<s>${hh(WASH.was)}–${hh(WASH.was + 1)} · Grid</s></div>
        <div class="vh-cy-bar" aria-label="Spare solar at 13:00"><span class="vh-cy-take" style="width:${(WASH.kwh / spare(WASH.now) * 100).toFixed(2)}%"><i>${k1(WASH.kwh)} kWh needed</i></span><span class="vh-cy-left"><i>${k1(LEFT)} left</i></span></div>
        <div class="vh-cy-n"><span><b>${k1(spare(WASH.now))} kWh</b><i>available</i></span><span><b>${k1(WASH.kwh)} kWh</b><i>needed</i></span><span><b>0.0 kWh</b><i>from grid</i></span></div>
        ${meta([['sun', 'Solar at 13:00', `${k1(sol(WASH.now))} kWh forecast`], ['plug', 'Home load at 13:00', `${k1(load(WASH.now))} kWh`], ['clock', 'Done by', '14:00 · before school pick-up']])}
        <div class="vh-fits"><p>Other hours that fit the wash</p>${[12, 14, 11].map(t => `<span><b>${hh(t)}</b><i class="vh-fits-bar"><u style="width:${(spare(t) / spare(PEAK) * 100).toFixed(1)}%"></u></i><em>${k1(spare(t))} kWh</em></span>`).join('')}</div>
        <div class="vh-cy-photo">${img('vh-photo', A + 'house.jpg', 'The roof panels of Maple House')}<span>${svg(P.panel, { s: 13 })}Roof · ${k1(sol(WASH.now))} kWh at ${hh(WASH.now)}</span></div>
        <button class="vh-btn vh-cmpbtn" data-go="energy">${svg(P.route, { s: 15, w: 2 })}Compare sources</button>
      </div>
    </div>
  </section>`;

  // ——— Energy: a section of the house; the route from the roof to the dishwasher ———
  // 560 × 470 units: roof with panels, three floors, flat 3B on top with the kitchen, the meter by the entrance
  const ROOF_PATH = 'M262 52V104H451V136';
  const GRID_PATH = 'M126 405H150V118H440V136';
  const section = () => `<svg class="vh-house-svg" viewBox="0 0 560 470" role="img" aria-label="Section of Maple House: solar panels on the roof, flat 3B with the kitchen on the top floor, the meter by the entrance">
    <defs><filter id="vh-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
      <radialGradient id="vh-pulse"><stop offset="0" stop-color="#FFF4E0"/><stop offset=".35" stop-color="#FFC56E" stop-opacity=".9"/><stop offset="1" stop-color="#FFB14F" stop-opacity="0"/></radialGradient></defs>
    <path class="vh-sky-sun" d="M520 18m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0"/>
    <g class="vh-sun-rays">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a} 520 18)" d="M520 -6V-14"/>`).join('')}</g>
    <path class="vh-hs-ground" d="M0 444H560"/>
    <g class="vh-hs-body">
      <path d="M60 444V54H500V444"/>
      <path class="vh-hs-floor" d="M60 168H500M60 290H500"/>
      <path class="vh-hs-wall" d="M180 54V444M380 168V290M392 58V164"/>
    </g>
    <g class="vh-hs-win">${[[90, 70], [90, 190], [90, 312], [212, 196], [300, 196], [262, 312], [340, 312], [420, 312]].map(([x, y]) => `<rect x="${x}" y="${y}" width="${x === 90 ? 46 : 54}" height="${y === 312 ? 60 : 62}" rx="3"/>`).join('')}</g>
    <g class="vh-hs-labels"><text x="192" y="158">Flat 3B · top floor</text><text x="192" y="280">Flat 2A</text><text x="392" y="280">Flat 2B</text><text x="236" y="434">Studio 1A</text><text x="70" y="280">Stairs</text></g>
    <g class="vh-roof">${[0, 1, 2, 3, 4, 5].map(i => `<path class="vh-panel" d="M${196 + i * 46} 50l10-28h38l-10 28z"/><path class="vh-panel-l" d="M${201 + i * 46} 36h38M${215 + i * 46} 50l10-28"/>`).join('')}<path class="vh-roof-rail" d="M190 54H480"/></g>
    <g class="vh-kitchen" data-node="kitchen"><rect class="vh-kitchen-room" x="392" y="58" width="104" height="106" rx="4"/><text class="vh-kitchen-t" x="404" y="78">Kitchen</text>
      <rect class="vh-counter" x="400" y="126" width="88" height="10" rx="2"/><rect class="vh-dw" x="436" y="136" width="30" height="28" rx="3"/><circle class="vh-dw-dot" cx="451" cy="150" r="5"/></g>
    <g class="vh-inv"><rect x="248" y="96" width="28" height="16" rx="3"/></g>
    <path class="vh-route-grid" d="${GRID_PATH}"/>
    <path class="vh-route-sun-glow" d="${ROOF_PATH}" filter="url(#vh-glow)"/>
    <path class="vh-route-sun" d="${ROOF_PATH}"/>
    <path class="vh-route-trail" data-trail d="${ROOF_PATH}" pathLength="100"/>
    <circle class="vh-pulse" data-pulse r="13" fill="url(#vh-pulse)" cx="262" cy="70"/>
    <g class="vh-meter" transform="translate(98 388)"><rect x="-6" y="0" width="34" height="34" rx="6"/><g transform="translate(2 5) scale(.75)">${svg(P.meter, { s: 24, w: 2 }).replace(/<\/?svg[^>]*>/g, '')}</g></g>
    <g class="vh-door-g"><rect x="190" y="390" width="34" height="54" rx="2"/></g>
    <g class="vh-plq is-sun" transform="translate(278 80)"><rect x="0" y="-13" width="106" height="26" rx="13"/><text x="11" y="4.5">${k1(WASH.kwh)} kWh solar</text></g>
    <g class="vh-plq is-dw" data-plq transform="translate(338 214)"><rect x="0" y="-15" width="160" height="30" rx="15"/><text x="13" y="5"><tspan>0.0 kWh</tspan> from grid</text></g>
    <g class="vh-plq is-grid" transform="translate(160 236)"><rect x="0" y="-13" width="112" height="26" rx="13"/><text x="11" y="4.5">19:00 · grid path</text></g>
    <g class="vh-nodes">
      <g class="vh-node" transform="translate(262 22)"><text x="0" y="-8" text-anchor="middle">Roof · 12 panels</text></g>
      <g class="vh-node" transform="translate(114 460)"><text x="0" y="0" text-anchor="middle">Meter · entrance</text></g>
      <g class="vh-node is-dw" transform="translate(451 186)"><text x="0" y="0" text-anchor="middle">Dishwasher</text></g>
    </g>
  </svg>`;
  const energy = () => `<section class="vh-view" data-v="energy" aria-label="Energy">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['energy', 'Energy'], ['energy', 'Sources'])}<div><h1>Where the wash gets its power</h1><p>Dishwasher · ${WASH.name} · ${k1(WASH.kwh)} kWh · tomorrow</p></div>${badge()}</div>
    <div class="vh-card vh-seccard">
      <div class="vh-ch"><div><h2>Maple House · section</h2><p>Roof panels → inverter → kitchen · the grid comes in at the entrance</p></div><span class="vh-legend"><i class="lg-sun"></i>Solar route <i class="lg-load"></i>Grid route</span></div>
      <div class="vh-sec">${section()}</div>
    </div>
    <div class="vh-col vh-ecol">
      <div class="vh-card vh-ends">
        <div class="vh-ch"><div><h2>Two ends of the route</h2><p>The same house, the same hour</p></div></div>
        <div class="vh-ends-row"><figure>${img('vh-photo', A + 'house.jpg', 'Solar panels on the roof of Maple House')}<figcaption>${svg(P.panel, { s: 13 })}Roof · ${hh(WASH.now)}</figcaption></figure>
          <span class="vh-ends-arr">${svg(P.arrow, { s: 16, w: 2 })}</span>
          <figure class="is-dw" data-node="kitchen-photo">${img('vh-photo', A + 'kitchen.jpg', 'The dishwasher in the kitchen of flat 3B')}<figcaption>${svg(P.dish, { s: 13 })}Kitchen</figcaption></figure></div>
      </div>
      <div class="vh-card vh-cmp">
        <div class="vh-ch"><div><h2>Same cycle, two hours</h2><p>${WASH.name} · ${WASH.min} min · ${k1(WASH.kwh)} kWh</p></div></div>
        <ul>
          <li class="is-was"><b>${hh(WASH.was)}</b>${tag('Grid')}<span class="vh-cmp-bar"><i style="width:100%"></i></span><em>${k1(WASH.kwh)} kWh</em></li>
          <li class="is-now"><b>${hh(WASH.now)}</b>${tag('Solar')}<span class="vh-cmp-bar"><i style="width:100%"></i></span><em>${k1(WASH.kwh)} kWh</em></li>
        </ul>
        ${meta([['panel', 'Roof at 13:00', `${k1(sol(WASH.now))} kWh forecast`], ['plug', 'Home load at 13:00', `${k1(load(WASH.now))} kWh`], ['sun', 'Spare solar at 13:00', `${k1(spare(WASH.now))} kWh · ${k1(LEFT)} left`], ['grid', 'From grid for the wash', '0.0 kWh'], ['eye', 'Mode', 'Preview · nothing saved']])}
        <button class="vh-btn vh-openbtn" data-go="devices" data-dev="dish">${svg(P.dish, { s: 15, w: 2 })}Open dishwasher</button>
      </div>
    </div>
  </section>`;

  // ——— Devices ———
  const devices = () => `<section class="vh-view" data-v="devices" aria-label="Devices">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['devices', 'Devices'], ['devices', 'Dishwasher'])}<div><h1>Dishwasher</h1><p>Kitchen · flat 3B · online · loaded, door ajar</p></div>${badge()}</div>
    <div class="vh-card vh-dlist">
      <div class="vh-ch"><div><h2>Appliances</h2><p>${APPLIANCES.length} in Maple House</p></div></div>
      <ul>${APPLIANCES.map(d => `<li${d.id === 'dish' ? ' class="is-sel"' : ''}><span class="vh-tile-i">${svg(P[d.icon], { s: 16 })}</span><span><b>${d.name}</b><i>${d.room}</i></span><em${d.id === 'dish' ? ' data-dstate' : ''}>${d.state}</em></li>`).join('')}</ul>
    </div>
    <div class="vh-card vh-dwshot">${img('vh-photo', A + 'dishwasher.jpg', 'The dishwasher, door half open, clean plates in the racks')}<span class="vh-live is-cam">${svg(P.dish, { s: 13 })}Kitchen · under the worktop</span>
      <div class="vh-cam-cap"><b>Dishwasher</b><i>12 place settings · eco rinse aid · salt OK</i></div></div>
    <div class="vh-col vh-dcol">
      <div class="vh-card vh-next">
        <div class="vh-ch"><div><h2>Next cycle</h2><p>Tomorrow · Mon, Dec 14</p></div>${badge()}</div>
        <div class="vh-next-main"><span class="vh-tile-i is-sun">${svg(P.sun, { s: 18 })}</span><b>${WASH.name} · ${hh(WASH.now)} · Solar</b></div>
        <p class="vh-next-was">${svg(P.clock, { s: 13 })}Was ${hh(WASH.was)} · Grid</p>
        <div class="vh-cy-n"><span><b>${WASH.min} min</b><i>cycle</i></span><span><b>${k1(WASH.kwh)} kWh</b><i>solar</i></span><span><b>0.0 kWh</b><i>from grid</i></span></div>
        <div class="vh-mini"><p>On tomorrow's day</p><div class="vh-mini-t">${slot('vh-mini-was', WASH.was, 1, '')}${slot('vh-mini-now', WASH.now, 1, '')}<i class="vh-mini-sun"></i></div><div class="vh-mini-ax">${[6, 10, 13, 16, 19, 22].map(t => `<span style="left:${pct(t)}"${t === WASH.now ? ' class="is-on"' : ''}>${hh(t)}</span>`).join('')}</div></div>
        ${meta([['drop', 'Water', `${WASH.water} L`], ['clock', 'Ready', '14:00'], ['leaf', 'Program', 'Quick wash · 50°']])}
        <button class="vh-btn vh-donebtn" data-done>${svg(P.check, { s: 15, w: 2.4 })}Done</button>
      </div>
      <div class="vh-card vh-programs"><div class="vh-ch"><div><h2>Programs</h2><p>Last used: Quick wash</p></div></div>
        <div class="vh-prog">${[['Quick wash', '60 min', true], ['Eco 50°', '3 h 40', false], ['Intensive', '2 h 10', false]].map(([n, t, on]) => `<span${on ? ' class="is-on"' : ''}><b>${n}</b><i>${t}</i></span>`).join('')}</div></div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'home-bg.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${planner()}${energy()}${devices()}</div></main></div>`;
    // shift: the clock time of the click on Preview 13:00 (null: plan as saved); pulse: the clock time Energy opened
    const st = { view: 'home', shift: null, pulse: null, opened: 0 };   // opened: the clock time the section on show opened
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { if (e.textContent !== v) e.textContent = v; });
    let timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
    const dish = root.querySelector('[data-dish]'), was = root.querySelector('[data-was]');
    const trail = root.querySelector('[data-trail]'), pulse = root.querySelector('[data-pulse]'), route = root.querySelector('.vh-route-sun');
    const RLEN = route.getTotalLength();
    const take = [root.querySelector('.vh-sb.is-hl u'), root.querySelector('.vh-cy-take')].map(e => [e, parseFloat(e.style.height || e.style.width), e.style.height ? 'height' : 'width', e.style.height || e.style.width]);
    const plqSun = root.querySelector('.vh-plq.is-sun'), plqDw = root.querySelector('[data-plq]');
    const HOUR = TW / (H1 - H0);

    const frame = (now) => {
      const on = st.shift !== null, f = on ? (now - st.shift) / F(1) : -1;
      // Home: the tile slides from 19:00 to 13:00 along the lane; the old hour keeps a quiet outline
      const k = on ? (st.view === 'home' ? ease(clamp((f - SHIFT[0]) / (SHIFT[1] - SHIFT[0]))) : 1) : 0;   // on-screen movement: ease-in-out
      const dx = -(WASH.was - WASH.now) * HOUR * k;
      const tf = `translateX(${dx.toFixed(2)}px)`;
      if (dish.style.transform !== tf) dish.style.transform = tf;
      const landed = on && k >= .75;   // the tag turns Solar while the tile settles, so it reads Solar on landing
      root.dataset.shift = landed ? 'done' : on ? 'moving' : 'off';
      was.style.opacity = on ? eo(clamp((f - 4) / 10)).toFixed(3) : '0';
      put('[data-dtime]', hh(landed || (on && k > .5) ? WASH.now : WASH.was));
      put('[data-tlnote]', landed ? `Dishwasher on solar at ${hh(WASH.now)} · ${k1(LEFT)} kWh spare left` : `Dishwasher on grid at ${hh(WASH.was)}`);
      put('[data-dstate]', on ? `Tomorrow · ${hh(WASH.now)}` : `Tomorrow · ${hh(WASH.was)}`);
      // Energy: one pulse along the amber route, from the panels to the dishwasher; the plaques settle as it arrives
      const g = st.pulse === null ? -1 : (now - st.pulse) / F(1);
      const p = clamp((g - PULSE[0]) / (PULSE[1] - PULSE[0])), pe = ease(p);
      if (st.view === 'energy' && g >= 0) {
        const pt = route.getPointAtLength(RLEN * pe);
        pulse.setAttribute('cx', pt.x.toFixed(2)); pulse.setAttribute('cy', pt.y.toFixed(2));
        pulse.style.opacity = (g < PULSE[0] ? 0 : p < 1 ? 1 : clamp(1 - (g - PULSE[1]) / 14)).toFixed(3);
        trail.style.strokeDashoffset = (100 * (1 - pe)).toFixed(2);
        root.dataset.arrived = p >= 1 ? 'yes' : 'no';
        plqSun.style.opacity = eo(clamp((p - .25) / .15)).toFixed(3);              // as the pulse leaves the inverter
        plqDw.style.opacity = eo(clamp((g - PULSE[1]) / 10)).toFixed(3);           // as it reaches the dishwasher
      } else { pulse.style.opacity = '0'; trail.style.strokeDashoffset = '100'; root.dataset.arrived = 'no'; }
      // Planner: the spare bar at 13:00 and the cycle bar fill with the 0.8 kWh the wash takes
      const q = st.view === 'planner' ? ease(clamp(((now - st.opened) / F(1) - TAKE[0]) / (TAKE[1] - TAKE[0]))) : 1;
      take.forEach(([e, base, prop, full]) => { const v = q >= 1 ? full : (base * q).toFixed(2) + '%'; if (e.style[prop] !== v) e.style[prop] = v; });
    };
    let raf = 0;
    const tick = () => { frame(performance.now()); raf = requestAnimationFrame(tick); };

    // a new section: the old one fades in 0.07 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      st.opened = performance.now();
      if (v === 'energy') st.pulse = st.opened;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 120);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 700);
      }
      root.querySelectorAll('.vh-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
      frame(performance.now());
    };
    // Preview 13:00: the cycle slides under the peak; again from 19:00 on every click
    const preview = (ms = 0) => { st.shift = performance.now() - ms; if (st.view !== 'home') go('home'); else frame(performance.now()); };
    const done = () => { st.shift = null; st.pulse = null; go('home'); };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.vh-view.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      root.querySelectorAll('.vh-view').forEach(v => { v.inert = false; });
      st.shift = null; st.pulse = null; go('home', false);
    };
    // the Energy pulse at a given frame after the section opened (artboards)
    const pulseAt = f => { st.pulse = performance.now() - F(f); frame(performance.now()); };
    const openedAt = f => { st.opened = performance.now() - F(f); frame(performance.now()); };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-preview]')) return preview();
      if (e.target.closest('[data-done]')) return done();
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    });

    root.querySelectorAll('.vh-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    raf = requestAnimationFrame(tick);
    root.vh = { go, preview, done, reset, frame, pulseAt, openedAt, state: st, timing: { SHIFT, PULSE, TAKE } };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
