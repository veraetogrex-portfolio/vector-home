// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Thu, Dec 3, 19:12.
// Home: the floor plan with the front door camera marked at the entrance, the event it caught at 19:04 next to it,
// devices, climate and the living room camera.
// Cameras (Play event on Home): the front door clip of 19:04 plays once — a courier sets a parcel on the mat — and the
// playhead stops at the end of the 2.5 s fragment on the event track; Event details opens once it has played.
// Event details: the still of the parcel, the clip shot by shot, the door on the plan and the events around it.
// Scenes: Daylight, Reading and Evening preview their light on the plan before they are applied.
// Leaving Cameras stops the clip: Play event starts it from the beginning. Every count is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    cameras: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    scenes: '<circle cx="9" cy="10" r="4"/><path d="M15.5 6.5a5 5 0 1 1-3.7 8.6"/><path d="M9 3V2M3 10H2M4.5 5.5 4 5M13.5 5.5 14 5"/>',
    blinds: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 7h16M4 10.5h16M4 14h16M12 14v7"/>',
    lamp: '<path d="M8 3h8l3 7H5z"/><path d="M12 10v10M8 21h8"/>',
    purifier: '<rect x="6" y="3" width="12" height="18" rx="4"/><circle cx="12" cy="9" r="2.5"/><path d="M9.5 15h5M9.5 17.5h5"/>',
    pendant: '<path d="M12 2v6"/><path d="M5 15a7 7 0 0 1 14 0z"/><path d="M10 18.5a2 2 0 0 0 4 0"/>',
    thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
    strip: '<path d="M3 15h18M5 15v4M19 15v4"/><path d="M6 11c2-2 10-2 12 0" stroke-dasharray="1.5 2.5"/>',
    desk: '<path d="M7 20h10M12 20V12l5-5"/><path d="m15 5 4 4"/><path d="m14.5 9.5-3 3"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cam: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    leaf: '<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19 13 11"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-6 3 3V21M7 12l3-4.5 4 1 2.5 3.5M11.5 15l1-4.5"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
    down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    hd: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 9.5v5M10 9.5v5M7 12h3M13.5 9.5v5h1.5a2.5 2.5 0 0 0 0-5z"/>',
    disk: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  };
  const NAV = [['home', 'Home'], ['cameras', 'Cameras'], ['scenes', 'Scenes']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // the flat: 640 × 420 plan units; the front door is the opening in the hall's north wall (345–390)
  const ROOMS = [
    { id: 'bedroom', name: 'Bedroom', x: 16, y: 16, w: 294, h: 208, temp: '20.4°', icon: 'moon' },
    { id: 'hall', name: 'Hall', x: 310, y: 16, w: 116, h: 134, temp: '20.8°', icon: 'door' },
    { id: 'kitchen', name: 'Kitchen', x: 426, y: 16, w: 198, h: 134, temp: '21.6°', icon: 'pendant' },
    { id: 'bath', name: 'Bath', x: 16, y: 224, w: 140, h: 180, temp: '23.0°', icon: 'drop' },
    { id: 'study', name: 'Study', x: 156, y: 224, w: 154, h: 180, temp: '19.6°', icon: 'book' },
    { id: 'living', name: 'Living room', x: 310, y: 150, w: 314, h: 254, temp: '21.5°', icon: 'home' },
  ];
  // devices: [id, name, room, icon, x, y, online]
  const DEVICES = [
    ['blinds', 'Blinds', 'living', 'blinds', 600, 280, true],
    ['lamp', 'Floor lamp', 'living', 'lamp', 588, 384, true],
    ['purifier', 'Air purifier', 'living', 'purifier', 340, 382, true],
    ['pendant', 'Pendant', 'kitchen', 'pendant', 525, 98, true],
    ['thermo', 'Thermostat', 'hall', 'thermo', 404, 120, true],
    ['strip', 'Bedside strip', 'bedroom', 'strip', 266, 62, true],
    ['desk', 'Desk lamp', 'study', 'desk', 288, 352, false],
    ['lock', 'Front door lock', 'hall', 'lock', 404, 36, true],
  ].map(([id, name, room, icon, x, y, online]) => ({ id, name, room, icon, x, y, online }));
  const ONLINE = DEVICES.filter(d => d.online).length;
  // what each device is doing now, 19:12: the Evening scene has been on since sunset
  const NOW_STATE = { blinds: 'Closed', lamp: 'On · 40%', purifier: 'Auto · 1', pendant: 'On · 25%', thermo: 'Holding 21.5°', strip: 'On · 60%', desk: 'Offline since 17:32', lock: 'Locked' };
  const ON_NOW = ['lamp', 'pendant', 'strip'];
  const roomOf = d => ROOMS.find(r => r.id === d.room).name;

  // the cameras of Maple House: the front door one looks down at the mat from the porch wall
  const CAMS = [
    { id: 'door', name: 'Front door', where: 'Porch · above the mat', no: 2, pic: 'door-5.jpg', note: 'Parcel on the mat since 19:04' },
    { id: 'living', name: 'Living room', where: 'By the window', no: 1, pic: 'living-cam.jpg', note: 'Floor lamp on · 2 people seen today' },
  ];
  // the event: the clip runs 19:04:05.0 – 19:04:07.5; the camera keeps a whole shot whenever the scene changes:
  // [file, second of the clip it was taken at]. The clock cuts from shot to shot. CLIP.wait lets the screen settle first.
  const CLIP = { start: 4 * 60 + 5, len: 2.5, wait: 333,
    shots: [['clip/shot-1.jpg', 0], ['clip/shot-2.jpg', .2], ['clip/shot-3.jpg', .7], ['clip/shot-4.jpg', 1.3], ['clip/shot-5.jpg', 1.8]] };
  CLIP.ms = CLIP.len * 1000;
  const STILL = { pic: 'door-still.jpg', box: [33.6, 39.4, 35.2, 39.2] };   // the last frame closer (16:10); the parcel on it with a 1.5 % margin, % left, top, width, height
  // the event track of the player: 19:03:58 – 19:04:12, the fragment of the event lit on it
  const TRACK = [CLIP.start - 7, CLIP.start + 7];
  const stamp = (sec, tenths) => `19:${String(Math.floor(sec / 60)).padStart(2, '0')}:${(sec % 60).toFixed(tenths ? 1 : 0).padStart(tenths ? 4 : 2, '0')}`;
  const pct = sec => ((sec - TRACK[0]) / (TRACK[1] - TRACK[0]) * 100).toFixed(3) + '%';
  // tonight at the front door: [time, what, detail, icon, minute of the hour after 17:00]
  const NIGHT = [
    ['19:04', 'Package detected', 'Courier · left on the mat', 'box', 124],
    ['18:47', 'Motion on the porch', 'Passed by · 4 s', 'walk', 107],
    ['17:52', 'Nora arrived', 'Unlocked with her phone', 'nora', 52],
    ['16:38', 'Porch light on', 'Evening scene · at sunset', 'sun', -22],
  ];
  const NOW_MIN = 132;   // 19:12, in minutes after 17:00

  const SCENES = {
    daylight: { name: 'Daylight', icon: 'sun', desc: 'Even, cool light in every room', k: '4800 K', when: 'Weekdays · 8:00', tone: '#DCE9FF',
      changes: [['Living ceiling', '70% · 4800 K'], ['Kitchen pendant', '70%'], ['Bedroom ceiling', '60%'], ['Hall & study', '50%']] },
    reading: { name: 'Reading', icon: 'book', desc: 'A warm pool at the armchair, the rest dim', k: '2700 K', when: 'Manual', tone: '#FFC979',
      changes: [['Floor lamp', '80% · 2700 K'], ['Living ceiling', '10%'], ['Kitchen pendant', 'Off'], ['Bedroom', 'Off']] },
    evening: { name: 'Evening', icon: 'moon', desc: 'Soft living room, a warm glow in the bedroom', k: '2200 K', when: 'Daily · at sunset 16:38', tone: '#FFA25C',
      changes: [['Living ceiling', '35% · 2700 K'], ['Floor lamp', '40%'], ['Bedside strip', '60% · 2200 K'], ['Kitchen pendant', '25%']] },
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ——— the plan, drawn once per screen ———
  // Home keeps room above the flat for the porch; Event details: the hall, the front door and the porch outside it
  const VIEWBOX = { home: '0 -36 640 456', event: '292 -38 158 128' };
  const plan = (key) => {
    const room = r => `<g class="vh-room" data-room="${r.id}">
      <rect class="vh-floor" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>
      <text class="vh-rname" x="${r.x + 14}" y="${r.y + 24}">${r.name}</text>
      <text class="vh-rsub" x="${r.x + 14}" y="${r.y + 40}">${r.temp}</text></g>`;
    const clip = r => `<clipPath id="vh-c-${key}-${r.id}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></clipPath>`;
    const glow = (id, room, cx, cy, r, g) => `<circle class="vh-l" data-l="${id}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#vh-g-${key}-${g})" clip-path="url(#vh-c-${key}-${room})"/>`;
    const dev = (d, i) => `<g class="vh-dev${d.online ? '' : ' is-off'}" data-dev="${d.id}" style="--i:${i}" transform="translate(${d.x} ${d.y})"><circle class="vh-dev-ring" r="12"/><g transform="translate(-7 -7) scale(.5833)" class="vh-dev-ico">${svg(P[d.icon], { s: 24, w: 2 }).replace(/<\/?svg[^>]*>/g, '')}</g></g>`;
    const grad = (id, c, a) => `<radialGradient id="vh-g-${key}-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".32" stop-color="${c}" stop-opacity="${a * .72}"/><stop offset=".68" stop-color="${c}" stop-opacity="${a * .26}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    const icon = (k, s = 24) => svg(P[k], { s, w: 2 }).replace(/<\/?svg[^>]*>/g, '');
    return `<svg class="vh-plan-svg" viewBox="${VIEWBOX[key] || '0 0 640 420'}" role="img" aria-label="Floor plan of Maple House">
      <defs>
        ${ROOMS.map(clip).join('')}
        ${grad('warm', '#FFC27A', .95)}${grad('soft', '#FFAD66', .85)}${grad('cool', '#E4EEFF', .74)}${grad('bath', '#CFE6FF', .55)}${grad('porch', '#FFC27A', .8)}
      </defs>
      <g class="vh-rooms">${ROOMS.map(room).join('')}</g>
      <g class="vh-lights">
        ${glow('bed-ceil', 'bedroom', 163, 120, 175, 'cool')}
        <ellipse class="vh-l" data-l="bed-strip" cx="166" cy="40" rx="160" ry="92" fill="url(#vh-g-${key}-soft)" clip-path="url(#vh-c-${key}-bedroom)"/>
        ${glow('strip-core', 'bedroom', 250, 66, 96, 'warm')}
        ${glow('hall', 'hall', 368, 83, 95, 'cool')}
        ${glow('kitchen', 'kitchen', 525, 92, 140, 'warm')}
        ${glow('bath', 'bath', 86, 314, 115, 'bath')}
        ${glow('study', 'study', 233, 314, 125, 'cool')}
        ${glow('living-ceil', 'living', 467, 277, 200, 'cool')}
        ${glow('living-soft', 'living', 450, 300, 240, 'soft')}
        ${glow('living-lamp', 'living', 580, 368, 165, 'warm')}
        ${glow('living-lamp-core', 'living', 584, 372, 78, 'warm')}
      </g>
      <g class="vh-furn">
        <rect x="326" y="196" width="44" height="152" rx="9"/><rect x="326" y="196" width="12" height="152" rx="5"/>
        <rect x="392" y="238" width="62" height="74" rx="7"/><rect x="380" y="214" width="156" height="148" rx="3" class="vh-rug"/>
        <rect x="546" y="326" width="54" height="52" rx="12"/><rect x="546" y="326" width="54" height="12" rx="6"/>
        <circle cx="562" cy="196" r="22"/><circle cx="532" cy="196" r="6"/><circle cx="592" cy="196" r="6"/><circle cx="562" cy="166" r="6"/>
        <rect x="440" y="24" width="174" height="26" rx="3"/><rect x="480" y="82" width="92" height="34" rx="5"/>
        <rect x="318" y="96" width="14" height="44" rx="3"/>
        <rect x="96" y="28" width="140" height="150" rx="7"/><rect x="106" y="36" width="56" height="26" rx="6"/><rect x="170" y="36" width="56" height="26" rx="6"/><path d="M96 92h140"/>
        <rect x="70" y="32" width="22" height="22" rx="3"/><rect x="240" y="32" width="22" height="22" rx="3"/><rect x="120" y="198" width="170" height="18" rx="3"/>
        <rect x="178" y="372" width="112" height="24" rx="3"/><circle cx="232" cy="352" r="10"/><rect x="164" y="234" width="10" height="92" rx="2"/>
        <rect x="26" y="298" width="52" height="96" rx="16"/><rect x="104" y="234" width="40" height="22" rx="6"/><ellipse cx="128" cy="374" rx="12" ry="15"/>
      </g>
      <g class="vh-walls">
        <path d="M16 16H345M390 16H624V214M624 346V404H16V16"/>
        <path d="M310 16V108M310 140V250M310 282V404M426 16V150M310 150H338M382 150H468M566 150H624M16 224H58M96 224H310M156 224V404"/>
        <path class="vh-door" d="M345 16a45 45 0 0 0 45 45"/>
      </g>
      <g class="vh-win"><rect x="470" y="12" width="122" height="8" rx="2"/><rect x="12" y="50" width="8" height="128" rx="2"/><rect x="190" y="400" width="92" height="8" rx="2"/><rect x="619" y="210" width="10" height="140" rx="2"/></g>
      <g class="vh-cammark" transform="translate(604 170)"><rect x="-13" y="-11" width="26" height="22" rx="7"/><g transform="translate(-7 -7) scale(.5833)">${icon('cam')}</g></g>
      <g class="vh-devs">${DEVICES.map(dev).join('')}</g>
      <g class="vh-porch" aria-hidden="true">
        <circle class="vh-porch-glow" cx="352" cy="-4" r="46" fill="url(#vh-g-${key}-porch)"/>
        <rect class="vh-mat" x="349" y="-8" width="38" height="19" rx="2.5"/>
        <rect class="vh-parcel" x="360" y="-5" width="17" height="12" rx="1.5"/>
      </g>
      <g class="vh-doormark" transform="translate(328 0)">
        <circle class="vh-doormark-pulse" r="15"/><circle class="vh-doormark-ring" r="11"/>
        <g transform="translate(-6.5 -6.5) scale(.5417)">${icon('cam')}</g>
      </g>
      ${key === 'home' ? `<g class="vh-dchip" transform="translate(396 -31)"><rect width="180" height="26" rx="13"/><text x="13" y="17.5"><tspan class="vh-dchip-k">Front door</tspan> <tspan class="vh-dchip-v">Package · 19:04</tspan></text></g>` : ''}
    </svg>`;
  };

  const img = (el, f, alt = '') => `<img class="${el}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  const pic = (who, cls = 'vh-ava') => img(cls, A + PEOPLE[who].pic, PEOPLE[who].name);
  let A = 'assets/';
  const nightIcon = k => PEOPLE[k] ? pic(k) : `<span class="vh-dl-i">${svg(P[k], { s: 14 })}</span>`;

  // ——— screens ———
  const side = () => `<aside class="vh-side">
    <div class="vh-brand"><span class="vh-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Home</i></span></div>
    <nav class="vh-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vh-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'cameras' ? `<em>${CAMS.length}</em>` : ''}</button>`).join('')}</nav>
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
    <span class="vh-status"><i></i>All good · <b>${ONLINE}</b> of ${DEVICES.length} online · ${CAMS.length} cameras</span>
    <label class="vh-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search devices and rooms" aria-label="Search devices and rooms"></label>
    <span class="vh-chip">${svg(P.moon, { s: 16 })}4° · Clear</span>
    <span class="vh-time">Thu, Dec 3 · 19:12</span>
    <button class="vh-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vh-me">${pic('nora')}<span><b>Nora Lind</b><i>Owner</i></span></span>
  </header>`;

  const home = () => `<section class="vh-view" data-v="home" aria-label="Home">
    <div class="vh-card vh-plancard">
      <div class="vh-ch"><div><h2>Floor plan</h2><p>Live · Evening scene since 16:38</p></div>
        <span class="vh-count"><b>${ONLINE}</b> devices online</span>
        <span class="vh-legend"><i class="lg-on"></i>On <i class="lg-dev"></i>Idle <i class="lg-off"></i>Offline</span></div>
      <div class="vh-plan" data-plan="home" data-light="evening"></div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-doorcard">
        <div class="vh-doorshot">${img('vh-cam', A + CAMS[0].pic, 'Front door camera: a parcel on the mat')}<span class="vh-live"><i></i>Live · 19:12</span><span class="vh-cam-plan">${svg(P.cam, { s: 14 })}Cam ${CAMS[0].no} · on plan</span></div>
        <div class="vh-doorev"><span class="vh-tile-i">${svg(P.box, { s: 18 })}</span><span><b>Package detected · 19:04</b><i>Front door · left on the mat</i></span><button class="vh-btn" data-play>${svg(P.play, { s: 13, w: 2 })}Play event</button></div>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p>${ONLINE} of ${DEVICES.length} online · ${ON_NOW.length} on now</p></div><button class="vh-ghost" data-go="scenes">${svg(P.scenes, { s: 14 })}Scenes</button></div>
        <ul class="vh-devlist">${DEVICES.map(d => `<li class="${d.online ? (ON_NOW.includes(d.id) ? 'is-on' : '') : 'is-off'}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${roomOf(d)}</i><em>${NOW_STATE[d.id]}</em></li>`).join('')}</ul>
      </div>
      <div class="vh-card vh-climate">
        <div class="vh-ch"><div><h2>Climate</h2><p>Heating · eco schedule</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span></div>
        <div class="vh-clim"><div class="vh-big">21.5<sup>°</sup><i>Indoor · 20° from 23:00</i></div>
          <dl><div><dt>${svg(P.drop, { s: 14 })}Humidity</dt><dd>46%</dd></div><div><dt>${svg(P.cloud, { s: 14 })}Outside</dt><dd>4°</dd></div><div><dt>${svg(P.leaf, { s: 14 })}PM2.5</dt><dd>7</dd></div></dl></div>
      </div>
    </div>
    <div class="vh-row3">
      <div class="vh-card vh-today"><div class="vh-ch"><div><h2>Today</h2><p>Since 00:00</p></div></div>
        <div class="vh-today-n"><span><b>4.6 h</b><i>lights on</i></span><span><b>6.2 kWh</b><i>used</i></span></div>
        <div class="vh-bars">${[1, 1, 1, 1, 1, 2, 5, 8, 6, 3, 3, 2, 4, 3, 2, 3, 4, 7, 6, 5].map((v, i) => `<span style="--v:${v / 8}"${i === 19 ? ' class="is-now"' : ''}></span>`).join('')}</div>
        <div class="vh-axis"><span>00</span><span>06</span><span>12</span><span>Now</span></div></div>
      <div class="vh-card vh-camcard">${img('vh-cam', A + CAMS[1].pic, 'Living room camera')}<span class="vh-live"><i></i>Live</span><div class="vh-cam-cap"><b>Living room</b><i>19:12:07 · floor lamp at 40%</i></div><span class="vh-cam-plan">${svg(P.cam, { s: 14 })}Cam ${CAMS[1].no} · on plan</span></div>
      <div class="vh-card vh-who"><div class="vh-ch"><div><h2>Who's home</h2><p>1 of 2 at home</p></div></div>
        <ul><li>${pic('nora')}<span><b>Nora</b><i>Since 17:52</i></span><em class="is-home">Home</em></li><li>${pic('theo')}<span><b>Theo</b><i>Since 12:10</i></span><em>Away</em></li></ul></div>
    </div>
  </section>`;

  const crumbs = (...path) => `<nav class="vh-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const meta = rows => `<dl class="vh-gmeta">${rows.map(([i, t, v]) => `<div><dt>${svg(P[i], { s: 14 })}${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const frames = cls => CLIP.shots.map(([f], i) => img(cls, A + f, i ? '' : 'Front door, 19:04')).join('');

  const cameras = () => `<section class="vh-view" data-v="cameras" aria-label="Cameras">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['cameras', 'Cameras'])}<div><h1>Cameras</h1><p>${CAMS.length} cameras · record on motion · clips kept 7 days</p></div><span class="vh-count"><b>${CAMS.length}</b> online</span></div>
    <div class="vh-col vh-camlist">
      ${CAMS.map((c, i) => `<div class="vh-card vh-camitem${i ? '' : ' is-sel'}"><div class="vh-camthumb">${img('vh-cam', A + c.pic, c.name + ' camera')}<span class="vh-live"><i></i>Live</span></div><b>${c.name}</b><i>Cam ${c.no} · ${c.where}</i><em>${c.note}</em></div>`).join('')}
      <div class="vh-card vh-recset"><div class="vh-ch"><div><h2>Recording</h2><p>Front door · Cam 2</p></div></div>
        ${meta([['walk', 'Motion zone', 'Porch and mat'], ['box', 'Package alerts', 'On'], ['hd', 'Quality', '1080p · shots on motion'], ['disk', 'Storage', '41 of 64 GB']])}</div>
    </div>
    <div class="vh-card vh-player">
      <div class="vh-screen" data-rec>${frames('vh-frame')}
        <span class="vh-replay"><i></i>Replay · 19:04</span><span class="vh-camname">${svg(P.cam, { s: 14 })}Front door · Cam ${CAMS[0].no}</span>
        <div class="vh-ctrl"><span class="vh-pbtn" data-pbtn>${svg(P.pause, { s: 15, w: 2.4 })}</span><b class="vh-tc" data-tc>${stamp(CLIP.start, 1)}</b>
          <div class="vh-track"><span class="vh-frag" style="left:${pct(CLIP.start)};width:calc(${pct(CLIP.start + CLIP.len)} - ${pct(CLIP.start)})"></span><span class="vh-fill" data-fill style="left:${pct(CLIP.start)}"></span><span class="vh-head" data-head style="left:${pct(CLIP.start)}"></span>
            <span class="vh-tick" style="left:0">${stamp(TRACK[0])}</span><span class="vh-tick is-ev" style="left:${pct(CLIP.start)}">19:04 · Package</span><span class="vh-tick" style="left:100%">${stamp(TRACK[1])}</span></div>
          <span class="vh-dur" data-dur>0.0 / ${CLIP.len} s</span></div>
      </div>
    </div>
    <div class="vh-row2">
      <div class="vh-card vh-night"><div class="vh-ch"><div><h2>Tonight · Front door</h2><p>17:00 – now · ${NIGHT.length - 1} events since 17:00</p></div><span class="vh-legend"><i class="lg-on"></i>Package <i class="lg-dev"></i>Motion</span></div>
        <div class="vh-nt"><div class="vh-nt-line"></div>${NIGHT.filter(n => n[4] >= 0).map(([t, w, , k, m]) => `<span class="vh-nt-ev${k === 'box' ? ' is-sel' : ''}" style="left:${(m / NOW_MIN * 100).toFixed(2)}%"><i></i><b>${t}</b><em>${w.split(' ')[0]}</em></span>`).join('')}
          <span class="vh-nt-ax" style="left:0">17:00</span><span class="vh-nt-ax" style="left:${(60 / NOW_MIN * 100).toFixed(2)}%">18:00</span><span class="vh-nt-ax is-now" style="left:100%">Now</span></div></div>
      <div class="vh-card vh-evcard"><div class="vh-ch"><span class="vh-tile-i">${svg(P.box, { s: 18 })}</span><div><h2>Package detected</h2><p>${stamp(CLIP.start)} · Front door · ${CLIP.len} s clip</p></div></div>
        <div class="vh-applyrow"><button class="vh-ghost" data-play>${svg(P.replay, { s: 14 })}Replay</button><button class="vh-btn" data-go="event" data-details disabled>Event details</button></div></div>
    </div>
  </section>`;

  const event = () => `<section class="vh-view" data-v="event" aria-label="Event details">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['cameras', 'Cameras'], ['event', 'Event details'])}<div><h1>Package detected · 19:04</h1><p>Front door · Thu, Dec 3 · ${stamp(CLIP.start, 1)} – ${stamp(CLIP.start + CLIP.len, 1)} · seen by Cam ${CAMS[0].no}</p></div><span class="vh-pill">${svg(P.check, { s: 13 })}On the mat</span></div>
    <div class="vh-card vh-still">
      <div class="vh-stillshot">${img('vh-frame', A + STILL.pic, 'The parcel on the mat at the front door, 19:04:07')}<span class="vh-dbox" style="left:${STILL.box[0]}%;top:${STILL.box[1]}%;width:${STILL.box[2]}%;height:${STILL.box[3]}%"><em>Package</em></span><span class="vh-replay is-still"><i></i>Still · ${stamp(CLIP.start + CLIP.len, 1)}</span></div>
      <div class="vh-strip"><p class="vh-side-h">The clip, shot by shot</p><ol>${CLIP.shots.map(([f, at], i) => `<li${i === CLIP.shots.length - 1 ? ' class="is-sel"' : ''}>${img('vh-sframe', A + f)}<b>${at.toFixed(1)} s</b></li>`).join('')}</ol></div>
      <div class="vh-stillmeta"><span>${svg(P.disk, { s: 14 })}Clip saved · kept until Thu, Dec 10</span><span>${svg(P.hd, { s: 14 })}1080p · ${CLIP.shots.length} shots in ${CLIP.len} s</span><span>${svg(P.bell, { s: 14 })}Nora notified at 19:04</span></div>
    </div>
    <div class="vh-card vh-gpanel vh-evpanel">
      <div class="vh-ch"><span class="vh-tile-i">${svg(P.cam, { s: 18 })}</span><div><h2>Front door</h2><p>Cam ${CAMS[0].no} · ${CAMS[0].where}</p></div>${pic('nora')}</div>
      <div class="vh-rstats">${[['clock', `${CLIP.len} s`, 'Clip'], ['box', '19:04:06', 'Set down'], ['walk', '11 s', 'On the porch'], ['lock', 'Locked', 'Front door']].map(([i, v, l]) => `<span>${svg(P[i], { s: 15 })}<b>${v}</b><i>${l}</i></span>`).join('')}</div>
      <div class="vh-evmap"><p class="vh-side-h">${svg(P.pin, { s: 13 })}On the plan · Hall, front door</p><div class="vh-plan" data-plan="event" data-light="evening"></div></div>
      <div class="vh-near"><p class="vh-side-h">Around this event</p><ul>${NIGHT.map(([t, w, d, k], i) => `<li${i ? '' : ' class="is-sel"'}>${nightIcon(k)}<span><b>${w}</b><i>${d}</i></span><em>${t}</em></li>`).join('')}</ul></div>
      <div class="vh-apply"><button class="vh-ghost">${svg(P.down, { s: 14 })}Save clip</button><button class="vh-ghost">${svg(P.check, { s: 14 })}Mark as collected</button></div>
    </div>
  </section>`;

  const scenes = () => `<section class="vh-view" data-v="scenes" aria-label="Scenes">
    <div class="vh-vh"><div><h1>Scenes</h1><p>Preview a scene on the plan before you apply it</p></div><button class="vh-ghost">${svg(P.plus, { s: 15 })}New scene</button></div>
    <div class="vh-presets">${Object.entries(SCENES).map(([id, s]) => `<button class="vh-preset" data-scene="${id}" aria-pressed="false" style="--tone:${s.tone}">
      <span class="vh-preset-i">${svg(P[s.icon], { s: 20 })}</span><span class="vh-preset-t"><b>${s.name}</b><i>${s.desc}</i></span>
      <span class="vh-preset-m"><span>${svg(P.clock, { s: 13 })}${s.when}</span><span><i class="vh-k"></i>${s.k}</span></span><span class="vh-preset-on">${id === 'evening' ? 'On now' : 'Previewing'}</span></button>`).join('')}
      <div class="vh-card vh-more"><p class="vh-side-h">More scenes</p>${[['moon', 'Good night', 'All off · 23:30'], ['door', 'Away', 'Lights off, heating eco'], ['cam', 'Movie', 'Living room 15%']].map(([i, n, d]) => `<button class="vh-more-b">${svg(P[i], { s: 15 })}<b>${n}</b><i>${d}</i></button>`).join('')}</div>
      <div class="vh-card vh-sched">${svg(P.clock, { s: 16 })}<span><b>Next: Good night at 23:30</b><i>Evening on since sunset · Nora's schedule</i></span>${pic('nora')}</div>
    </div>
    <div class="vh-card vh-plancard is-scenes">
      <div class="vh-ch"><div><h2>Maple House</h2><p data-scene-desc></p></div><span class="vh-preview">Preview</span></div>
      <div class="vh-plan" data-plan="scenes" data-light="evening"></div>
      <div class="vh-changes"><p class="vh-side-h">What changes</p><ul data-scene-list></ul><div class="vh-apply"><button class="vh-btn">Apply now</button><button class="vh-ghost">Edit</button></div></div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'home-bg.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${cameras()}${event()}${scenes()}</div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    const st = { view: 'home', scene: 'evening', clip: null };
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { e.textContent = v; });

    const scene = (id) => {
      st.scene = id;
      root.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scene === id)));
      root.querySelector('[data-plan="scenes"]').dataset.light = id;
      root.querySelector('[data-scene-desc]').textContent = `${SCENES[id].name} · ${SCENES[id].desc}`;
      root.querySelector('[data-scene-list]').innerHTML = SCENES[id].changes.map(([n, v]) => `<li><span>${n}</span><b>${v}</b></li>`).join('');
    };
    // the clip at t ms (null: stopped at its first frame); the frame, the timecode, the playhead and the button read one clock
    const shots = [...root.querySelectorAll('[data-rec] .vh-frame')];
    const replay = (t) => {
      st.clip = t;
      const k = t === null ? 0 : Math.min(1, Math.max(0, t / CLIP.ms)), done = k >= 1;
      const i = CLIP.shots.filter(([, at]) => at * 1000 <= CLIP.ms * k).length - 1;   // the shot on screen: a cut, no blend
      shots.forEach((s, j) => { s.style.opacity = j <= i ? 1 : 0; });
      const sec = CLIP.start + CLIP.len * k;
      put('[data-tc]', stamp(sec, 1));
      put('[data-dur]', `${(CLIP.len * k).toFixed(1)} / ${CLIP.len} s`);
      root.querySelector('[data-head]').style.left = pct(sec);
      root.querySelector('[data-fill]').style.width = `calc(${pct(sec)} - ${pct(CLIP.start)})`;
      root.classList.toggle('is-playing', t !== null && !done); root.classList.toggle('is-played', done);
      root.querySelector('[data-pbtn]').innerHTML = svg(P[t !== null && !done ? 'pause' : 'play'], { s: 15, w: 2.4 });
      root.querySelector('[data-details]').disabled = !done;
    };
    let raf = 0;
    // Play event: the clip waits CLIP.wait for the screen, then plays once in real time and holds its last frame
    const play = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now() + CLIP.wait;
      const tick = () => { const t = performance.now() - t0; replay(Math.max(0, t)); if (t < CLIP.ms) raf = requestAnimationFrame(tick); };
      replay(0); raf = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(raf); replay(null); };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.09 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      if (v !== 'cameras' && v !== 'event' && st.clip !== null) stop();   // the clip lives on Cameras and its event: Home stops it
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1200);   // the view leaves its animation layer once it and the reel camera have settled
      }
      const nav = v === 'event' ? 'cameras' : v;   // Event details sits under Cameras
      root.querySelectorAll('.vh-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === nav ? 'page' : 'false'));
    };
    // the devices on the Home plan light up one by one, then the front door marker
    const intro = (delay = 0) => root.querySelectorAll('[data-plan="home"] :is(.vh-dev:not(.is-off), .vh-doormark)').forEach((d, i) => later(() => {
      d.classList.remove('is-ping'); void d.getBBox(); d.classList.add('is-ping'); later(() => d.classList.remove('is-ping'), 620);
    }, delay + i * 150));
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter, .is-ping').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-ping'));
      scene('evening'); stop(); go('home', false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-play]')) { if (st.view !== 'cameras') go('cameras'); return play(); }
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const s = e.target.closest('[data-scene]'); if (s) return scene(s.dataset.scene);
    });

    root.querySelectorAll('.vh-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vh = { go, scene, intro, replay, play, stop, reset, state: st, clip: { ...CLIP } };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
