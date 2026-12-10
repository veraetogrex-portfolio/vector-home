// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Thu, Dec 10, 19:40.
// One listening session for every screen: Late Coffee by Milo Parks (3:42) plays on one speaker at a time.
// Home: the floor plan marks the three speakers; the playing one carries the small cover and moving level bars.
// Move to Kitchen sends the cover across the plan to the kitchen speaker in one motion; the kitchen marker answers
// when the cover lands. Audio: every room with its speaker, status and volume, the mini player at the bottom.
// Now playing: the big cover, progress, the queue and Output — moving the session keeps the track, the position and
// the queue; each speaker plays at its own saved volume. Every count is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    audio: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7.5" r=".9"/>',
    scenes: '<circle cx="9" cy="10" r="4"/><path d="M15.5 6.5a5 5 0 1 1-3.7 8.6"/><path d="M9 3V2M3 10H2M4.5 5.5 4 5M13.5 5.5 14 5"/>',
    blinds: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 7h16M4 10.5h16M4 14h16M12 14v7"/>',
    lamp: '<path d="M8 3h8l3 7H5z"/><path d="M12 10v10M8 21h8"/>',
    purifier: '<rect x="6" y="3" width="12" height="18" rx="4"/><circle cx="12" cy="9" r="2.5"/><path d="M9.5 15h5M9.5 17.5h5"/>',
    pendant: '<path d="M12 2v6"/><path d="M5 15a7 7 0 0 1 14 0z"/><path d="M10 18.5a2 2 0 0 0 4 0"/>',
    thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
    strip: '<path d="M3 15h18M5 15v4M19 15v4"/><path d="M6 11c2-2 10-2 12 0" stroke-dasharray="1.5 2.5"/>',
    desk: '<path d="M7 20h10M12 20V12l5-5"/><path d="m15 5 4 4"/><path d="m14.5 9.5-3 3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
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
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    prev: '<path d="M19 5.5 9.5 12l9.5 6.5zM6 5v14"/>',
    next: '<path d="M5 5.5 14.5 12 5 18.5zM18 5v14"/>',
    shuffle: '<path d="M3 7h3.5l9 10H21M3 17h3.5l3-3.4M14.5 10.4 15.5 7H21M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    repeat: '<path d="m17 2 3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="m7 22-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    vol: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M9 16a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".9"/>',
    list: '<path d="M4 6h12M4 11h12M4 16h7M17 13v7M14 16.5h6"/>',
    note: '<path d="M9 18V5.5l11-2.5v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    move: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  };
  const NAV = [['home', 'Home'], ['audio', 'Audio'], ['scenes', 'Scenes']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // the flat: 640 × 420 plan units; the kitchen sits right above the living room
  const ROOMS = [
    { id: 'bedroom', name: 'Bedroom', x: 16, y: 16, w: 294, h: 208, temp: '20.4°' },
    { id: 'hall', name: 'Hall', x: 310, y: 16, w: 116, h: 134, temp: '20.8°' },
    { id: 'kitchen', name: 'Kitchen', x: 426, y: 16, w: 198, h: 134, temp: '22.1°' },
    { id: 'bath', name: 'Bath', x: 16, y: 224, w: 140, h: 180, temp: '23.0°' },
    { id: 'study', name: 'Study', x: 156, y: 224, w: 154, h: 180, temp: '19.6°' },
    { id: 'living', name: 'Living room', x: 310, y: 150, w: 314, h: 254, temp: '21.5°' },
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
  // what each device is doing now, 19:40: the Evening scene has been on since sunset
  const NOW_STATE = { blinds: 'Closed', lamp: 'On · 40%', purifier: 'Auto · 1', pendant: 'On · 70%', thermo: 'Holding 21.5°', strip: 'On · 60%', desk: 'Offline since 17:32', lock: 'Locked' };
  const ON_NOW = ['lamp', 'pendant', 'strip'];
  const roomOf = d => ROOMS.find(r => r.id === d.room).name;

  // the speakers: every one keeps its own saved volume; the session plays on one at a time
  const SPEAKERS = [
    { id: 'living', name: 'Living Room Speaker', label: 'Living Room', where: 'By the TV', model: 'VECTOR One', vol: 35, x: 470, y: 372, pic: 'living.jpg', focus: '100% 50%', today: '1 h 05 min played', last: 'Last played 19:21 · Late Coffee' },
    { id: 'kitchen', name: 'Kitchen Speaker', label: 'Kitchen', where: 'Window counter', model: 'VECTOR One Mini', vol: 26, x: 600, y: 128, pic: 'kitchen.jpg', focus: '0% 50%', today: '27 min played', last: 'Last played 08:05 · News' },
    { id: 'bedroom', name: 'Bedroom Speaker', label: 'Bedroom', where: 'On the dresser', model: 'VECTOR One Mini', vol: 20, x: 210, y: 196, last: 'Last played Tue · Sleep sounds' },
  ];
  const SP = Object.fromEntries(SPEAKERS.map(s => [s.id, s]));
  const OUTPUTS = ['kitchen', 'living'];   // Output on Now playing: the two open-plan rooms, the bedroom stays in Audio
  const ONLINE = DEVICES.filter(d => d.online).length + SPEAKERS.length;
  const ALL = DEVICES.length + SPEAKERS.length;

  // the session: the track, where it is at the start, the queue after it
  const TRACK = { title: 'Late Coffee', artist: 'Milo Parks', album: 'Late Coffee · single · 2026', len: 222, cover: 'cover-late.jpg' };
  const POS0 = 72;   // 1:12 into the track on the first frame
  const QUEUE = [
    { title: 'Window Seat', artist: 'Milo Parks', len: '3:15', cover: 'q-window.jpg' },
    { title: 'Still Water', artist: 'Ana Vey', len: '4:02', cover: 'q-water.jpg' },
    { title: 'Last Tram Home', artist: 'The Lindens', len: '2:58', cover: 'q-tram.jpg' },
  ];
  const LYRICS = ['Steam on the window, the street lights low', 'I keep the kettle warm till you get home', 'Late coffee, slow songs, nowhere to go'];   // fictional lines of the fictional single
  const TONIGHT = [['19:21', 'Late Coffee session started', 'Living Room · 35%'], ['18:52', 'Dinner at home', 'Queue saved by Nora'], ['08:05', 'Morning news', 'Kitchen · 26%']];
  // cover art: square photos, the session's cover reads from 36 px on the plan to 404 px on Now playing
  const cover = (f, cls = 'vh-cover') => `<span class="${cls}">${img('vh-cover-img', A + f)}</span>`;

  const SCENES = {
    daylight: { name: 'Daylight', icon: 'sun', desc: 'Even, cool light in every room', k: '4800 K', when: 'Weekdays · 8:00', tone: '#DCE9FF',
      changes: [['Living ceiling', '70% · 4800 K'], ['Kitchen pendant', '70%'], ['Bedroom ceiling', '60%'], ['Hall & study', '50%']] },
    reading: { name: 'Reading', icon: 'book', desc: 'A warm pool at the armchair, the rest dim', k: '2700 K', when: 'Manual', tone: '#FFC979',
      changes: [['Floor lamp', '80% · 2700 K'], ['Living ceiling', '10%'], ['Kitchen pendant', 'Off'], ['Bedroom', 'Off']] },
    evening: { name: 'Evening', icon: 'moon', desc: 'Soft living room, a warm glow in the bedroom', k: '2200 K', when: 'Daily · at sunset 16:36', tone: '#FFA25C',
      changes: [['Living ceiling', '35% · 2700 K'], ['Floor lamp', '40%'], ['Bedside strip', '60% · 2200 K'], ['Kitchen pendant', '70%']] },
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const bars = (room, cls = 'vh-bars') => `<span class="${cls}" data-bars="${room}" aria-hidden="true"><i></i><i></i><i></i></span>`;

  // ——— the plan, drawn once per screen ———
  // the cover sits above its speaker: [x, y] of its top left corner, 36 × 36 plan units
  const ANCHOR = id => [SP[id].x - 18, SP[id].y - 62];
  const plan = (key) => {
    const room = r => `<g class="vh-room" data-room="${r.id}">
      <rect class="vh-floor" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>
      <text class="vh-rname" x="${r.x + 14}" y="${r.y + 24}">${r.name}</text>
      <text class="vh-rsub" x="${r.x + 14}" y="${r.y + 40}">${r.temp}</text></g>`;
    const clip = r => `<clipPath id="vh-c-${key}-${r.id}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></clipPath>`;
    const glow = (id, room, cx, cy, r, g) => `<circle class="vh-l" data-l="${id}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#vh-g-${key}-${g})" clip-path="url(#vh-c-${key}-${room})"/>`;
    const icon = (k, s = 24) => svg(P[k], { s, w: 2 }).replace(/<\/?svg[^>]*>/g, '');
    const dev = (d, i) => `<g class="vh-dev${d.online ? '' : ' is-off'}" data-dev="${d.id}" style="--i:${i}" transform="translate(${d.x} ${d.y})"><circle class="vh-dev-ring" r="12"/><g transform="translate(-7 -7) scale(.5833)" class="vh-dev-ico">${icon(d.icon)}</g></g>`;
    const grad = (id, c, a) => `<radialGradient id="vh-g-${key}-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".32" stop-color="${c}" stop-opacity="${a * .72}"/><stop offset=".68" stop-color="${c}" stop-opacity="${a * .26}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    // a speaker: its own squared marker, the status pill on its left with three level bars
    const sp = s => `<g class="vh-sp" data-sp="${s.id}" transform="translate(${s.x} ${s.y}) scale(1.25)">
      <circle class="vh-sp-halo" r="21"/><rect class="vh-sp-ring" x="-11" y="-13" width="22" height="26" rx="7"/><g transform="translate(-7 -7) scale(.5833)" class="vh-sp-ico">${icon('audio')}</g>
      <g class="vh-sp-pill" transform="translate(-92 -10)"><rect width="76" height="20" rx="10"/>
        <g class="vh-sp-bars" data-bars="${s.id}"><rect x="9" y="4.5" width="2.8" height="11" rx="1.2"/><rect x="14" y="4.5" width="2.8" height="11" rx="1.2"/><rect x="19" y="4.5" width="2.8" height="11" rx="1.2"/></g>
        <text x="28" y="14" data-short="${s.id}">Ready</text></g></g>`;
    return `<svg class="vh-plan-svg" viewBox="0 0 640 420" role="img" aria-label="Floor plan of Maple House with three speakers">
      <defs>
        ${ROOMS.map(clip).join('')}<clipPath id="vh-cc-${key}"><rect width="36" height="36" rx="5"/></clipPath>
        ${grad('warm', '#FFC27A', .95)}${grad('soft', '#FFAD66', .85)}${grad('cool', '#E4EEFF', .74)}${grad('bath', '#CFE6FF', .55)}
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
      <path class="vh-trail" d="M0 0"/>
      <g class="vh-sps">${SPEAKERS.map(sp).join('')}</g>
      <g class="vh-spcover" style="transform:translate(${ANCHOR('living').map(v => v + 'px').join(',')})"><g class="vh-spcover-in"><rect class="vh-spcover-sh" x="-2" y="-1" width="40" height="40" rx="7"/><image href="${esc(A + TRACK.cover)}" width="36" height="36" preserveAspectRatio="xMidYMid slice" clip-path="url(#vh-cc-${key})"/><rect class="vh-spcover-rim" width="36" height="36" rx="5"/></g></g>
    </svg>`;
  };

  const img = (el, f, alt = '') => `<img class="${el}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  const pic = (who, cls = 'vh-ava') => img(cls, A + PEOPLE[who].pic, PEOPLE[who].name);
  let A = 'assets/';

  // ——— screens ———
  const side = () => `<aside class="vh-side">
    <div class="vh-brand"><span class="vh-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Home</i></span></div>
    <nav class="vh-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vh-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'audio' ? `<em>${SPEAKERS.length}</em>` : ''}</button>`).join('')}</nav>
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
    <span class="vh-status"><i></i>All good · <b>${ONLINE}</b> of ${ALL} online · ${SPEAKERS.length} speakers</span>
    <label class="vh-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search devices and rooms" aria-label="Search devices and rooms"></label>
    <span class="vh-chip">${svg(P.moon, { s: 16 })}3° · Clear</span>
    <span class="vh-time">Thu, Dec 10 · 19:40</span>
    <button class="vh-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vh-me">${pic('nora')}<span><b>Nora Lind</b><i>Owner</i></span></span>
  </header>`;

  const home = () => `<section class="vh-view" data-v="home" aria-label="Home">
    <div class="vh-card vh-plancard">
      <div class="vh-ch"><div><h2>Floor plan</h2><p>Live · Evening scene since 16:36</p></div>
        <span class="vh-count"><b>${ONLINE}</b> devices online</span>
        <span class="vh-legend"><i class="lg-on"></i>On <i class="lg-sp"></i>Speaker <i class="lg-off"></i>Offline</span></div>
      <div class="vh-plan" data-plan="home" data-light="evening"></div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-npcard">
        <div class="vh-ch"><div><h2>Now playing</h2><p>Maple House audio · one room at a time</p></div><span class="vh-pill is-sun">${svg(P.audio, { s: 13 })}${SPEAKERS.length} speakers</span></div>
        <div class="vh-np-track">${cover(TRACK.cover)}<span><b>${TRACK.title}</b><i>${TRACK.artist} · ${mmss(TRACK.len)}</i></span></div>
        <div class="vh-np-where">${bars('@')}<span data-where></span><em data-outvol></em></div>
        <button class="vh-btn vh-movebtn" data-move>${svg(P.move, { s: 15, w: 2.2 })}<span data-movelabel></span></button>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p>${DEVICES.filter(d => d.online).length} of ${DEVICES.length} online · ${ON_NOW.length} lights on</p></div><button class="vh-ghost" data-go="scenes">${svg(P.scenes, { s: 14 })}Scenes</button></div>
        <ul class="vh-devlist">${DEVICES.map(d => `<li class="${d.online ? (ON_NOW.includes(d.id) ? 'is-on' : '') : 'is-off'}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${roomOf(d)}</i><em>${NOW_STATE[d.id]}</em></li>`).join('')}</ul>
      </div>
      <div class="vh-card vh-climate">
        <div class="vh-ch"><div><h2>Climate</h2><p>Heating · eco schedule</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span></div>
        <div class="vh-clim"><div class="vh-big">21.5<sup>°</sup><i>Indoor · 20° from 23:00</i></div>
          <dl><div><dt>${svg(P.drop, { s: 14 })}Humidity</dt><dd>46%</dd></div><div><dt>${svg(P.cloud, { s: 14 })}Outside</dt><dd>3°</dd></div><div><dt>${svg(P.leaf, { s: 14 })}PM2.5</dt><dd>7</dd></div></dl></div>
      </div>
    </div>
    <div class="vh-row3">
      <div class="vh-card vh-today"><div class="vh-ch"><div><h2>Today</h2><p>Since 00:00</p></div></div>
        <div class="vh-today-n"><span><b>4.9 h</b><i>lights on</i></span><span><b>1 h 32 m</b><i>music</i></span></div>
        <div class="vh-bars-day">${[1, 1, 1, 1, 1, 2, 5, 8, 6, 3, 3, 2, 4, 3, 2, 3, 4, 7, 6, 5].map((v, i) => `<span style="--v:${v / 8}"${i === 19 ? ' class="is-now"' : ''}></span>`).join('')}</div>
        <div class="vh-axis"><span>00</span><span>06</span><span>12</span><span>Now</span></div></div>
      <div class="vh-card vh-camcard">${img('vh-cam', A + 'living-cam.jpg', 'Living room camera')}<span class="vh-live"><i></i>Live</span><div class="vh-cam-cap"><b>Living room</b><i>19:40:07 · floor lamp at 40%</i></div><span class="vh-cam-plan">${svg(P.cam, { s: 14 })}Cam 1 · on plan</span></div>
      <div class="vh-card vh-who"><div class="vh-ch"><div><h2>Who's home</h2><p>1 of 2 at home</p></div></div>
        <ul><li>${pic('nora')}<span><b>Nora</b><i>Since 17:52</i></span><em class="is-home">Home</em></li><li>${pic('theo')}<span><b>Theo</b><i>Since 12:10</i></span><em>Away</em></li></ul></div>
    </div>
  </section>`;

  const crumbs = (...path) => `<nav class="vh-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const meta = rows => `<dl class="vh-gmeta">${rows.map(([i, t, v]) => `<div><dt>${svg(P[i], { s: 14 })}${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const vol = s => `<span class="vh-vol">${svg(P.vol, { s: 15 })}<span class="vh-vol-t"><i style="width:${s.vol}%"></i></span><b>${s.vol}%</b></span>`;
  // a room card on Audio: the speaker's status follows the session; the button is Open player where the music is, Move here elsewhere
  const roomCard = s => `<div class="vh-card vh-acard" data-sp="${s.id}">
    ${s.pic ? `<div class="vh-ashot"><img class="vh-cam" src="${esc(A + s.pic)}" alt="${esc(s.label)} with the ${esc(s.name)}" style="object-position:${s.focus}" draggable="false"><span class="vh-astat">${bars(s.id)}<span data-st="${s.id}"></span></span>${cover(TRACK.cover, 'vh-cover vh-acover')}</div>` : ''}
    <div class="vh-ch"><span class="vh-tile-i">${svg(P.audio, { s: 18 })}</span><div><h2>${s.label}</h2><p>${s.name} · ${s.where}</p></div>${s.pic ? '' : `<span class="vh-astat is-plain">${bars(s.id)}<span data-st="${s.id}"></span></span>`}</div>
    ${s.pic ? `${vol(s)}${meta([['audio', 'Speaker', s.model], ['wifi', 'Wi-Fi', 'Strong'], ['clock', 'Today', s.today]])}` : `<p class="vh-alast">${s.last}</p>`}
    <div class="vh-apply"><button class="vh-btn" data-go="player">${svg(P.note, { s: 14, w: 2 })}Open player</button><button class="vh-ghost" data-move="${s.id}">${svg(P.move, { s: 14 })}Move here</button></div>
  </div>`;

  const audio = () => `<section class="vh-view" data-v="audio" aria-label="Audio">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['audio', 'Audio'])}<div><h1>Audio</h1><p>${SPEAKERS.length} speakers · the session plays in one room at a time, each at its saved volume</p></div><span class="vh-count"><b>1</b> of ${SPEAKERS.length} playing</span></div>
    ${roomCard(SP.living)}
    ${roomCard(SP.kitchen)}
    <div class="vh-col vh-acol">
      ${roomCard(SP.bedroom)}
      <div class="vh-card vh-tonight"><div class="vh-ch"><div><h2>Tonight</h2><p>Listening in Maple House</p></div></div>
        <div class="vh-rstats"><span>${svg(P.clock, { s: 15 })}<b>19 min</b><i>Played tonight</i></span><span>${svg(P.note, { s: 15 })}<b>6</b><i>Tracks</i></span></div>
        <ul class="vh-hist">${TONIGHT.map(([t, w, d]) => `<li><em>${t}</em><span><b>${w}</b><i>${d}</i></span></li>`).join('')}</ul></div>
    </div>
    <div class="vh-card vh-mini">
      ${cover(TRACK.cover)}<span class="vh-mini-t"><b>${TRACK.title}</b><i>${TRACK.artist}</i></span>
      <span class="vh-mini-c"><button aria-label="Previous">${svg(P.prev, { s: 16 })}</button><button class="vh-pbtn" data-toggle aria-label="Pause"></button><button aria-label="Next">${svg(P.next, { s: 16 })}</button></span>
      <span class="vh-mini-p"><b data-pos></b><span class="vh-ptrack"><i data-prog></i></span><b>${mmss(TRACK.len)}</b></span>
      <span class="vh-mini-o">${bars('@')}<span data-outname></span></span>
    </div>
  </section>`;

  const player = () => `<section class="vh-view" data-v="player" aria-label="Now playing">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['audio', 'Audio'], ['player', 'Now playing'])}<div><h1>Now playing</h1><p>Queue “Dinner at home” · ${QUEUE.length} tracks up next · saved by Nora</p></div><span class="vh-pill is-sun">${bars('@')}<span data-where></span></span></div>
    <div class="vh-card vh-np">
      <div class="vh-np-art">${cover(TRACK.cover, 'vh-cover vh-bigcover')}
        <div class="vh-lyrics"><p class="vh-side-h">${svg(P.note, { s: 13 })}Lyrics</p>${LYRICS.map((l, i) => `<p${i === 1 ? ' class="is-now"' : ''}>${l}</p>`).join('')}</div></div>
      <div class="vh-np-info">
        <div><p class="vh-side-h">${svg(P.note, { s: 13 })}Single · 2026</p>
        <h2>${TRACK.title}</h2><p class="vh-np-by">${TRACK.artist}</p></div>
        <div class="vh-np-prog"><span class="vh-ptrack is-big"><i data-prog></i><b data-head></b></span><span class="vh-np-t"><b data-pos></b><b data-left></b></span></div>
        <div class="vh-np-ctrl"><button aria-label="Shuffle">${svg(P.shuffle, { s: 19 })}</button><button aria-label="Previous">${svg(P.prev, { s: 22 })}</button><button class="vh-pbtn is-big" data-toggle aria-label="Pause"></button><button aria-label="Next">${svg(P.next, { s: 22 })}</button><button class="is-on" aria-label="Repeat one">${svg(P.repeat, { s: 19 })}<i>1</i></button></div>
        <div class="vh-np-vol">${svg(P.vol, { s: 16 })}<span class="vh-vol-t"><i data-volbar></i></span><b data-outvol></b><span data-outroom></span></div>
        <div class="vh-np-next">${cover(QUEUE[0].cover)}<span><i>Up next</i><b>${QUEUE[0].title} · ${QUEUE[0].artist}</b></span><em>${QUEUE[0].len}</em></div>
        ${meta([['list', 'From', 'Dinner at home · Nora'], ['clock', 'Session', 'Since 19:21 · one queue'], ['heart', 'Saved', 'In Evening favourites']])}
      </div>
    </div>
    <div class="vh-col vh-pcol">
      <div class="vh-card vh-output"><div class="vh-ch"><div><h2>Output</h2><p>One room at a time · its own volume</p></div></div>
        <ul class="vh-outs"><li class="vh-out-hl" aria-hidden="true"></li>${OUTPUTS.map(id => `<li class="vh-orow" data-sp="${id}"><span class="vh-tile-i">${svg(P.audio, { s: 17 })}</span><span><b>${SP[id].label}</b><i>${SP[id].model}</i></span>
          <span class="vh-orow-st">${bars(id)}<em data-st="${id}"></em></span><button class="vh-ghost" data-move="${id}">${svg(P.move, { s: 14 })}Move to ${SP[id].label}</button></li>`).join('')}</ul>
        <p class="vh-oother">${svg(P.audio, { s: 14 })}Bedroom · <span data-st="bedroom"></span><button data-go="audio">All rooms</button></p></div>
      <div class="vh-card vh-queue"><div class="vh-ch"><div><h2>Up next</h2><p>${QUEUE.length} tracks · stays the same in every room</p></div></div>
        <ol>${QUEUE.map(q => `<li>${cover(q.cover)}<span><b>${q.title}</b><i>${q.artist}</i></span><em>${q.len}</em></li>`).join('')}</ol>
        <p class="vh-autoplay">${svg(P.repeat, { s: 14 })}After the queue: similar tracks · <b>On</b></p></div>
    </div>
  </section>`;

  const scenes = () => `<section class="vh-view" data-v="scenes" aria-label="Scenes">
    <div class="vh-vh"><div><h1>Scenes</h1><p>Preview a scene on the plan before you apply it</p></div><button class="vh-ghost">${svg(P.plus, { s: 15 })}New scene</button></div>
    <div class="vh-presets">${Object.entries(SCENES).map(([id, s]) => `<button class="vh-preset" data-scene="${id}" aria-pressed="false" style="--tone:${s.tone}">
      <span class="vh-preset-i">${svg(P[s.icon], { s: 20 })}</span><span class="vh-preset-t"><b>${s.name}</b><i>${s.desc}</i></span>
      <span class="vh-preset-m"><span>${svg(P.clock, { s: 13 })}${s.when}</span><span><i class="vh-k"></i>${s.k}</span></span><span class="vh-preset-on">${id === 'evening' ? 'On now' : 'Previewing'}</span></button>`).join('')}
      <div class="vh-card vh-more"><p class="vh-side-h">More scenes</p>${[['moon', 'Good night', 'All off · 23:30'], ['door', 'Away', 'Lights off, heating eco'], ['audio', 'Dinner', 'Kitchen speaker · 26%']].map(([i, n, d]) => `<button class="vh-more-b">${svg(P[i], { s: 15 })}<b>${n}</b><i>${d}</i></button>`).join('')}</div>
      <div class="vh-card vh-sched">${svg(P.clock, { s: 16 })}<span><b>Next: Good night at 23:30</b><i>Evening on since sunset · Nora's schedule</i></span>${pic('nora')}</div>
    </div>
    <div class="vh-card vh-plancard is-scenes">
      <div class="vh-ch"><div><h2>Maple House</h2><p data-scene-desc></p></div><span class="vh-preview">Preview</span></div>
      <div class="vh-plan" data-plan="scenes" data-light="evening"></div>
      <div class="vh-changes"><p class="vh-side-h">What changes</p><ul data-scene-list></ul><div class="vh-apply"><button class="vh-btn">Apply now</button><button class="vh-ghost">Edit</button></div></div>
    </div>
  </section>`;

  // ——— state ———
  const ARRIVE = 450;               // ms: the cover lands on the new speaker, which starts playing then
  const LOOP = 652 * 1000 / 60;     // the level bars repeat every 652 frames of 60 fps: the reel's last frame meets its first
  const WAVES = [[13, 29], [17, 31], [11, 37]];
  const PHASE = { living: .11, kitchen: .47, bedroom: .73 };
  const clamp = v => Math.max(0, Math.min(1, v));

  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'home-bg.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${audio()}${player()}${scenes()}</div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    // out: where the session goes; live: where it plays now (null while the cover is on its way); amp: the level bars of each speaker
    const st = { view: 'home', scene: 'evening', out: 'living', live: 'living', playing: true, pos: POS0, posAt: 0, t0: 0, moveAt: 0, amp: {} };
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { if (e.textContent !== v) e.textContent = v; });
    let timers = [], arrival = 0;
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

    const scene = (id) => {
      st.scene = id;
      root.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scene === id)));
      root.querySelector('[data-plan="scenes"]').dataset.light = id;
      root.querySelector('[data-scene-desc]').textContent = `${SCENES[id].name} · ${SCENES[id].desc}`;
      root.querySelector('[data-scene-list]').innerHTML = SCENES[id].changes.map(([n, v]) => `<li><span>${n}</span><b>${v}</b></li>`).join('');
    };

    const status = id => st.live === id ? `${st.playing ? 'Playing' : 'Paused'} · ${SP[id].vol}%` : id === 'bedroom' ? 'Ready' : `Ready · ${SP[id].vol}%`;
    const covers = [...root.querySelectorAll('.vh-spcover')], trails = [...root.querySelectorAll('.vh-trail')], hl = root.querySelector('.vh-out-hl');
    const place = (instant) => {
      const [x, y] = ANCHOR(st.out);
      covers.forEach(c => { if (instant) c.style.transition = 'none'; c.style.transform = `translate(${x}px,${y}px)`; });
      const i = OUTPUTS.indexOf(st.out);
      if (instant) hl.style.transition = 'none';
      hl.style.transform = `translateY(${Math.max(0, i) * 100}%)`; hl.classList.toggle('is-gone', i < 0);
      if (instant) { void root.offsetWidth; covers.forEach(c => { c.style.transition = ''; }); hl.style.transition = ''; }
    };
    // every label that names the room, its state or the next move reads st
    const paint = () => {
      root.querySelectorAll('[data-sp]').forEach(e => { e.classList.remove('is-out', 'is-live'); if (e.dataset.sp === st.out) e.classList.add('is-out'); if (e.dataset.sp === st.live) e.classList.add('is-live'); });
      SPEAKERS.forEach(s => { put(`[data-st="${s.id}"]`, status(s.id)); put(`[data-short="${s.id}"]`, st.live === s.id ? (st.playing ? 'Playing' : 'Paused') : 'Ready'); });
      put('[data-where]', st.live ? `${st.playing ? 'Playing' : 'Paused'} in ${SP[st.live].label}` : `Moving to ${SP[st.out].label}…`);
      put('[data-outvol]', `${SP[st.out].vol}%`);
      put('[data-outname]', `${SP[st.out].label} · ${SP[st.out].vol}%`);
      put('[data-outroom]', SP[st.out].label);
      root.querySelectorAll('[data-volbar]').forEach(e => { e.style.transform = `scaleX(${SP[st.out].vol / 100})`; });
      const next = st.out === 'living' ? 'kitchen' : 'living';
      root.querySelectorAll('.vh-movebtn').forEach(b => { b.dataset.move = next; });
      put('[data-movelabel]', `Move to ${SP[next].label}`);
      root.querySelectorAll('[data-toggle]').forEach(b => { b.innerHTML = svg(P[st.playing ? 'pause' : 'play'], { s: b.classList.contains('is-big') ? 22 : 15, w: 2.4 }); b.setAttribute('aria-label', st.playing ? 'Pause' : 'Play'); });
      root.querySelectorAll('[data-bars]').forEach(e => e.classList.toggle('is-live', st.playing && (e.dataset.bars === '@' ? !!st.live : e.dataset.bars === st.live)));
    };
    const pos = now => ((st.playing ? st.pos + (now - st.posAt) / 1000 : st.pos) % TRACK.len + TRACK.len) % TRACK.len;   // Repeat one: the track starts over
    const amp = (id, now) => { const a = st.amp[id]; if (!a) return 0; return a.on ? clamp((now - a.at) / 120) : 1 - clamp((now - a.at) / 160); };
    const wave = (id, i, now) => { const t = (now - st.t0) / LOOP, ph = PHASE[id] + i * .37, [k1, k2] = WAVES[i];
      return clamp(.55 + .3 * Math.sin(2 * Math.PI * (k1 * t + ph)) + .15 * Math.sin(2 * Math.PI * (k2 * t + ph * 1.7))); };
    const barEls = [...root.querySelectorAll('[data-bars]')].map(e => ({ e, kids: [...e.children] }));
    const posEls = { pos: [...root.querySelectorAll('[data-pos]')], left: [...root.querySelectorAll('[data-left]')], prog: [...root.querySelectorAll('[data-prog]')], head: [...root.querySelectorAll('[data-head]')] };
    // one clock for the bars and the position: the bars of every speaker and the progress of every player read it each frame
    const frame = (now) => {
      barEls.forEach(({ e, kids }) => {
        const id = e.dataset.bars === '@' ? (st.live || st.out) : e.dataset.bars, a = amp(id, now);
        kids.forEach((k, i) => { k.style.transform = `scaleY(${(.24 + .76 * a * wave(id, i, now)).toFixed(3)})`; });
      });
      const p = pos(now), pct = (p / TRACK.len * 100).toFixed(3) + '%';
      posEls.pos.forEach(e => { const v = mmss(p); if (e.textContent !== v) e.textContent = v; });
      posEls.left.forEach(e => { const v = '-' + mmss(TRACK.len - Math.floor(p)); if (e.textContent !== v) e.textContent = v; });
      posEls.prog.forEach(e => { e.style.width = pct; });
      posEls.head.forEach(e => { e.style.left = pct; });
    };
    let raf = 0;
    const tick = () => { frame(performance.now()); raf = requestAnimationFrame(tick); };

    // the session moves: the old speaker stops now, the cover travels ARRIVE ms, the new speaker starts when it lands
    const move = (to) => {
      if (!SP[to] || to === st.out) return;
      const now = performance.now(), from = st.out;
      if (st.live) st.amp[st.live] = { on: false, at: now };
      clearTimeout(arrival);
      st.out = to; st.live = null; st.moveAt = now;
      const [x0, y0] = ANCHOR(from), [x1, y1] = ANCHOR(to);
      trails.forEach(t => { t.setAttribute('d', `M${x0 + 18} ${y0 + 18}L${x1 + 18} ${y1 + 18}`); t.classList.remove('is-on'); void t.getBBox(); t.classList.add('is-on'); });
      root.querySelectorAll('.vh-spcover-in').forEach(c => { c.classList.remove('is-hop'); void c.getBBox(); c.classList.add('is-hop'); });
      place(false); paint();
      arrival = later(() => { st.live = to; st.amp[to] = { on: st.playing, at: st.moveAt + ARRIVE }; paint(); trails.forEach(t => { t.classList.remove('is-on'); t.setAttribute('d', 'M0 0'); }); root.querySelectorAll('.is-hop').forEach(c => c.classList.remove('is-hop')); }, ARRIVE);
    };
    const toggle = () => {
      const now = performance.now();
      st.pos = pos(now); st.posAt = now; st.playing = !st.playing;
      if (st.live) st.amp[st.live] = { on: st.playing, at: now };
      paint();
    };
    // the reel counts the bars and the position from its frame 0
    const clock = (t0) => { st.t0 = t0; st.pos = POS0; st.posAt = t0; };

    // a new section: the old one fades in 0.07 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 120);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 700);   // the view leaves its animation layer once it has settled
      }
      const nav = v === 'player' ? 'audio' : v;   // Now playing sits under Audio
      root.querySelectorAll('.vh-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === nav ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.vh-view.is-out, .is-enter, .is-hop, .vh-trail.is-on').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-hop', 'is-on'));
      trails.forEach(t => t.setAttribute('d', 'M0 0'));
      root.querySelectorAll('.vh-view').forEach(v => { v.inert = false; });
      const now = performance.now();
      Object.assign(st, { out: 'living', live: 'living', playing: true, pos: POS0, posAt: now, moveAt: 0, amp: { living: { on: true, at: -1e9 } } });
      scene('evening'); place(true); paint(); go('home', false); frame(now);
    };

    root.addEventListener('click', e => {
      const m = e.target.closest('[data-move]'); if (m) return move(m.dataset.move);
      if (e.target.closest('[data-toggle]')) return toggle();
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const s = e.target.closest('[data-scene]'); if (s) return scene(s.dataset.scene);
    });

    root.querySelectorAll('.vh-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    st.t0 = performance.now();
    reset();
    raf = requestAnimationFrame(tick);
    root.vh = { go, move, toggle, scene, clock, reset, frame, state: st, track: { ...TRACK }, arrive: ARRIVE };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
