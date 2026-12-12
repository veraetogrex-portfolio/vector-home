// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Sat, Dec 12, 23:48.
// Night Path: three floor lights between the bedroom and the bathroom — Bedroom threshold 8%, Hall strip 12%, Bathroom strip 16%.
// Preview walk replays the way on the plan: a person leaves the bed, each motion sensor lights the zone ahead,
// the zone behind goes dark after a short overlap; the kitchen and the living room keep their light.
// Automations runs the preview, Lights shows each lamp and its Night Path level, Activity links every sensor
// to the zone it lit. Done closes the preview and puts the home back as it was. Every count is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    auto: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
    lights: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    blinds: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 7h16M4 10.5h16M4 14h16M12 14v7"/>',
    lamp: '<path d="M8 3h8l3 7H5z"/><path d="M12 10v10M8 21h8"/>',
    cabinet: '<rect x="3" y="5" width="18" height="9" rx="1.5"/><path d="M12 5v9"/><path d="M6 18h12" stroke-dasharray="1.5 2.5"/>',
    thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
    strip: '<path d="M3 15h18M5 15v4M19 15v4"/><path d="M6 11c2-2 10-2 12 0" stroke-dasharray="1.5 2.5"/>',
    puck: '<ellipse cx="12" cy="15" rx="7" ry="3"/><path d="M7 11c1.5-1.4 8.5-1.4 10 0" stroke-dasharray="1.5 2.5"/>',
    desk: '<path d="M7 20h10M12 20V12l5-5"/><path d="m15 5 4 4"/><path d="m14.5 9.5-3 3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    motion: '<circle cx="12" cy="12" r="2.2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="m9 21 2-6 3 2v4M7 12l3-4 4 1 3 3M11 15l1-6"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cam: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    leaf: '<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19 13 11"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M10 2h4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    arrow: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M9 16a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".9"/>',
  };
  const NAV = [['home', 'Home'], ['auto', 'Automations'], ['lights', 'Lights'], ['activity', 'Activity']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // the flat: 640 × 420 plan units; the bedroom, the L-shaped hall and the bathroom sit on the right, next to Night Path
  const ROOMS = [
    { id: 'kitchen', name: 'Kitchen', rects: [[16, 16, 304, 134]], temp: '20.2°' },
    { id: 'living', name: 'Living room', rects: [[16, 150, 304, 254]], temp: '20.6°', lx: 30, ly: 174 },
    { id: 'hall', name: 'Hall', rects: [[320, 16, 54, 300], [374, 262, 80, 54]], temp: '19.4°', lx: 326, ly: 70 },
    { id: 'bedroom', name: 'Bedroom', rects: [[374, 16, 250, 246]], temp: '18.6°', lx: 388, ly: 40 },
    { id: 'bath', name: 'Bath', rects: [[454, 262, 170, 142]], temp: '22.4°', lx: 470, ly: 340 },
    { id: 'study', name: 'Study', rects: [[320, 316, 134, 88]], temp: '18.9°' },
  ];
  const RM = Object.fromEntries(ROOMS.map(r => [r.id, r]));

  // Night Path: [id, step name, room, level %, sensor that wakes it, the light on the plan, Lights row detail]
  const ZONES = [
    { id: 'bed', step: 'Bedroom threshold', short: 'Bedroom', room: 'bedroom', lvl: 8, sensor: 'Bedroom motion', sx: 398, sy: 168, icon: 'puck', where: 'Floor puck by the door' },
    { id: 'hall', step: 'Hall strip', short: 'Hall', room: 'hall', lvl: 12, sensor: 'Hall motion', sx: 362, sy: 252, icon: 'strip', where: 'Along the hall wall · 2.4 m' },
    { id: 'bath', step: 'Bathroom strip', short: 'Bath', room: 'bath', lvl: 16, sensor: 'Bath motion', sx: 478, sy: 300, icon: 'strip', where: 'Under the vanity' },
  ];
  const Z = Object.fromEntries(ZONES.map(z => [z.id, z]));
  // every light of the flat for Lights; nightly: lights that stay as they are while Night Path runs
  const LIGHTS = [
    { id: 'bed', name: 'Bedroom threshold', room: 'bedroom', icon: 'puck', now: 'Ready', night: 8 },
    { id: 'bedside', name: 'Bedside strip', room: 'bedroom', icon: 'strip', now: 'Off' },
    { id: 'hall', name: 'Hall strip', room: 'hall', icon: 'strip', now: 'Ready', night: 12 },
    { id: 'bath', name: 'Bathroom strip', room: 'bath', icon: 'strip', now: 'Ready', night: 16 },
    { id: 'cabinet', name: 'Under-cabinet', room: 'kitchen', icon: 'cabinet', now: 'On · 10%', on: true },
    { id: 'lamp', name: 'Floor lamp', room: 'living', icon: 'lamp', now: 'On · 15%', on: true },
  ];
  // devices on the Home plan: [id, name, room, icon, x, y, online]
  const DEVICES = [
    ['lamp', 'Floor lamp', 'living', 'lamp', 46, 382, true],
    ['cabinet', 'Under-cabinet', 'kitchen', 'cabinet', 168, 62, true],
    ['blinds', 'Blinds', 'living', 'blinds', 38, 236, true],
    ['thermo', 'Thermostat', 'hall', 'thermo', 347, 120, true],
    ['lock', 'Front door lock', 'hall', 'lock', 347, 40, true],
    ['desk', 'Desk lamp', 'study', 'desk', 432, 376, false],
  ].map(([id, name, room, icon, x, y, online]) => ({ id, name, room, icon, x, y, online }));
  const NOW_STATE = { lamp: 'On · 15%', cabinet: 'On · 10%', blinds: 'Closed', thermo: 'Night · 19°', lock: 'Locked', desk: 'Offline since 17:32' };
  const roomName = id => RM[id].name;
  const SENSORS = ZONES.length, NODES = DEVICES.length + ZONES.length * 2;   // a sensor and a light per zone
  const ONLINE = NODES - DEVICES.filter(d => !d.online).length;

  const AUTOS = [
    { id: 'night', name: 'Night Path', desc: 'Bedroom → Bathroom', when: 'After 22:00', icon: 'moon', on: true },
    { id: 'goodnight', name: 'Good night', desc: 'All off, door locked', when: 'Daily · 23:30', icon: 'moon', on: true },
    { id: 'morning', name: 'Slow morning', desc: 'Bedroom 2700 K up to 60%', when: 'Weekdays · 7:10', icon: 'sun', on: true },
    { id: 'welcome', name: 'Welcome home', desc: 'Hall and kitchen at 40%', when: 'After dark', icon: 'door', on: true },
    { id: 'away', name: 'Away', desc: 'Lights off, heating eco', when: 'Last one leaves', icon: 'lock', on: false },
  ];
  // the evening so far, newest first: [time, who/what, detail, icon]
  const FEED = [
    ['23:31', 'Good night', 'All lights off · front door locked', 'moon'],
    ['23:12', 'Theo arrived home', 'Front door · Welcome home', 'door'],
    ['22:40', 'Thermostat', 'Night · 19° until 06:30', 'thermo'],
    ['21:05', 'Night Path', 'Ran for Nora · 3 zones', 'walk'],
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = v => v * v * (3 - 2 * v);
  const F = f => f * 1000 / 60;   // the timings below are counted in frames of 60 fps after the click on Preview walk

  // ——— the walk: the person leaves the bed, crosses the bedroom door, turns in the hall, reaches the vanity ———
  const PATH = [[416, 110], [392, 210], [347, 210], [347, 289], [454, 289], [530, 310]];
  const SEG = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]));
  const LEN = SEG.reduce((a, b) => a + b, 0);
  // distance along the path at a frame: [frame, distance, speed]; Hermite between keys — slow out of bed, steady in the hall
  const WALK = [[10, 0, 0], [71, 120.8, 2.5], [141, 333.8, 2.95], [168, LEN, 0]];   // the door at frame 71, the bathroom door at 141
  const dist = f => {
    if (f <= WALK[0][0]) return 0;
    for (let i = 1; i < WALK.length; i++) {
      const [f0, s0, m0] = WALK[i - 1], [f1, s1, m1] = WALK[i];
      if (f > f1) continue;
      const h = f1 - f0, t = (f - f0) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * s0 + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * s1 + (t3 - t2) * h * m1;
    }
    return LEN;
  };
  const at = s => {
    for (let i = 0; i < SEG.length; i++) {
      if (s <= SEG[i] || i === SEG.length - 1) { const k = clamp(s / SEG[i]), [a, b] = [PATH[i], PATH[i + 1]]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
      s -= SEG[i];
    }
  };
  // each zone: its sensor fires, the light rises; it fades after the next zone is on. [sensor, on from, on until, off from, off until]
  const TIMES = { bed: [12, 14, 28, 84, 102], hall: [52, 54, 108, 148, 168], bath: [118, 120, 134, Infinity, Infinity] };
  const END = 170;   // the person stands at the vanity, the bathroom stays lit: three steps checked
  const level = (id, f) => { const [, a, b, c, d] = TIMES[id]; return f < a ? 0 : f < b ? ease((f - a) / (b - a)) : f < c ? 1 : f < d ? 1 - ease((f - c) / (d - c)) : 0; };
  const HALL_LEN = 240;   // the hall strip: down the hall wall, then along the short leg to the bathroom door
  const SPAN = 190;       // the Activity timeline: frames after the click, a little past the end of the walk

  // ——— the plan, drawn once per screen ———
  const plan = (key) => {
    const rect = ([x, y, w, h]) => `<rect class="vh-floor" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    const room = r => { const [x, y] = r.rects[0], lx = r.lx ?? x + 14, ly = r.ly ?? y + 24;
      return `<g class="vh-room" data-room="${r.id}">${r.rects.map(rect).join('')}<text class="vh-rname" x="${lx}" y="${ly}">${r.name}</text><text class="vh-rsub" x="${lx}" y="${ly + 16}">${r.temp}</text></g>`; };
    const clip = r => `<clipPath id="vh-c-${key}-${r.id}">${r.rects.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</clipPath>`;
    const grad = (id, c, a) => `<radialGradient id="vh-g-${key}-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".32" stop-color="${c}" stop-opacity="${a * .72}"/><stop offset=".68" stop-color="${c}" stop-opacity="${a * .26}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    const icon = (k, s = 24) => svg(P[k], { s, w: 2 }).replace(/<\/?svg[^>]*>/g, '');
    const dev = d => `<g class="vh-dev${d.online ? '' : ' is-off'}${LIGHTS.some(l => l.id === d.id && l.on) ? ' is-lit' : ''}" data-dev="${d.id}" transform="translate(${d.x} ${d.y})"><circle class="vh-dev-ring" r="12"/><g transform="translate(-7 -7) scale(.5833)" class="vh-dev-ico">${icon(d.icon)}</g></g>`;
    const sensor = z => `<g class="vh-sensor" data-sensor="${z.id}" transform="translate(${z.sx} ${z.sy})"><circle class="vh-sensor-wave" r="11"/><circle class="vh-sensor-ring" r="9"/><g transform="translate(-6 -6) scale(.5)" class="vh-sensor-ico">${icon('motion')}</g></g>`;
    // zone tags sit where the light falls: they appear with it
    const tag = (z, x, y) => `<g class="vh-ztag" data-tag="${z.id}" transform="translate(${x} ${y})"><rect x="0" y="-11" width="${z.short.length * 7 + 46}" height="22" rx="11"/><text x="11" y="4.5">${z.short} · <tspan>${z.lvl}%</tspan></text></g>`;
    return `<svg class="vh-plan-svg" viewBox="0 0 640 420" role="img" aria-label="Floor plan of Maple House at night: bedroom, hall and bathroom with the Night Path lights">
      <defs>
        ${ROOMS.map(clip).join('')}
        ${grad('warm', '#FFC27A', .95)}${grad('soft', '#FFAD66', .8)}${grad('night', '#FFB15E', 1)}
        <filter id="vh-blur-${key}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
      </defs>
      <g class="vh-rooms">${ROOMS.map(room).join('')}</g>
      <g class="vh-lights">
        <circle class="vh-l is-steady" cx="168" cy="54" r="120" fill="url(#vh-g-${key}-soft)" clip-path="url(#vh-c-${key}-kitchen)" opacity=".42"/>
        <circle class="vh-l is-steady" cx="54" cy="372" r="150" fill="url(#vh-g-${key}-warm)" clip-path="url(#vh-c-${key}-living)" opacity=".5"/>
        <g class="vh-nl" data-l="bed" clip-path="url(#vh-c-${key}-bedroom)"><circle cx="396" cy="222" r="92" fill="url(#vh-g-${key}-night)"/></g>
        <g class="vh-nl" data-l="hall" clip-path="url(#vh-c-${key}-hall)"><path class="vh-hall-glow" d="M326 196V310H452" pathLength="${HALL_LEN}" filter="url(#vh-blur-${key})"/></g>
        <g class="vh-nl" data-l="bath" clip-path="url(#vh-c-${key}-bath)"><ellipse cx="532" cy="300" rx="92" ry="64" fill="url(#vh-g-${key}-night)"/></g>
      </g>
      <g class="vh-furn">
        <rect x="30" y="24" width="270" height="26" rx="3"/><rect x="110" y="82" width="110" height="36" rx="5"/><circle cx="128" cy="130" r="6"/><circle cx="200" cy="130" r="6"/>
        <rect x="22" y="268" width="46" height="120" rx="9"/><rect x="22" y="268" width="13" height="120" rx="5"/>
        <rect x="98" y="292" width="64" height="54" rx="7"/><rect x="86" y="256" width="150" height="128" rx="3" class="vh-rug"/>
        <rect x="246" y="346" width="52" height="48" rx="12"/><rect x="246" y="346" width="52" height="12" rx="6"/><rect x="296" y="190" width="16" height="96" rx="3"/>
        <rect x="430" y="28" width="140" height="150" rx="7"/><rect x="440" y="36" width="56" height="26" rx="6"/><rect x="504" y="36" width="56" height="26" rx="6"/><path d="M430 92h140"/>
        <rect x="404" y="32" width="22" height="22" rx="3"/><rect x="574" y="32" width="22" height="22" rx="3"/><rect x="470" y="236" width="130" height="20" rx="3"/>
        <rect x="380" y="20" width="14" height="40" rx="3"/>
        <rect x="500" y="266" width="64" height="24" rx="4"/><ellipse cx="532" cy="278" rx="14" ry="7"/>
        <rect x="574" y="300" width="42" height="96" rx="15"/><ellipse cx="490" cy="384" rx="12" ry="14"/>
        <rect x="340" y="372" width="104" height="24" rx="3"/><circle cx="392" cy="352" r="10"/>
      </g>
      <path class="vh-hall-strip" data-l="hall" d="M326 196V310H452" pathLength="${HALL_LEN}"/>
      <path class="vh-bath-strip" data-l="bath" d="M503 293H561"/>
      <g class="vh-walls">
        <path d="M16 16H330M364 16H624V404H16V16"/>
        <path d="M320 16V160M320 196V404M374 16V190M374 230V262M374 262H624M454 262V272M454 306V404M320 316H390M430 316H454M16 150H64M262 150H320"/>
        <path class="vh-door" d="M364 16a34 34 0 0 1-34 34M374 230a40 40 0 0 1-40-40M454 306a34 34 0 0 1 34-34"/>
      </g>
      <g class="vh-win"><rect x="60" y="12" width="140" height="8" rx="2"/><rect x="12" y="200" width="8" height="150" rx="2"/><rect x="440" y="12" width="140" height="8" rx="2"/><rect x="619" y="60" width="10" height="120" rx="2"/></g>
      <g class="vh-devs">${DEVICES.map(dev).join('')}</g>
      <g class="vh-nlmarks">
        <g class="vh-nlm" data-nlm="bed" transform="translate(388 238)"><circle r="7"/></g>
        <g class="vh-nlm" data-nlm="hall" transform="translate(326 252)"><rect x="-3.5" y="-9" width="7" height="18" rx="3.5"/></g>
        <g class="vh-nlm" data-nlm="bath" transform="translate(532 296)"><rect x="-12" y="-3.5" width="24" height="7" rx="3.5"/></g>
      </g>
      <g class="vh-sensors">${ZONES.map(sensor).join('')}</g>
      <path class="vh-trail" d="M${PATH.map(p => p.join(' ')).join('L')}" pathLength="${Math.round(LEN)}"${key === 'auto' ? ` style="stroke-dasharray:${Math.round(LEN)}"` : ''}/>
      <path class="vh-hl" data-hl="hall" d="M326 196V310H452"/>
      <g class="vh-ztags">${tag(Z.bed, 402, 240)}${tag(Z.hall, 236, 250)}${tag(Z.bath, 536, 344)}</g>
      <g class="vh-who" transform="translate(${PATH[0].join(' ')})"><circle class="vh-who-halo" r="17"/><circle class="vh-who-ring" r="8.5"/><circle class="vh-who-dot" r="4"/></g>
    </svg>`;
  };

  const img = (el, f, alt = '') => `<img class="${el}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  const pic = (who, cls = 'vh-ava') => img(cls, A + PEOPLE[who].pic, PEOPLE[who].name);
  let A = 'assets/';

  // ——— screens ———
  const side = () => `<aside class="vh-side">
    <div class="vh-brand"><span class="vh-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Home</i></span></div>
    <nav class="vh-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vh-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'auto' ? `<em>${AUTOS.filter(a => a.on).length}</em>` : id === 'activity' ? '<em>Tonight</em>' : ''}</button>`).join('')}</nav>
    <div class="vh-side-sec">
      <p class="vh-side-h">Quick actions</p>
      <button class="vh-quick">${svg(P.moon, { s: 16 })}<span>Good night</span></button>
      <button class="vh-quick">${svg(P.door, { s: 16 })}<span>Leaving home</span></button>
    </div>
    <div class="vh-side-foot">
      <div class="vh-members">${pic('nora')}${pic('theo')}<span>2 members</span></div>
      <button class="vh-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vh-top">
    <button class="vh-house"><span class="vh-house-i">${svg(P.home, { s: 18 })}</span><span><b>Maple House</b><i>Flat 3B · 86 m²</i></span>${svg(P.chev, { s: 15 })}</button>
    <span class="vh-status is-night">${svg(P.moon, { s: 13 })}Night · <b>${ONLINE}</b> of ${NODES} online</span>
    <label class="vh-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search devices and rooms" aria-label="Search devices and rooms"></label>
    <span class="vh-chip">${svg(P.cloud, { s: 16 })}1° · Cloudy</span>
    <span class="vh-time">Sat, Dec 12 · 23:48</span>
    <button class="vh-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vh-me">${pic('nora')}<span><b>Nora Lind</b><i>Owner</i></span></span>
  </header>`;

  const levels = () => `<ol class="vh-steps-mini">${ZONES.map(z => `<li data-z="${z.id}"><span class="vh-tile-i">${svg(P[z.icon], { s: 15 })}</span><b>${z.short}</b><em>${z.lvl}%</em></li>`).join('<li class="vh-arr" aria-hidden="true">' + svg(P.arrow, { s: 13 }) + '</li>')}</ol>`;

  const home = () => `<section class="vh-view" data-v="home" aria-label="Home">
    <div class="vh-card vh-plancard">
      <div class="vh-ch"><div><h2>Floor plan</h2><p>Live · Night mode since 23:31</p></div>
        <span class="vh-count"><b>2</b> lights on</span>
        <span class="vh-legend"><i class="lg-on"></i>On <i class="lg-nl"></i>Night light <i class="lg-off"></i>Offline</span></div>
      <div class="vh-plan" data-plan="home"></div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-npath">
        <div class="vh-ch"><span class="vh-tile-i is-sun">${svg(P.moon, { s: 17 })}</span><div><h2>Night Path</h2><p>Bedroom → Bathroom · after 22:00</p></div><span class="vh-pill">${svg(P.check, { s: 12, w: 2.4 })}On</span></div>
        ${levels()}
        <button class="vh-btn vh-walkbtn" data-preview>${svg(P.play, { s: 14, w: 2.2 })}<span>Preview walk</span></button>
        <p class="vh-np-last">${svg(P.clock, { s: 13 })}Last run 21:05 · Nora · 3 zones</p>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p>${DEVICES.filter(d => d.online).length} of ${DEVICES.length} online · 2 lights on</p></div><button class="vh-ghost" data-go="lights">${svg(P.lights, { s: 14 })}Lights</button></div>
        <ul class="vh-devlist">${DEVICES.map(d => `<li class="${d.online ? (LIGHTS.some(l => l.id === d.id && l.on) ? 'is-on' : '') : 'is-off'}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${roomName(d.room)}</i><em>${NOW_STATE[d.id]}</em></li>`).join('')}
          <li class="is-nl"><span class="vh-dl-i">${svg(P.motion, { s: 15 })}</span><b>Motion sensors</b><i>Bedroom · Hall · Bath</i><em>${SENSORS} armed</em></li></ul>
      </div>
      <div class="vh-card vh-climate">
        <div class="vh-ch"><div><h2>Climate</h2><p>Heating · night schedule</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span></div>
        <div class="vh-clim"><div class="vh-big">19.4<sup>°</sup><i>Indoor · 21° from 06:30</i></div>
          <dl><div><dt>${svg(P.drop, { s: 14 })}Humidity</dt><dd>44%</dd></div><div><dt>${svg(P.cloud, { s: 14 })}Outside</dt><dd>1°</dd></div><div><dt>${svg(P.leaf, { s: 14 })}PM2.5</dt><dd>5</dd></div></dl></div>
      </div>
    </div>
    <div class="vh-row3">
      <div class="vh-card vh-today"><div class="vh-ch"><div><h2>Tonight</h2><p>Since 18:00</p></div></div>
        <div class="vh-today-n"><span><b>3.6 h</b><i>lights on</i></span><span><b>2</b><i>night walks</i></span></div>
        <div class="vh-bars-day">${[3, 4, 6, 7, 8, 7, 6, 5, 6, 5, 4, 3, 2, 1, 1, 1, 2, 1, 1, 1].map((v, i) => `<span style="--v:${v / 8}"${i === 19 ? ' class="is-now"' : ''}></span>`).join('')}</div>
        <div class="vh-axis"><span>18</span><span>20</span><span>22</span><span>Now</span></div></div>
      <div class="vh-card vh-camcard">${img('vh-cam', A + 'night-cam.jpg', 'Living room camera at night')}<span class="vh-live"><i></i>Live</span><div class="vh-cam-cap"><b>Living room</b><i>23:48:07 · floor lamp at 15%</i></div><span class="vh-cam-plan">${svg(P.cam, { s: 14 })}Cam 1 · night vision</span></div>
      <div class="vh-card vh-whohome"><div class="vh-ch"><div><h2>Who's home</h2><p>2 of 2 at home</p></div></div>
        <ul><li>${pic('nora')}<span><b>Nora</b><i>Since 17:52</i></span><em class="is-home">Home</em></li><li>${pic('theo')}<span><b>Theo</b><i>Since 23:12</i></span><em class="is-home">Home</em></li></ul></div>
    </div>
  </section>`;

  const crumbs = (...path) => `<nav class="vh-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const meta = rows => `<dl class="vh-gmeta">${rows.map(([i, t, v]) => `<div><dt>${svg(P[i], { s: 14 })}${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const previewBadge = () => `<span class="vh-preview" data-pv>Preview</span>`;

  const autos = () => `<section class="vh-view" data-v="auto" aria-label="Automations">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['auto', 'Automations'], ['auto', 'Night Path'])}<div><h1>Night Path</h1><p>Floor lights follow you from the bedroom to the bathroom · motion sensors in 3 zones</p></div><span class="vh-count"><b>${AUTOS.filter(a => a.on).length}</b> of ${AUTOS.length} on</span></div>
    <div class="vh-card vh-alist">
      <ul>${AUTOS.map(a => `<li class="${a.id === 'night' ? 'is-sel' : ''}${a.on ? '' : ' is-paused'}"><span class="vh-tile-i">${svg(P[a.icon], { s: 16 })}</span><span><b>${a.name}</b><small><i class="vh-dot${a.on ? ' is-on' : ''}"></i>${a.on ? a.when : 'Paused'}</small></span></li>`).join('')}</ul>
      <button class="vh-ghost vh-sq" aria-label="New automation">${svg(P.plus, { s: 15 })}</button>
    </div>
    <div class="vh-card vh-plancard is-run">
      <div class="vh-ch"><div><h2>Bedroom → Bathroom</h2><p data-runline>Preview · tap Preview walk to replay the way</p></div>${previewBadge()}</div>
      <div class="vh-plan" data-plan="auto"></div>
      <div class="vh-runbar"><span class="vh-runbar-t"><i data-runbar></i></span><span data-runtime>0.0 s</span></div>
    </div>
    <div class="vh-col vh-acol">
      <div class="vh-card vh-steps">
        <div class="vh-ch"><div><h2>Steps</h2><p>Each sensor wakes the light ahead</p></div></div>
        <ol>${ZONES.map((z, i) => `<li data-step="${z.id}"><span class="vh-step-n"><b>${i + 1}</b>${svg(P.check, { s: 14, w: 2.6 })}</span><span class="vh-step-t"><b>${z.step}</b><i>${svg(P.motion, { s: 12 })}${z.sensor} → ${z.lvl}%</i></span><em data-stepst="${z.id}">Waiting</em></li>`).join('')}</ol>
      </div>
      <div class="vh-card vh-rules">
        <div class="vh-ch"><div><h2>Rules</h2><p>When Night Path may run</p></div></div>
        <ul>
          <li>${svg(P.moon, { s: 15 })}<span><b>After 22:00</b><i>Until 06:30 · every night</i></span></li>
          <li>${svg(P.timer, { s: 15 })}<span><b>Auto-off after 45 s</b><i>Once nobody moves in the zone</i></span></li>
          <li>${svg(P.eye, { s: 15 })}<span><b>Only when dark</b><i>Room light below 5 lx</i></span></li>
        </ul>
        <button class="vh-btn vh-checkbtn" data-go="lights">${svg(P.lights, { s: 15, w: 2 })}Check lights</button>
      </div>
    </div>
  </section>`;

  const lights = () => `<section class="vh-view" data-v="lights" aria-label="Lights">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['lights', 'Lights'])}<div><h1>Lights</h1><p>${LIGHTS.length} lights in ${new Set(LIGHTS.map(l => l.room)).size} rooms · Night Path preview on the plan</p></div>${previewBadge()}</div>
    <div class="vh-card vh-plancard is-lights">
      <div class="vh-ch"><div><h2>Lighting plan</h2><p>Night Path levels · Bedroom 8% · Hall 12% · Bath 16%</p></div><span class="vh-legend"><i class="lg-on"></i>On <i class="lg-nl"></i>Night light</span></div>
      <div class="vh-plan" data-plan="lights"></div>
      <div class="vh-lsum">${ZONES.map(z => `<span data-sum="${z.id}">${svg(P[z.icon], { s: 15 })}<b>${z.lvl}%</b><i>${z.step}</i><em data-sumst="${z.id}"></em></span>`).join('')}</div>
    </div>
    <div class="vh-col vh-lcol">
      <div class="vh-card vh-hallshot">${img('vh-cam', A + 'hall.jpg', 'The hall at night with the strip along the wall')}<span class="vh-live is-cam">${svg(P.cam, { s: 13 })}Hall · 23:48</span><div class="vh-cam-cap"><b>Hall corner</b><i>The strip runs along the wall to the bathroom</i></div></div>
      <div class="vh-card vh-llist">
        <div class="vh-ch"><div><h2>By room</h2><p>What each light is doing now</p></div><span class="vh-count"><b data-oncount>3</b> on</span></div>
        <ul>${LIGHTS.map(l => `<li data-light="${l.id}"${l.night ? ' data-sel' : ''}><button class="vh-lrow"${l.night ? '' : ' tabindex="-1"'}><span class="vh-tile-i">${svg(P[l.icon], { s: 16 })}</span><span><b>${l.name}</b><i>${roomName(l.room)}${l.night ? ' · Night Path' : ''}</i></span><em data-lst="${l.id}">${l.now}</em></button>${l.id === 'hall' ? `<div class="vh-ldetail"><p><b>12%</b> during Night Path</p><p>${Z.hall.where} · 2700 K</p><button class="vh-btn" data-go="activity">${svg(P.activity, { s: 14, w: 2 })}View run</button></div>` : ''}</li>`).join('')}</ul>
      </div>
    </div>
  </section>`;

  const activity = () => `<section class="vh-view" data-v="activity" aria-label="Activity">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['activity', 'Activity'])}<div><h1>Activity</h1><p>Tonight in Maple House · ${FEED.length + 1} events since 21:00</p></div>${previewBadge()}</div>
    <div class="vh-card vh-feed">
      <div class="vh-ch"><div><h2>Tonight</h2><p>Newest first</p></div></div>
      <ul><li class="is-sel"><em>23:48</em><span class="vh-tile-i">${svg(P.walk, { s: 15 })}</span><span><b>Night Path · Preview</b><i>Nora · 3 zones · ${(END / 60).toFixed(1)} s</i></span></li>
      ${FEED.map(([t, w, d, i]) => `<li><em>${t}</em><span class="vh-tile-i">${svg(P[i], { s: 15 })}</span><span><b>${w}</b><i>${d}</i></span></li>`).join('')}</ul>
    </div>
    <div class="vh-card vh-plancard is-act">
      <div class="vh-ch"><div><h2>Night Path · Preview</h2><p>The way and the zone each sensor lit</p></div><span class="vh-legend"><i class="lg-walk"></i>Walk <i class="lg-nl"></i>Zone</span></div>
      <div class="vh-plan" data-plan="activity"></div>
      <div class="vh-gantt" aria-label="When each zone was lit">
        ${ZONES.map(z => { const [s, a, , , d] = TIMES[z.id], x = v => (Math.min(v, SPAN) / SPAN * 100).toFixed(2) + '%';
          return `<div class="vh-grow" data-grow="${z.id}"><b>${z.short} · <em>${z.lvl}%</em></b><span class="vh-gtrack"><i class="vh-gbar${d === Infinity ? ' is-open' : ''}" style="left:${x(a)};right:calc(100% - ${x(d)})"></i><u style="left:${x(s)}"></u></span></div>`; }).join('')}
        <div class="vh-gaxis">${[0, 1, 2, 3].map(t => `<span style="left:${(t * 60 / SPAN * 100).toFixed(2)}%">${t} s</span>`).join('')}</div>
      </div>
    </div>
    <div class="vh-col vh-rcol">
      <div class="vh-card vh-run">
        <div class="vh-ch"><div><h2>Sensors in order</h2><p>Sat 23:48 · preview by Nora</p></div></div>
        <ol>${ZONES.map((z, i) => `<li><button class="vh-logrow" data-log="${z.id}"><em>+${(TIMES[z.id][0] / 60).toFixed(1)} s</em><span><b>${z.sensor}</b><i>${svg(P.arrow, { s: 11 })}${z.step} · ${z.lvl}%</i></span>${svg(P.check, { s: 14, w: 2.4 })}</button></li>`).join('')}</ol>
        <div class="vh-total"><b>${ZONES.length}</b><span><strong>zones checked</strong><i>Every light came on before the step</i></span></div>
        ${meta([['timer', 'Auto-off', 'After 45 s · bathroom on'], ['eye', 'Living & kitchen', 'Unchanged · 15% · 10%'], ['user', 'Mode', 'Preview · nothing saved']])}
        <button class="vh-btn vh-donebtn" data-done>${svg(P.check, { s: 15, w: 2.4 })}Done</button>
      </div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'night.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${autos()}${lights()}${activity()}</div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    // walk: the clock time of the click on Preview walk (null: no preview); sel: the selected light and log row
    const st = { view: 'home', walk: null, t0: 0, light: null, log: null };
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { if (e.textContent !== v) e.textContent = v; });
    let timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

    const els = {
      who: [...root.querySelectorAll('.vh-who')], nl: [...root.querySelectorAll('.vh-nl, .vh-hall-strip, .vh-bath-strip')],
      tag: [...root.querySelectorAll('.vh-ztag')], sensor: [...root.querySelectorAll('.vh-sensor')], nlm: [...root.querySelectorAll('.vh-nlm')],
      trail: [...root.querySelectorAll('.vh-trail')], bar: root.querySelector('[data-runbar]'), runtime: root.querySelector('[data-runtime]'),
    };
    const walkFrame = now => st.walk === null ? -1 : (now - st.walk) / F(1);
    // every light, tag, step and the marker read the walk frame; plans outside Automations show where the preview ended
    const frame = (now) => {
      const f = walkFrame(now), live = st.walk !== null, done = live ? Math.min(f, END + 30) : -1;
      const lv = id => live ? level(id, st.view === 'auto' ? f : Infinity) : 0;   // after Automations the preview has reached the bathroom
      const end = id => live && (st.view !== 'auto' || f >= END) ? (id === 'bath' ? 1 : 0) : null;
      const L = { bed: end('bed') ?? lv('bed'), hall: end('hall') ?? lv('hall'), bath: end('bath') ?? lv('bath') };
      els.nl.forEach(e => { const v = L[e.dataset.l].toFixed(3); if (e.style.opacity !== v) e.style.opacity = v; });
      els.nlm.forEach(e => e.classList.toggle('is-on', L[e.dataset.nlm] > .5));
      // the hall strip lights up along the wall in the direction of the walk
      root.querySelectorAll('.vh-hall-strip, .vh-hall-glow').forEach(e => { const [, a, b] = TIMES.hall, k = st.view === 'auto' && live ? clamp((f - a) / (b - a + 20)) : live ? 1 : 0; e.style.strokeDashoffset = (HALL_LEN * (1 - ease(k))).toFixed(1); });
      els.tag.forEach(e => { const id = e.dataset.tag, v = st.view === 'activity' ? 0 : L[id]; e.style.opacity = v.toFixed(3); });
      els.sensor.forEach(e => { const [s] = TIMES[e.dataset.sensor]; e.classList.toggle('is-ping', live && st.view === 'auto' && f >= s && f < s + 40); });
      // the person: hidden on Home and after the preview closes
      const pos = live ? at(dist(st.view === 'auto' ? f : END)) : PATH[0];
      const show = live && st.view === 'auto' ? clamp((f - 6) / 6) : 0;
      els.who.forEach(e => { e.setAttribute('transform', `translate(${pos[0].toFixed(2)} ${pos[1].toFixed(2)})`); e.style.opacity = show.toFixed(3); });
      els.trail.forEach(e => { e.style.strokeDashoffset = live && st.view === 'auto' ? (LEN - dist(f)).toFixed(1) : 0; });
      // the steps: waiting → live while the light is on → checked once the next zone has taken over
      ZONES.forEach((z, i) => {
        const on = L[z.id] > .5, next = ZONES[i + 1], checked = live && (st.view !== 'auto' || (next ? f >= TIMES[next.id][2] : f >= END));
        const s = !live ? 'wait' : checked ? 'done' : on ? 'live' : 'wait';
        root.querySelectorAll(`[data-step="${z.id}"], .vh-steps-mini [data-z="${z.id}"]`).forEach(e => { e.dataset.s = s; });
        put(`[data-stepst="${z.id}"]`, s === 'done' ? 'Checked' : s === 'live' ? `On · ${z.lvl}%` : 'Waiting');
        put(`[data-sumst="${z.id}"]`, L[z.id] > .5 ? 'On' : 'Ready');
        put(`[data-lst="${z.id}"]`, L[z.id] > .5 ? `On · ${z.lvl}%` : live ? `Ready · ${z.lvl}%` : 'Ready');
      });
      put('[data-oncount]', String(2 + ZONES.filter(z => L[z.id] > .5).length));
      root.dataset.run = live && st.view === 'auto' && f >= END ? 'done' : live ? 'on' : 'off';
      if (els.bar) { const k = live ? clamp(done / END) : 0; els.bar.style.transform = `scaleX(${k.toFixed(4)})`; put('[data-runtime]', `${(k * END / 60).toFixed(1)} s`); }
      const cur = ZONES.filter(z => L[z.id] > .5).pop();
      put('[data-runline]', !live ? 'Preview · tap Preview walk to replay the way' : f >= END ? 'Preview · the bathroom stays lit · 3 zones checked' : cur ? `Preview · ${cur.short} · ${cur.lvl}%` : 'Preview · waiting for motion');
    };
    let raf = 0;
    const tick = () => { frame(performance.now()); raf = requestAnimationFrame(tick); };

    const select = (kind, id) => {
      st[kind] = id;
      if (kind === 'light') root.querySelectorAll('[data-light]').forEach(e => e.classList.toggle('is-sel', e.dataset.light === id));
      if (kind === 'log') root.querySelectorAll('[data-log], [data-grow]').forEach(e => e.classList.toggle('is-sel', (e.dataset.log || e.dataset.grow) === id));
      root.querySelectorAll('[data-plan="lights"], [data-plan="activity"]').forEach(p => { p.dataset.hl = (p.dataset.plan === 'lights' ? st.light : st.log) || ''; });
    };

    // a new section: the old one fades in 0.07 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 120);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 700);
      }
      root.querySelectorAll('.vh-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
      frame(performance.now());
    };
    // Preview walk: open Night Path and replay the walk from the bed; again from the start on every click
    const preview = (ms = 0) => { st.walk = performance.now() - ms; select('light', null); select('log', null); if (st.view !== 'auto') go('auto'); else frame(performance.now()); };
    const done = () => { st.walk = null; select('light', null); select('log', null); go('home'); };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.vh-view.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      root.querySelectorAll('.vh-view').forEach(v => { v.inert = false; });
      st.walk = null; select('light', null); select('log', null); go('home', false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-preview]')) return preview();
      if (e.target.closest('[data-done]')) return done();
      const l = e.target.closest('[data-sel] .vh-lrow'); if (l) return select('light', l.parentElement.dataset.light);
      const r = e.target.closest('[data-log]'); if (r) return select('log', r.dataset.log);
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    });

    root.querySelectorAll('.vh-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    raf = requestAnimationFrame(tick);
    root.vh = { go, preview, done, select, reset, frame, state: st, timing: { TIMES, END, WALK } };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
