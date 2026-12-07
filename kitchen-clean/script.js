// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Thu, Dec 3, 14:20.
// Home: the floor plan with its devices, the living room, climate and today's activity.
// Rooms: the living room picked on the plan; the Blinds slider previews daylight in the room on the plan and in the window until it is applied —
// leaving Rooms without Apply closes the preview and the blinds stay as they were.
// Activity: the last 24 hours of every device by room; a hover on the timeline names the devices that were on.
// Scenes: Daylight, Reading and Evening preview their light on the plan before they are applied.
// Lights (Devices → Lights on Home): every light on the plan and by room; Groups: Preview on turns both lights of
// Ambient lights on at their saved levels, on the plan and in the list at once — leaving Groups closes the preview.
// Robot (Preview clean on Home): the robot vacuum replays an 8 min kitchen clean in 2.2 s — it leaves its dock, drives
// parallel passes around the table and back, and the plan keeps the stripes it has driven; area, time and battery come
// from the same path. Run details (View run) is the report of that run: a pass in its list lights that stripe on the map. Leaving both closes the preview: docked again.
// Every count is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    rooms: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v9M12 17v3M4 12h5"/>',
    activity: '<path d="M3 12h4l2.5-6 5 12 2.5-6H21"/>',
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
    power: '<path d="M12 3v8"/><path d="M6.3 7.5a7.5 7.5 0 1 0 11.4 0"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a5 5 0 0 1 6.4 0"/><circle cx="12" cy="19.2" r=".9"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    robot: '<circle cx="12" cy="12" r="8.5"/><path d="M7.2 8.4a6.5 6.5 0 0 1 9.6 0"/><circle cx="12" cy="13" r="2"/>',
    battery: '<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3M6.5 10v4M9.5 10v4M12.5 10v4"/>',
    map: '<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  };
  const NAV = [['home', 'Home'], ['rooms', 'Rooms'], ['activity', 'Activity'], ['scenes', 'Scenes']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // the flat: 640 × 420 plan units
  const ROOMS = [
    { id: 'bedroom', name: 'Bedroom', x: 16, y: 16, w: 294, h: 208, temp: '20.6°', icon: 'moon' },
    { id: 'hall', name: 'Hall', x: 310, y: 16, w: 116, h: 134, temp: '21.0°', icon: 'door' },
    { id: 'kitchen', name: 'Kitchen', x: 426, y: 16, w: 198, h: 134, temp: '22.1°', icon: 'pendant' },
    { id: 'bath', name: 'Bath', x: 16, y: 224, w: 140, h: 180, temp: '23.0°', icon: 'drop' },
    { id: 'study', name: 'Study', x: 156, y: 224, w: 154, h: 180, temp: '19.8°', icon: 'book' },
    { id: 'living', name: 'Living room', x: 310, y: 150, w: 314, h: 254, temp: '21.4°', icon: 'home' },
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
    ['robot', 'Robot vacuum', 'kitchen', 'robot', 600, 140, true],
  ].map(([id, name, room, icon, x, y, online]) => ({ id, name, room, icon, x, y, online }));
  // where a device names itself on the zoomed Rooms plan: [dx, dy, anchor]
  const LABEL = { blinds: [-18, 4, 'end'], lamp: [-18, 4, 'end'], purifier: [18, 4, 'start'] };
  // the lights, named on the Lights and Groups plans
  const LLABEL = { lamp: [-18, 4, 'end'], pendant: [18, 4, 'start'], strip: [-18, 4, 'end'], desk: [-18, 4, 'end'] };
  const LIT = key => key === 'lights' || key === 'groups';
  const ONLINE = DEVICES.filter(d => d.online).length;
  // what each device is doing now, 14:20
  const NOW_STATE = { blinds: '25%', lamp: 'Off', purifier: 'Auto · 2', pendant: 'On · 70%', thermo: 'Heating to 22°', strip: 'Off', desk: 'Offline since 17:32', robot: 'Docked · 82%' };
  const ON_NOW = ['purifier', 'pendant', 'thermo'];
  // the lights of Maple House by room: [id, where, temperature, saved level, watts at that level]
  const LIGHTS = [['lamp', 'By the armchair', '2700 K', 40, 7], ['pendant', 'Over the table', '3000 K', 70, 9], ['strip', 'Behind the headboard', '2200 K', 60, 5], ['desk', 'Last seen on Wi-Fi', '4000 K', 0, 0]]
    .map(([id, where, k, level, w]) => ({ ...DEVICES.find(d => d.id === id), where, k, level, w }));
  const LIGHT_ON = ['pendant'];   // on now, 14:20
  const GROUP = { name: 'Ambient lights', ids: ['lamp', 'strip'], when: 'Daily at sunset · 16:38' };
  const OTHER_GROUPS = [['Morning', 'Bedside strip, Pendant · 06:50'], ['Focus', 'Desk lamp · offline']];
  const roomOf = d => ROOMS.find(r => r.id === d.room).name;

  // the robot vacuum: an 8 min kitchen clean, replayed in RUN.ms after a short wait for the screen
  const RUN = { area: 12, min: 8, bat: [82, 79], wait: 280, ms: 2040, end: '14:28' };
  const ROOM_M2 = { kitchen: 12, living: 31, bedroom: 22, study: 9, hall: 6, bath: 6 };   // 86 m² in all
  // the path in plan units: [x, y, 1] — the segment to this point cleans (a stripe); without 1 the robot drives over clean floor.
  // Passes run around the table (480–572 × 82–116) and under the counter (to y 50), the robot body (r 9) stays inside the kitchen walls.
  const PATH = [[600, 140], [437, 140, 1], [437, 125, 1], [607, 125, 1], [607, 110, 1], [581, 110, 1], [581, 97, 1], [607, 97, 1], [607, 84, 1], [581, 84, 1],
    [607, 71], [437, 71, 1], [437, 84, 1], [471, 84, 1], [471, 97, 1], [437, 97, 1], [437, 110, 1], [471, 110, 1], [437, 59], [607, 59, 1], [607, 120], [600, 140]];
  const SEGS = [];
  let PATH_LEN = 0, CLEAN_LEN = 0;
  PATH.slice(1).forEach((b, i) => { const a = PATH[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]); SEGS.push({ a, b, len, c: !!b[2], at: PATH_LEN, cAt: CLEAN_LEN }); PATH_LEN += len; if (b[2]) CLEAN_LEN += len; });
  // one svg path per stretch of cleaning: each reveals its own length
  const STRIPES = [];
  SEGS.forEach((s, i) => { if (!s.c) return; const r = STRIPES[STRIPES.length - 1]; if (i && SEGS[i - 1].c) { r.d += ` L${s.b[0]} ${s.b[1]}`; r.len += s.len; } else STRIPES.push({ d: `M${s.a[0]} ${s.a[1]} L${s.b[0]} ${s.b[1]}`, len: s.len, cAt: s.cAt }); });
  // the passes: every row the robot drives, with the length it cleaned there and the run clock when it first got there
  const PASS_ROWS = [];
  SEGS.filter(s => s.c && s.a[1] === s.b[1]).forEach(s => { const r = PASS_ROWS.find(x => x[0] === s.a[1]); if (r) r[1] += s.len; else PASS_ROWS.push([s.a[1], s.len, s.at]); });
  const PASSES = PASS_ROWS.length, PASS_MAX = Math.max(...PASS_ROWS.map(r => r[1]));
  const clock8 = at => { const sec = Math.round(RUN.min * 60 * at / PATH_LEN); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
  // where the robot is d units along the path, and how much floor it has cleaned by then
  const pose = d => {
    const s = SEGS.find(x => d <= x.at + x.len) || SEGS[SEGS.length - 1], k = s.len ? Math.min(1, Math.max(0, (d - s.at) / s.len)) : 1;
    return { x: s.a[0] + (s.b[0] - s.a[0]) * k, y: s.a[1] + (s.b[1] - s.a[1]) * k, ang: Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]) * 180 / Math.PI, cleaned: s.cAt + (s.c ? s.len * k : 0) };
  };
  const RECENT = [['Sun 19:40', 'Kitchen', '12 m² · 8 min', 'theo'], ['Wed 16:10', 'Living room', '24 m² · 18 min', 'clock'], ['Mon 10:00', 'Whole home', '61 m² · 52 min', 'nora']];

  // the last 24 hours, Wed 14:00 → Thu 14:00; spans in clock hours, a span past midnight runs over 24
  const START = 14;
  const SPANS = {
    lamp: [[18.33, 23.5], [31.17, 32]],
    purifier: [[17.17, 23.67], [33.5, 35], [37.33, 38]],
    blinds: [[16.67, 16.75], [32.17, 32.25], [37.92, 38]],
    pendant: [[18, 21.17], [31, 32.33], [36.67, 38]],
    strip: [[22.5, 24.25], [30.83, 31.33]],
    desk: [[15, 17.5]],
    thermo: [[16, 22], [29.5, 33], [36, 38]],
  };
  const ACT_ROWS = [['living', ['lamp', 'purifier', 'blinds']], ['kitchen', ['pendant']], ['bedroom', ['strip']], ['study', ['desk']], ['hall', ['thermo']]];
  const TIP_AT = 19;   // the hour the timeline is read at
  const onAt = (room, h) => ACT_ROWS.find(r => r[0] === room)[1].filter(id => id !== 'blinds' && SPANS[id].some(([a, b]) => h >= a && h < b));
  // what the timeline says at hour h in the living room row
  const tipBody = h => { const on = onAt('living', h); return `<b>${clock(h)} · Living room · ${on.length ? on.length + (on.length > 1 ? ' devices on' : ' device on') : 'all off'}</b>${on.map(id => { const d = DEVICES.find(x => x.id === id); const s = SPANS[id].find(([a, b]) => h >= a && h < b); return `<span><i>${svg(P[d.icon], { s: 14 })}</i>${d.name}<em>since ${clock(s[0])}</em></span>`; }).join('')}`; };
  const lightHours = ['lamp', 'pendant', 'strip', 'desk'].reduce((s, id) => s + SPANS[id].reduce((t, [a, b]) => t + b - a, 0), 0);
  const EVENTS = [
    ['13:55', 'Blinds set to 25%', 'Living room · by Nora', 'nora'],
    ['13:20', 'Air purifier boosted', 'PM2.5 rose to 18 while cooking', 'purifier'],
    ['12:10', 'Theo left home', 'Study switched to away', 'theo'],
    ['08:10', 'Morning opened the blinds', 'Living room · scene', 'blinds'],
    ['07:10', 'Floor lamp on', 'Living room · by Theo', 'theo'],
    ['06:50', 'Wake-up light', 'Bedside strip · 20 min', 'strip'],
    ['Wed 17:32', 'Desk lamp went offline', 'Study · last seen on Wi-Fi', 'desk'],
  ];
  const ENERGY = [['living', 2.9], ['hall', 2.4], ['kitchen', 1.6], ['bedroom', .5], ['study', .4]];

  const SCENES = {
    daylight: { name: 'Daylight', icon: 'sun', desc: 'Even, cool light in every room', k: '4800 K', when: 'Weekdays · 8:00', tone: '#DCE9FF',
      changes: [['Living ceiling', '70% · 4800 K'], ['Kitchen pendant', '70%'], ['Bedroom ceiling', '60%'], ['Hall & study', '50%']] },
    reading: { name: 'Reading', icon: 'book', desc: 'A warm pool at the armchair, the rest dim', k: '2700 K', when: 'Manual', tone: '#FFC979',
      changes: [['Floor lamp', '80% · 2700 K'], ['Living ceiling', '10%'], ['Kitchen pendant', 'Off'], ['Bedroom', 'Off']] },
    evening: { name: 'Evening', icon: 'moon', desc: 'Soft living room, a warm glow in the bedroom', k: '2200 K', when: 'Daily · at sunset 16:38', tone: '#FFA25C',
      changes: [['Living ceiling', '35% · 2700 K'], ['Floor lamp', '40%'], ['Bedside strip', '60% · 2200 K'], ['Kitchen pendant', '25%']] },
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hx = h => ((h - START) / 24 * 100).toFixed(3) + '%';
  const clock = h => { const m = Math.round((h % 24) * 60); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

  // ——— the plan, drawn once per screen ———
  const VIEWBOX = { run: '394 -14 266 220' };   // Run details: the kitchen and the walls around it
  const plan = (key) => {
    const room = r => `<g class="vh-room" data-room="${r.id}"${r.id === 'living' ? ' role="button" tabindex="0" aria-label="Open Living room"' : ''}>
      <rect class="vh-floor" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>
      <text class="vh-rname" x="${r.x + 14}" y="${r.y + 24}">${r.name}</text>
      <text class="vh-rsub" x="${r.x + 14}" y="${r.y + 40}">${r.temp}${r.id === 'living' ? ' · 3 devices' : ''}</text>${r.id === 'living' ? `<rect class="vh-sel" x="${r.x + 6}" y="${r.y + 6}" width="${r.w - 12}" height="${r.h - 12}" rx="8"/>` : ''}</g>`;
    const clip = r => `<clipPath id="vh-c-${key}-${r.id}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></clipPath>`;
    const glow = (id, room, cx, cy, r, g, extra = '') => `<circle class="vh-l" data-l="${id}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#vh-g-${key}-${g})" clip-path="url(#vh-c-${key}-${room})"${extra}/>`;
    const LB = LIT(key) ? LLABEL : LABEL;
    const dev = (d, i) => `<g class="vh-dev${d.online ? '' : ' is-off'}${LLABEL[d.id] ? ' is-light' : ''}" data-dev="${d.id}" style="--i:${i}" transform="translate(${d.x} ${d.y})">
      ${LB[d.id] ? (([dx, dy, an]) => { const w = d.name.length * 5.6 + 12, x = an === 'end' ? dx - w + 6 : dx - 6; return `<rect class="vh-dlabel-bg" x="${x}" y="${dy - 11}" width="${w}" height="16" rx="8"/><text class="vh-dlabel" x="${dx}" y="${dy}" text-anchor="${an}">${d.name}</text>`; })(LB[d.id]) : ''}<circle class="vh-dev-ring" r="12"/><g transform="translate(-7 -7) scale(.5833)" class="vh-dev-ico">${svg(P[d.icon], { s: 24, w: 2 }).replace(/<\/?svg[^>]*>/g, '')}</g></g>`;
    const grad = (id, c, a) => `<radialGradient id="vh-g-${key}-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".32" stop-color="${c}" stop-opacity="${a * .72}"/><stop offset=".68" stop-color="${c}" stop-opacity="${a * .26}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    return `<svg class="vh-plan-svg" viewBox="${VIEWBOX[key] || '0 0 640 420'}" role="img" aria-label="Floor plan of Maple House">
      <defs>
        ${ROOMS.map(clip).join('')}
        ${grad('warm', '#FFC27A', .95)}${grad('soft', '#FFAD66', .85)}${grad('cool', '#E4EEFF', .74)}${grad('bath', '#CFE6FF', .55)}
        <linearGradient id="vh-g-${key}-sun" x1="624" y1="0" x2="330" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFF1CF" stop-opacity=".95"/><stop offset=".55" stop-color="#FFE2A6" stop-opacity=".42"/><stop offset="1" stop-color="#FFD991" stop-opacity="0"/></linearGradient>
        <pattern id="vh-p-${key}-slats" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><rect width="10" height="3" fill="#0B0A0D" opacity=".38"/></pattern>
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
        <g class="vh-sun" clip-path="url(#vh-c-${key}-living)"><polygon points="624,214 624,346 446,404 310,404 310,356" fill="url(#vh-g-${key}-sun)"/><polygon points="624,214 624,346 446,404 310,404 310,356" fill="url(#vh-p-${key}-slats)"/></g>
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
      <g class="vh-win"><rect x="470" y="12" width="122" height="8" rx="2"/><rect x="12" y="50" width="8" height="128" rx="2"/><rect x="190" y="400" width="92" height="8" rx="2"/></g>
      <g class="vh-blindwin"><rect x="619" y="210" width="10" height="140" rx="2"/><rect class="vh-blindwin-open" x="621" y="212" width="6" height="136" rx="1.5"/></g>
      <g class="vh-cammark" transform="translate(604 170)"><rect x="-13" y="-11" width="26" height="22" rx="7"/><g transform="translate(-7 -7) scale(.5833)">${svg(P.cam, { s: 24, w: 2 }).replace(/<\/?svg[^>]*>/g, '')}</g></g>
      <g class="vh-devs">${DEVICES.filter(d => d.id !== 'robot').map(dev).join('')}</g>
      <g class="vh-pchip" transform="translate(506 224)"><rect width="104" height="28" rx="14"/><text x="14" y="18.5"><tspan class="vh-pchip-k">Blinds</tspan> <tspan class="vh-pchip-v" data-blinds-val>25%</tspan></text></g>
      ${ROBOT_PLAN(key) ? robotLayer(key) : ''}
    </svg>`;
  };
  // the kitchen outline, the dock on the east wall, the stripes the robot has driven and the robot itself
  const ROBOT_PLAN = key => key === 'home' || key === 'robot' || key === 'run';
  const robotLayer = key => {
    const [hx0, hy0] = PATH[0];
    const stripes = cls => STRIPES.map((s, i) => `<path class="${cls}" data-stripe="${i}" d="${s.d}"/>`).join('');
    return `<rect class="vh-kline" x="430" y="20" width="190" height="126" rx="6"/>
      ${key === 'home' ? '' : `<g class="vh-trail" clip-path="url(#vh-c-${key}-kitchen)"><g class="vh-trail-band">${stripes('vh-band')}</g>${stripes('vh-pass')}</g>`}
      <g class="vh-dock" transform="translate(615 140)"><rect x="-4" y="-11" width="8" height="22" rx="2.5"/><circle r="1.6"/></g>
      <g class="vh-bot" transform="translate(${hx0} ${hy0}) rotate(180)"><circle class="vh-bot-halo" r="17"/><circle class="vh-bot-body" r="10"/><path class="vh-bot-bump" d="M5 -8.7A10 10 0 0 1 5 8.7"/><circle class="vh-bot-top" r="3.8"/></g>
      ${key === 'run' ? `<g class="vh-phl" clip-path="url(#vh-c-run-kitchen)">${PASS_ROWS.map(([y], i) => `<path data-phl="${i}" d="${SEGS.filter(s => s.c && s.a[1] === y && s.b[1] === y).map(s => `M${s.a[0]} ${y} L${s.b[0]} ${y}`).join(' ')}"/>`).join('')}</g>
      <g class="vh-achip vh-pchip-run" transform="translate(474 168)"><rect width="128" height="20" rx="10"/><text x="10" y="13.5"><tspan class="vh-achip-k" data-pass-k>Pass 1</tspan> <tspan class="vh-achip-v" data-pass-v>started 0:00</tspan></text></g>` : ''}
      ${key === 'robot' ? `<g class="vh-achip" transform="translate(452 160)"><rect width="172" height="30" rx="15"/><text x="15" y="20"><tspan class="vh-achip-k">Kitchen cleaned</tspan> <tspan class="vh-achip-v" data-area-chip>0.0 m²</tspan></text></g>` : ''}`;
  };

  const img = (el, f, alt = '') => `<img class="${el}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  const pic = (who, cls = 'vh-ava') => img(cls, A + PEOPLE[who].pic, PEOPLE[who].name);
  let A = 'assets/';

  // ——— screens ———
  const side = () => `<aside class="vh-side">
    <div class="vh-brand"><span class="vh-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Home</i></span></div>
    <nav class="vh-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vh-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'activity' ? '<em>24 h</em>' : ''}</button>`).join('')}</nav>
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
    <span class="vh-status"><i></i>All good · <b data-online>${ONLINE}</b> of ${DEVICES.length} online · 1 camera</span>
    <label class="vh-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search devices and rooms" aria-label="Search devices and rooms"></label>
    <span class="vh-chip">${svg(P.cloud, { s: 16 })}7° · Cloudy</span>
    <span class="vh-time">Thu, Dec 3 · 14:20</span>
    <button class="vh-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vh-me">${pic('nora')}<span><b>Nora Lind</b><i>Owner</i></span></span>
  </header>`;

  const tile = (id, label, val, sub, on) => `<div class="vh-tile${on ? ' is-on' : ''}" data-tile="${id}"><span class="vh-tile-i">${svg(P[DEVICES.find(d => d.id === id).icon], { s: 18 })}</span><b>${label}</b><span class="vh-tile-v"${id === 'blinds' ? ' data-blinds-val' : ''}>${val}</span><i>${sub}</i>${id === 'blinds' ? '<span class="vh-mini"><span data-blinds-bar></span></span>' : ''}</div>`;

  const home = () => `<section class="vh-view" data-v="home" aria-label="Home">
    <div class="vh-card vh-plancard">
      <div class="vh-ch"><div><h2>Floor plan</h2><p>Live · tap a room to open it</p></div>
        <span class="vh-count"><b data-count>${ONLINE}</b> devices online</span>
        <span class="vh-legend"><i class="lg-on"></i>On <i class="lg-dev"></i>Idle <i class="lg-off"></i>Offline</span></div>
      <div class="vh-plan" data-plan="home" data-light="now"></div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-botcard">
        <div class="vh-ch"><span class="vh-tile-i">${svg(P.robot, { s: 18 })}</span><div><h2>Robot vacuum</h2><p>Kitchen · Docked · ${RUN.bat[0]}%</p></div><span class="vh-pill">Ready</span></div>
        <div class="vh-botstats">
          <span><i>Battery</i><b>${RUN.bat[0]}%</b><span class="vh-mini"><span style="width:${RUN.bat[0]}%"></span></span></span>
          <span><i>Last clean</i><b>${RECENT[0][0]}</b><em>${RECENT[0][1]} · ${RECENT[0][2].split(' · ')[0]}</em></span>
          <span><i>Next</i><b>Fri 10:00</b><em>Whole home</em></span>
        </div>
        <div class="vh-applyrow"><span>Kitchen · ${RUN.area} m² · about ${RUN.min} min</span><button class="vh-btn" data-clean>Preview clean</button></div>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p><span data-online>${ONLINE}</span> of ${DEVICES.length} online · ${ON_NOW.length} on now</p></div><button class="vh-ghost" data-go="lights">${svg(P.lamp, { s: 14 })}Lights</button></div>
        <ul class="vh-devlist">${DEVICES.map(d => `<li class="${d.online ? (ON_NOW.includes(d.id) ? 'is-on' : '') : 'is-off'}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${ROOMS.find(r => r.id === d.room).name}</i><em>${NOW_STATE[d.id]}</em></li>`).join('')}</ul>
      </div>
      <div class="vh-card vh-climate">
        <div class="vh-ch"><div><h2>Climate</h2><p>Heating · eco schedule</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span></div>
        <div class="vh-clim"><div class="vh-big">21.4<sup>°</sup><i>Indoor · to 22° by 15:00</i></div>
          <dl><div><dt>${svg(P.drop, { s: 14 })}Humidity</dt><dd>44%</dd></div><div><dt>${svg(P.cloud, { s: 14 })}Outside</dt><dd>7°</dd></div><div><dt>${svg(P.leaf, { s: 14 })}PM2.5</dt><dd>6</dd></div></dl></div>
      </div>
    </div>
    <div class="vh-row3">
      <div class="vh-card vh-today"><div class="vh-ch"><div><h2>Today</h2><p>Since 00:00</p></div><button class="vh-ghost" data-go="activity">Activity</button></div>
        <div class="vh-today-n"><span><b>${(SPANS.lamp[1][1] - SPANS.lamp[1][0] + SPANS.pendant[1][1] - SPANS.pendant[1][0] + SPANS.pendant[2][1] - SPANS.pendant[2][0] + SPANS.strip[1][1] - SPANS.strip[1][0]).toFixed(1)} h</b><i>lights on</i></span><span><b>3.1 kWh</b><i>used</i></span></div>
        <div class="vh-bars">${[1, 1, 1, 1, 1, 2, 5, 8, 6, 3, 3, 2, 7, 6].map((v, i) => `<span style="--v:${v / 8}"${i === 13 ? ' class="is-now"' : ''}></span>`).join('')}</div>
        <div class="vh-axis"><span>00</span><span>06</span><span>12</span><span>Now</span></div></div>
      <div class="vh-card vh-camcard">${img('vh-cam', A + 'living-cam.jpg', 'Living room camera')}<span class="vh-live"><i></i>Live</span><div class="vh-cam-cap"><b>Living room</b><i>14:20:07 · daylight through the blinds</i></div><span class="vh-cam-plan">${svg(P.cam, { s: 14 })}Cam 1 · on plan</span></div>
      <div class="vh-card vh-who"><div class="vh-ch"><div><h2>Who's home</h2><p>1 of 2 at home</p></div></div>
        <ul><li>${pic('nora')}<span><b>Nora</b><i>Since 11:40</i></span><em class="is-home">Home</em></li><li>${pic('theo')}<span><b>Theo</b><i>Since 12:10</i></span><em>Away</em></li></ul></div>
    </div>
  </section>`;

  const rooms = () => `<section class="vh-view" data-v="rooms" aria-label="Rooms">
    <div class="vh-card vh-plancard is-rooms">
      <div class="vh-tabs" role="tablist">${ROOMS.slice().sort((a, b) => (b.id === 'living') - (a.id === 'living')).map(r => `<button role="tab" aria-selected="${r.id === 'living'}"${r.id === 'living' ? ' class="is-sel"' : ''}>${svg(P[r.icon], { s: 15 })}<b>${r.name}</b><i>${r.temp}</i></button>`).join('')}</div>
      <div class="vh-ch"><div><h2>Living room</h2><p>South-west window · 31 m² · 21.4° · 44%</p></div><span class="vh-preview vh-bprev">Preview</span><span class="vh-count"><b>3</b> devices</span></div>
      <div class="vh-plan" data-plan="rooms" data-light="now" data-focus="living"></div>
      <div class="vh-sunrow">${svg(P.sun, { s: 16 })}<span><b>Blinds follow the sun</b><i>Open at 08:10 · close at sunset 16:38</i></span><span class="vh-sunbar"><i style="left:${(8.17 / 24 * 100).toFixed(1)}%;width:${((16.63 - 8.17) / 24 * 100).toFixed(1)}%"></i><em style="left:${(14.33 / 24 * 100).toFixed(1)}%"></em></span></div>
    </div>
    <div class="vh-col vh-panel">
      <div class="vh-card vh-blindcard">
        <div class="vh-ch"><div><h2>Blinds</h2><p>Window · south-west</p></div><span class="vh-pill is-sun">${svg(P.sun, { s: 13 })}Daylight 2 400 lx</span></div>
        <div class="vh-window" role="img" aria-label="Living room window, blinds open"><div class="vh-window-view"></div><div class="vh-slats" aria-hidden="true">${'<i></i>'.repeat(12)}</div><div class="vh-window-frame"></div></div>
        <div class="vh-sl"><div class="vh-sl-top"><span>Open</span><b data-blinds-val>25%</b><i data-blinds-was></i></div>
          <div class="vh-range"><div class="vh-range-fill" data-blinds-bar></div><input type="range" min="0" max="100" step="1" value="25" aria-label="Blinds open" data-blinds-input></div>
          <div class="vh-sl-ticks"><span>Closed</span><span>50%</span><span>Open</span></div></div>
        <div class="vh-applyrow"><span data-blinds-note>Drag to preview on the plan</span><button class="vh-ghost" data-blinds-cancel>Cancel</button><button class="vh-btn" data-blinds-apply>Apply</button></div>
      </div>
      <div class="vh-card vh-lampcard"><span class="vh-tile-i">${svg(P.lamp, { s: 18 })}</span><span><b>Floor lamp</b><i>By the armchair · 2700 K</i></span><button class="vh-tog" aria-pressed="false" aria-label="Floor lamp"></button></div>
      <div class="vh-card vh-tempcard"><span class="vh-tile-i">${svg(P.thermo, { s: 18 })}</span><span><b>Temperature</b><i>Now 21.4° · humidity 44%</i></span><span class="vh-step"><button aria-label="Lower">${svg(P.minus, { s: 14 })}</button><b>22°</b><button aria-label="Raise">${svg(P.plus, { s: 14 })}</button></span></div>
      <div class="vh-card vh-lampcard is-on"><span class="vh-tile-i">${svg(P.purifier, { s: 18 })}</span><span><b>Air purifier</b><i>Auto · speed 2 · PM2.5 6</i></span><button class="vh-tog" aria-pressed="true" aria-label="Air purifier"></button></div>
    </div>
  </section>`;

  const activity = () => {
    const ticks = [15, 18, 21, 24, 27, 30, 33, 36];
    const lane = (id) => `<div class="vh-lane" data-lane="${id}"><span class="vh-lane-n">${DEVICES.find(d => d.id === id).name}</span><div class="vh-lane-t">${SPANS[id].map(([a, b], i) => `<i class="${id === 'blinds' ? 'is-tick' : ''}" style="left:${hx(a)};width:calc(${hx(b)} - ${hx(a)});--d:${i}"></i>`).join('')}</div></div>`;
    const row = ([room, ids], ri) => `<div class="vh-arow" data-row="${room}" style="--r:${ri}"><div class="vh-arow-h"><b>${ROOMS.find(r => r.id === room).name}</b><i>${ids.length} ${ids.length > 1 ? 'devices' : 'device'}</i></div><div class="vh-lanes">${ids.map(lane).join('')}</div></div>`;
    return `<section class="vh-view" data-v="activity" aria-label="Activity">
    <div class="vh-vh"><div><h1>Activity</h1><p>Last 24 hours · Wed 14:00 – Thu 14:00</p></div><span class="vh-seg"><button class="is-on">24 h</button><button>7 days</button><button>30 days</button></span></div>
    <div class="vh-stats">
      <div class="vh-stat"><span class="vh-stat-i">${svg(P.power, { s: 16 })}</span><i>On now</i><b>${ON_NOW.length} devices</b><em>Purifier, pendant, heating</em></div>
      <div class="vh-stat"><span class="vh-stat-i">${svg(P.lamp, { s: 16 })}</span><i>Light hours</i><b>${lightHours.toFixed(1)} h</b><em>4 lights · lamp longest</em></div>
      <div class="vh-stat"><span class="vh-stat-i">${svg(P.activity, { s: 16 })}</span><i>Energy</i><b>7.8 kWh</b><em>−12% vs Tuesday</em></div>
      <div class="vh-stat"><span class="vh-stat-i">${svg(P.clock, { s: 16 })}</span><i>Automations</i><b>11 runs</b><em>Blinds 3 · heating 6 · air 2</em></div>
    </div>
    <div class="vh-card vh-timeline">
      <div class="vh-ch"><div><h2>Device activity</h2><p>When each device was on, by room</p></div><span class="vh-legend"><i class="lg-on"></i>On <i class="lg-tick"></i>Moved</span></div>
      <div class="vh-tl">
        <div class="vh-tl-axis">${ticks.map(t => `<span data-h="${t}" style="left:${hx(t)}">${clock(t)}</span>`).join('')}<span class="is-now" style="left:100%">Now</span></div>
        <div class="vh-tl-body">${ACT_ROWS.map(row).join('')}
          <div class="vh-tl-grid">${ticks.map(t => `<i style="left:${hx(t)}"></i>`).join('')}</div>
          <div class="vh-mark" style="left:${hx(TIP_AT)}"><span>${clock(TIP_AT)}</span></div>
          <div class="vh-tip" style="left:${hx(TIP_AT)}" role="tooltip">${tipBody(TIP_AT)}</div>
        </div>
      </div>
    </div>
    <div class="vh-col">
      <div class="vh-card vh-events"><div class="vh-ch"><div><h2>Recent</h2><p>Changes and automations</p></div></div>
        <ul>${EVENTS.map(([t, h, s, who]) => `<li>${PEOPLE[who] ? pic(who) : `<span class="vh-dl-i">${svg(P[DEVICES.find(d => d.id === who).icon], { s: 15 })}</span>`}<span><b>${h}</b><i>${s}</i></span><em>${t}</em></li>`).join('')}</ul></div>
      <div class="vh-card vh-energy"><div class="vh-ch"><div><h2>Energy by room</h2><p>kWh · last 24 hours</p></div></div>
        <ul>${ENERGY.map(([r, v]) => `<li><span>${ROOMS.find(x => x.id === r).name}</span><span class="vh-eb"><i style="width:${(v / ENERGY[0][1] * 100).toFixed(0)}%"></i></span><b>${v.toFixed(1)}</b></li>`).join('')}</ul></div>
    </div>
  </section>`;
  };

  const scenes = () => `<section class="vh-view" data-v="scenes" aria-label="Scenes">
    <div class="vh-vh"><div><h1>Scenes</h1><p>Preview a scene on the plan before you apply it</p></div><button class="vh-ghost">${svg(P.plus, { s: 15 })}New scene</button></div>
    <div class="vh-presets">${Object.entries(SCENES).map(([id, s]) => `<button class="vh-preset" data-scene="${id}" aria-pressed="false" style="--tone:${s.tone}">
      <span class="vh-preset-i">${svg(P[s.icon], { s: 20 })}</span><span class="vh-preset-t"><b>${s.name}</b><i>${s.desc}</i></span>
      <span class="vh-preset-m"><span>${svg(P.clock, { s: 13 })}${s.when}</span><span><i class="vh-k"></i>${s.k}</span></span><span class="vh-preset-on">Previewing</span></button>`).join('')}
      <div class="vh-card vh-more"><p class="vh-side-h">More scenes</p>${[['moon', 'Good night', 'All off · 23:30'], ['door', 'Away', 'Lights off, heating eco'], ['cam', 'Movie', 'Living room 15%']].map(([i, n, d]) => `<button class="vh-more-b">${svg(P[i], { s: 15 })}<b>${n}</b><i>${d}</i></button>`).join('')}</div>
      <div class="vh-card vh-sched">${svg(P.clock, { s: 16 })}<span><b>Next: Evening at 16:38</b><i>Sunset today · Nora's schedule</i></span>${pic('nora')}</div>
    </div>
    <div class="vh-card vh-plancard is-scenes">
      <div class="vh-ch"><div><h2>Maple House</h2><p data-scene-desc></p></div><span class="vh-preview">Preview</span></div>
      <div class="vh-plan" data-plan="scenes" data-light="daylight"></div>
      <div class="vh-changes"><p class="vh-side-h">What changes</p><ul data-scene-list></ul><div class="vh-apply"><button class="vh-btn">Apply now</button><button class="vh-ghost">Edit</button></div></div>
    </div>
  </section>`;

  const crumbs = (...path) => `<nav class="vh-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const lrow = (d, lv) => `<li class="${d.online ? (LIGHT_ON.includes(d.id) ? 'is-on' : '') : 'is-off'}" data-lrow="${d.id}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${roomOf(d)} · ${d.online ? d.where : NOW_STATE.desk.replace('Offline since', 'last seen')}</i><em data-lst="${d.id}">${d.online ? NOW_STATE[d.id] : 'Offline'}</em>${lv ? `<span class="vh-llevel">${d.online ? `<span class="vh-glevel"><i style="--lv:${d.level / 100}"></i></span><small>Saved ${d.level}% · ${d.k}</small>` : `<small>${svg(P.wifi, { s: 13 })}Offline for 20 h · check the plug</small>`}</span>` : ''}</li>`;
  // the last times the group came on: [when, by, until]
  const GROUP_RUNS = [['Wed 16:38', 'Schedule', 'until 22:50'], ['Mon 19:05', 'Nora', 'until 21:30']];
  const lights = () => `<section class="vh-view" data-v="lights" aria-label="Lights">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['lights', 'Lights'])}<div><h1>Lights</h1><p>${LIGHTS.length} lights in ${LIGHTS.length} rooms · Thu 14:20</p></div><span class="vh-count"><b>${LIGHT_ON.length}</b> of ${LIGHTS.length} on</span></div>
    <div class="vh-card vh-plancard is-lights">
      <div class="vh-ch"><div><h2>Lighting plan</h2><p>Live · lights only</p></div><span class="vh-legend"><i class="lg-on"></i>On <i class="lg-dev"></i>Off <i class="lg-off"></i>Offline</span></div>
      <div class="vh-plan" data-plan="lights" data-light="lights"></div>
      <div class="vh-lstats"><span>${svg(P.clock, { s: 15 })}<b>4.0 h</b><i>lights on today</i></span><span>${svg(P.activity, { s: 15 })}<b>0.3 kWh</b><i>lights · since 00:00</i></span><span>${svg(P.moon, { s: 15 })}<b>16:38</b><i>Evening scene at sunset</i></span></div>
    </div>
    <div class="vh-card vh-lightlist"><div class="vh-ch"><div><h2>By room</h2><p>What each light is doing now</p></div></div>
      <ul class="vh-devlist vh-ldl">${LIGHTS.map(d => lrow(d, true)).join('')}</ul></div>
    <div class="vh-card vh-groupcard">
      <div class="vh-ch"><div><h2>${GROUP.name}</h2><p>Group · ${GROUP.ids.length} lights · ${GROUP.when}</p></div><span class="vh-gcount-s"><b>0</b> of ${GROUP.ids.length} on</span></div>
      <div class="vh-members-l">${GROUP.ids.map(id => { const d = DEVICES.find(x => x.id === id); return `<span><i>${svg(P[d.icon], { s: 15 })}</i><b>${d.name}</b><em>${roomOf(d)}</em></span>`; }).join('')}</div>
      <div class="vh-applyrow"><span>${OTHER_GROUPS.length + 1} groups in Maple House</span><button class="vh-btn" data-go="groups">View groups</button></div>
    </div>
  </section>`;

  const groups = () => `<section class="vh-view" data-v="groups" aria-label="Groups">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['lights', 'Lights'], ['groups', 'Groups'])}<div><h1>Groups</h1><p>Lights that turn on together · preview on the plan before you save</p></div><span class="vh-legend"><i class="lg-on"></i>On <i class="lg-dev"></i>Off</span></div>
    <div class="vh-card vh-plancard is-groups">
      <div class="vh-ch"><div><h2>Maple House</h2><p>${GROUP.name} · Living room and Bedroom</p></div><span class="vh-preview vh-gprev">Preview</span></div>
      <div class="vh-plan" data-plan="groups" data-light="lights"></div>
    </div>
    <div class="vh-card vh-gpanel">
      <div class="vh-ch"><div><h2>${GROUP.name}</h2><p>${GROUP.ids.length} lights · ${GROUP.ids.map(id => roomOf(DEVICES.find(d => d.id === id))).join(' and ')}</p></div>${pic('nora')}</div>
      <div class="vh-gcount"><b data-gcount>0</b><span>of ${GROUP.ids.length} on</span><i data-gnote>Both lights are off</i></div>
      <ul class="vh-glist">${GROUP.ids.map(id => { const d = LIGHTS.find(x => x.id === id); return `<li data-grow="${id}"><span class="vh-dl-i">${svg(P[d.icon], { s: 16 })}</span><span><b>${d.name}</b><i>${roomOf(d)} · ${d.where}</i></span><em data-gst="${id}">Off</em><span class="vh-glevel"><i style="--lv:${d.level / 100}"></i></span></li>`; }).join('')}</ul>
      <button class="vh-btn vh-gbtn" data-group-preview aria-pressed="false">${svg(P.power, { s: 16 })}<span>Preview on</span></button>
      <p class="vh-gfoot">Preview only · leaving Groups turns these lights off again</p>
      <div class="vh-gruns"><p class="vh-side-h">Last on</p><ul>${GROUP_RUNS.map(([w, by, u]) => `<li>${by === 'Nora' ? pic('nora') : `<span class="vh-dl-i">${svg(P.clock, { s: 14 })}</span>`}<span><b>${w}</b><i>${by}</i></span><em>${u}</em></li>`).join('')}</ul></div>
      <dl class="vh-gmeta"><div><dt>${svg(P.clock, { s: 14 })}Schedule</dt><dd>${GROUP.when}</dd></div><div><dt>${svg(P.sun, { s: 14 })}Saved levels</dt><dd>${GROUP.ids.map(id => LIGHTS.find(d => d.id === id).level + '%').join(' · ')}</dd></div>${OTHER_GROUPS.map(([n, d]) => `<div><dt>${svg(P.scenes, { s: 14 })}${n}</dt><dd>${d}</dd></div>`).join('')}</dl>
    </div>
    <div class="vh-row2">
      <div class="vh-card vh-outside"><div class="vh-ch"><div><h2>Not in this group</h2><p>Stay as they are</p></div></div>
        <ul class="vh-devlist">${LIGHTS.filter(d => !GROUP.ids.includes(d.id)).map(d => lrow(d)).join('')}</ul></div>
      <div class="vh-card vh-lnow"><div class="vh-ch"><div><h2>Lighting now</h2><p>Maple House · 14:20</p></div><span class="vh-pill" data-lnow-w></span></div>
        <div class="vh-lnow-n"><b data-lnow>0</b><span>of ${LIGHTS.length} lights on</span></div><p class="vh-lnow-r" data-lnow-r></p></div>
    </div>
  </section>`;

  const meta = rows => `<dl class="vh-gmeta">${rows.map(([i, t, v, a = '']) => `<div><dt>${svg(P[i], { s: 14 })}${t}</dt><dd${a}>${v}</dd></div>`).join('')}</dl>`;
  const robot = () => `<section class="vh-view" data-v="robot" aria-label="Robot vacuum">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['robot', 'Robot vacuum'])}<div><h1>Robot vacuum</h1><p>Docks in the Kitchen · ${ROOMS.length} rooms mapped · 86 m²</p></div><span class="vh-legend"><i class="lg-on"></i>Cleaned <i class="lg-dev"></i>Not yet</span></div>
    <div class="vh-card vh-plancard is-robot">
      <div class="vh-ch"><div><h2>Cleaning map</h2><p>Maple House · Kitchen selected</p></div><span class="vh-preview vh-cprev">Preview</span></div>
      <div class="vh-plan" data-plan="robot" data-light="robot"></div>
    </div>
    <div class="vh-col vh-botcol">
      <div class="vh-card vh-gpanel vh-bpanel">
        <div class="vh-ch"><div><h2>Kitchen</h2><p>Around the table · ${RUN.area} m²</p></div><span class="vh-pill vh-bstate" data-bot-state>Docked</span></div>
        <div class="vh-gcount vh-barea"><b data-area>0.0</b><span>of ${RUN.area} m² cleaned</span><span class="vh-bprog"><i data-prog></i></span></div>
        ${meta([['activity', 'Coverage', '0%', ' data-cov'], ['clock', 'Elapsed', `0:00 of ${RUN.min}:00`, ' data-elapsed'], ['battery', 'Battery', RUN.bat[0] + '%', ' data-bat']])}
        <button class="vh-btn vh-gbtn" data-go="run" data-viewrun disabled>${svg(P.map, { s: 16 })}<span>View run</span></button>
        <p class="vh-gfoot" data-bot-foot>Preview · an ${RUN.min} min clean, sped up</p>
      </div>
      <div class="vh-card vh-bsetup"><div class="vh-ch"><div><h2>Rooms</h2><p>Kitchen · ${ROOM_M2.kitchen} m² of ${Object.values(ROOM_M2).reduce((a, b) => a + b, 0)} m² selected</p></div></div>
        <ul class="vh-brooms">${['kitchen', 'living', 'bedroom', 'study', 'hall', 'bath'].map(id => `<li${id === 'kitchen' ? ' class="is-sel"' : ''} title="${ROOM_M2[id]} m²"><b>${ROOMS.find(r => r.id === id).name}</b></li>`).join('')}</ul>
        <p class="vh-side-h">Cleaning mode · standard suction</p>
        <span class="vh-seg"><button class="is-on">Vacuum</button><button>Vacuum &amp; mop</button><button>Mop</button></span></div>
      <div class="vh-card vh-recent"><div class="vh-ch"><div><h2>Recent cleans</h2></div><span class="vh-gcount-s">Last 7 days</span></div>
        <ul>${RECENT.slice(0, 2).map(([w, r, n, by]) => `<li>${PEOPLE[by] ? pic(by) : `<span class="vh-dl-i">${svg(P.clock, { s: 14 })}</span>`}<span><b>${r}</b><i>${w} · ${n}</i></span></li>`).join('')}</ul></div>
    </div>
  </section>`;

  const run = () => `<section class="vh-view" data-v="run" aria-label="Run details">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['robot', 'Robot vacuum'], ['run', 'Run details'])}<div><h1>Kitchen · Preview run</h1><p>Thu, Dec 3 · 14:20 – ${RUN.end} · the ${RUN.min} min clean replayed on the plan</p></div><span class="vh-legend"><i class="lg-on"></i>Cleaned <i class="lg-dev"></i>Dock</span></div>
    <div class="vh-card vh-plancard is-run">
      <div class="vh-ch"><div><h2>Coverage map</h2><p>Kitchen · ${PASSES} passes around the table and the counter</p></div><span class="vh-count"><b>100%</b> covered</span></div>
      <div class="vh-plan" data-plan="run" data-light="robot"></div>
    </div>
    <div class="vh-card vh-gpanel vh-rsum">
      <div class="vh-ch"><div><h2>Kitchen complete</h2><p>Preview · back on the dock at ${RUN.end}</p></div>${pic('nora')}</div>
      <div class="vh-gcount vh-barea"><b>${RUN.area}</b><span>m² cleaned</span><i>Every pass inside the kitchen walls</i></div>
      <div class="vh-rstats">${[['clock', `${RUN.min} min`, 'Time'], ['battery', `${RUN.bat[0]}% → ${RUN.bat[1]}%`, 'Battery'], ['robot', 'Vacuum', 'Mode'], ['activity', String(PASSES), 'Passes']].map(([i, v, l]) => `<span>${svg(P[i], { s: 15 })}<b>${v}</b><i>${l}</i></span>`).join('')}</div>
      <div class="vh-passes"><p class="vh-side-h">Passes, in order</p><ul>${PASS_ROWS.map(([y, len, at], i) => `<li><button class="vh-passb" data-pass="${i}" aria-label="Show pass ${i + 1} on the map"><span>Pass ${i + 1}</span><span class="vh-glevel"><i style="--lv:${(len / PASS_MAX).toFixed(3)}"></i></span><em>${clock8(at)}</em></button></li>`).join('')}</ul></div>
      ${meta([['home', 'Started by', 'Nora · preview'], ['rooms', 'Drove around', 'Dining table, counter'], ['clock', 'Next kitchen clean', 'Fri 10:00']])}
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'home-bg.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${rooms()}${activity()}${scenes()}${lights()}${groups()}${robot()}${run()}<div class="vh-toast" role="status">${svg(P.blinds, { s: 17 })}<span><b>Blinds preview closed</b><i>Living room stays at <span data-toast-v>25%</span> · nothing applied</i></span></div></div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    const st = { view: 'home', blinds: 25, applied: 25, scene: 'daylight', tip: false, group: false, clean: null };
    let toastT = 0;
    // leaving Rooms with the blinds still previewed closes the preview: the window stays as it was
    const toast = (on) => { clearTimeout(toastT); root.querySelector('[data-toast-v]').textContent = st.applied + '%'; root.classList.toggle('is-toast', on); if (on) toastT = setTimeout(() => toast(false), 2400); };

    const blinds = (v) => {
      st.blinds = Math.max(0, Math.min(100, Math.round(v)));
      root.style.setProperty('--blinds', st.blinds / 100);
      root.querySelectorAll('[data-blinds-val]').forEach(e => { e.textContent = st.blinds + '%'; });
      root.querySelectorAll('[data-blinds-input]').forEach(e => { e.value = st.blinds; });
      const prev = st.blinds !== st.applied;
      root.classList.toggle('is-bprev', prev);
      root.querySelectorAll('[data-blinds-was]').forEach(e => { e.textContent = prev ? `Preview · now ${st.applied}%` : ''; });
      root.querySelectorAll('[data-blinds-note]').forEach(e => { e.textContent = prev ? `Apply ${st.blinds}% to the window?` : 'Drag to preview on the plan'; });
      root.querySelectorAll('[data-blinds-apply], [data-blinds-cancel]').forEach(e => { e.disabled = !prev; });
    };
    const scene = (id) => {
      st.scene = id;
      root.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scene === id)));
      root.querySelector('[data-plan="scenes"]').dataset.light = id;
      root.querySelector('[data-scene-desc]').textContent = `${SCENES[id].name} · ${SCENES[id].desc}`;
      root.querySelector('[data-scene-list]').innerHTML = SCENES[id].changes.map(([n, v]) => `<li><span>${n}</span><b>${v}</b></li>`).join('');
    };
    // Ambient lights preview: both lights at their saved levels, on the plan, in the rows and in every count at once
    const group = (on) => {
      st.group = on; root.classList.toggle('is-gprev', on);
      root.querySelector('[data-plan="groups"]').dataset.light = on ? 'group' : 'lights';
      const b = root.querySelector('[data-group-preview]');
      b.setAttribute('aria-pressed', String(on)); b.querySelector('span').textContent = on ? 'Preview off' : 'Preview on';
      GROUP.ids.forEach(id => {
        const d = LIGHTS.find(x => x.id === id);
        root.querySelector(`[data-gst="${id}"]`).textContent = on ? `On · ${d.level}%` : 'Off';
        root.querySelector(`[data-grow="${id}"]`).classList.toggle('is-on', on);
      });
      root.querySelector('[data-gcount]').textContent = on ? GROUP.ids.length : 0;
      root.querySelector('[data-gnote]').textContent = on ? 'Previewing at saved levels' : 'Both lights are off';
      const lit = LIGHTS.filter(d => LIGHT_ON.includes(d.id) || (on && GROUP.ids.includes(d.id)));
      root.querySelector('[data-lnow]').textContent = lit.length;
      root.querySelector('[data-lnow-w]').textContent = lit.reduce((s, d) => s + d.w, 0) + ' W';
      root.querySelector('[data-lnow-r]').textContent = lit.map(d => `${roomOf(d)} ${d.level}%`).join(' · ');
    };
    // the robot at t ms of the replay (null: docked, no stripes); the robot plan, the stripes and every number read one pose
    const bot = root.querySelector('[data-plan="robot"] .vh-bot');
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { e.textContent = v; });
    const clean = (t) => {
      st.clean = t;
      const on = t !== null, k = on ? Math.min(1, Math.max(0, t / RUN.ms)) : 0, done = k >= 1;
      const p = pose(PATH_LEN * k), frac = p.cleaned / CLEAN_LEN;
      root.classList.toggle('is-cleaning', on && !done); root.classList.toggle('is-cdone', done);
      bot.setAttribute('transform', on && !done && t > 0 ? `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.ang})` : `translate(${PATH[0][0]} ${PATH[0][1]}) rotate(180)`);
      root.querySelectorAll('[data-plan="robot"] [data-stripe]').forEach(s => {
        const r = STRIPES[+s.dataset.stripe], len = Math.max(0, Math.min(r.len, p.cleaned - r.cAt));
        s.style.strokeDasharray = `${len.toFixed(2)} 9999`; s.style.visibility = len > 0 ? '' : 'hidden';
      });
      const area = frac >= 1 ? String(RUN.area) : (RUN.area * frac).toFixed(1), sec = Math.round(RUN.min * 60 * k);
      put('[data-area]', area); put('[data-area-chip]', area + ' m²');
      put('[data-cov]', Math.round(frac * 100) + '%');
      put('[data-elapsed]', `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')} of ${RUN.min}:00`);
      put('[data-bat]', Math.round(RUN.bat[0] - (RUN.bat[0] - RUN.bat[1]) * k) + '%');
      put('[data-bot-state]', done ? 'Kitchen complete' : on ? 'Cleaning preview' : 'Docked');
      put('[data-bot-foot]', done ? `Back on the dock · ${RUN.area} m² in ${RUN.min} min` : `Preview · an ${RUN.min} min clean, sped up`);
      root.querySelector('[data-prog]').style.width = (frac * 100).toFixed(2) + '%';
      root.querySelector('[data-viewrun]').disabled = !done;
    };
    let raf = 0;
    // Preview clean: the robot waits RUN.wait for the screen, then drives the whole path in RUN.ms
    const start = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now() + RUN.wait;
      const tick = () => { const t = performance.now() - t0; clean(Math.max(0, t)); if (t < RUN.ms) raf = requestAnimationFrame(tick); };
      clean(0); raf = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(raf); clean(null); };
    // Run details: a pass in the list lights its stripe on the coverage map and names it in the chip under the kitchen
    const runPlan = root.querySelector('[data-plan="run"]');
    const passOn = (i) => {
      runPlan.classList.toggle('is-pass', i !== null);
      root.querySelectorAll('[data-phl]').forEach(p => p.classList.toggle('is-on', +p.dataset.phl === i));
      root.querySelectorAll('[data-pass]').forEach(b => b.classList.toggle('is-on', +b.dataset.pass === i));
      if (i !== null) { put('[data-pass-k]', `Pass ${i + 1}`); put('[data-pass-v]', `started ${clock8(PASS_ROWS[i][2])}`); }
    };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another (Activity also wipes its lanes in from the left)
    const go = (v, enter = true) => {
      if (st.view === 'rooms' && v !== 'rooms' && st.blinds !== st.applied) { blinds(st.applied); toast(true); }
      if (v === 'groups' || st.view === 'groups') group(false);   // the preview lives only on Groups: Home and Lights close it, a new visit starts at 0 of 2
      if (v !== 'robot' && v !== 'run' && st.clean !== null) stop();   // the clean preview lives on Robot and Run details: anything else docks the robot
      if (st.view === 'run' && v !== 'run') passOn(null);
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks: a fast second click lands on the new one
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), v === 'activity' ? 1600 : 1200);   // the cards are up by 0.9 s (Activity's lanes by 1.55 s): the view leaves its animation layer once it and the reel camera have settled
      }
      const nav = ['lights', 'groups', 'robot', 'run'].includes(v) ? 'home' : v;   // Lights, Groups, Robot and Run details sit under Home
      root.querySelectorAll('.vh-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === nav ? 'page' : 'false'));
    };
    // the marker and the tooltip stand at hour h (snapped to 10 minutes); the reel reads 19:00
    const tip = (on, h = TIP_AT) => {
      st.tip = on; root.classList.toggle('is-tip', on);
      root.querySelectorAll('.vh-tl-axis span[data-h]').forEach(e => e.classList.toggle('is-under', on && Math.abs(+e.dataset.h - Math.round(h * 6) / 6) < 1.4));
      if (!on) return;
      h = Math.min(START + 24 - 1 / 6, Math.max(START, Math.round(h * 6) / 6));
      const mark = root.querySelector('.vh-mark'), box = root.querySelector('.vh-tip');
      mark.style.left = box.style.left = hx(h); mark.querySelector('span').textContent = clock(h);
      box.style.marginLeft = h > START + 17 ? '-250px' : '';   // near Now the tooltip opens to the left
      box.innerHTML = tipBody(h);
    };
    // the devices on the Home plan light up one by one; the count stays at 6
    const intro = (delay = 0) => root.querySelectorAll('[data-plan="home"] .vh-dev:not(.is-off)').forEach((d, i) => later(() => {
      d.classList.remove('is-ping'); void d.getBBox(); d.classList.add('is-ping'); later(() => d.classList.remove('is-ping'), 620);
    }, delay + i * 150));
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter, .is-ping').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-ping'));
      clearTimeout(toastT); root.classList.remove('is-toast');
      tip(false); st.applied = 25; blinds(25); scene('daylight'); group(false); stop(); go('home', false);
    };

    root.addEventListener('pointerover', e => { const b = e.target.closest('[data-pass]'); if (b) passOn(+b.dataset.pass); else if (!e.target.closest('.vh-passes')) passOn(null); });
    root.addEventListener('focusin', e => { const b = e.target.closest('[data-pass]'); passOn(b ? +b.dataset.pass : null); });
    root.addEventListener('click', e => {
      if (e.target.closest('[data-clean]')) { go('robot'); return start(); }
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const r = e.target.closest('[data-plan="home"] .vh-room[data-room="living"]'); if (r) return go('rooms');
      const s = e.target.closest('[data-scene]'); if (s) return scene(s.dataset.scene);
      if (e.target.closest('[data-blinds-apply]')) { st.applied = st.blinds; return blinds(st.blinds); }
      if (e.target.closest('[data-blinds-cancel]')) return blinds(st.applied);
      if (e.target.closest('[data-group-preview]')) return group(!st.group);
      const t = e.target.closest('.vh-tog'); if (t) t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true'));
    });
    root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.vh-room[data-room="living"]')) { e.preventDefault(); go('rooms'); } });
    const input = root.querySelector('[data-blinds-input]');
    input.addEventListener('input', () => blinds(+input.value));
    const row = root.querySelector('.vh-arow[data-row="living"] .vh-lanes');
    const hourAt = e => { const r = row.getBoundingClientRect(); return START + 24 * (e.clientX - r.left) / r.width; };
    row.addEventListener('pointermove', e => tip(true, hourAt(e)));
    row.addEventListener('pointerleave', () => tip(false));

    root.querySelectorAll('.vh-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vh = { go, blinds, scene, tip, toast, intro, group, clean, start, stop, passOn, reset, state: st, run: { ...RUN, PATH_LEN, CLEAN_LEN } };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
