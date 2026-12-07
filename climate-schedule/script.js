// VECTOR Home — zero dependencies.
// <section class="vh" data-assets="assets/"></section> becomes the dashboard of Maple House on Thu, Dec 3, 14:20.
// Home: the floor plan with its devices, the living room, climate and today's activity.
// Rooms: the living room picked on the plan; the Blinds slider previews daylight in the room on the plan and in the window until it is applied —
// leaving Rooms without Apply closes the preview and the blinds stay as they were.
// Activity: the last 24 hours of every device by room; a hover on the timeline names the devices that were on.
// Scenes: Daylight, Reading and Evening preview their light on the plan before they are applied.
// Climate (Open on the Climate card): the hall thermostat, every room's temperature on the plan, today's curve and the eco schedule;
// Schedule: the heating day on a 30-minute scale — the start of Morning is a handle (drag or arrow keys) that previews the new
// start in the blocks, the periods and the warm-up summary; Weekdays and Weekend keep their own draft while Schedule is open,
// leaving Schedule closes the preview and the saved times come back.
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
  ].map(([id, name, room, icon, x, y, online]) => ({ id, name, room, icon, x, y, online }));
  // where a device names itself on the zoomed Rooms plan: [dx, dy, anchor]
  const LABEL = { blinds: [-18, 4, 'end'], lamp: [-18, 4, 'end'], purifier: [18, 4, 'start'] };
  const ONLINE = DEVICES.filter(d => d.online).length;
  // what each device is doing now, 14:20
  const NOW_STATE = { blinds: '25%', lamp: 'Off', purifier: 'Auto · 2', pendant: 'On · 70%', thermo: 'Heating to 22°', strip: 'Off', desk: 'Offline since 17:32' };
  const ON_NOW = ['purifier', 'pendant', 'thermo'];
  // the thermostat names itself on the Climate and Schedule plans
  const CLABEL = { thermo: [-18, 4, 'end'] };
  const HEATED = key => key === 'climate' || key === 'splan';
  // how warm a room reads on the heat plan, 19.5° → 23°
  const heat = r => Math.max(0, Math.min(1, (parseFloat(r.temp) - 19.5) / 3.5)).toFixed(2);

  // heating, 14:20: the hall thermostat holds 22° since Nora came home at 11:40 (the schedule's Day is 19°)
  const NOW_H = 14 + 20 / 60;
  const CLIMATE = { now: 21.4, target: 22, by: '15:00', from: 19.5, hum: '44%', out: '7°', pm: 6 };
  // indoor temperature since 00:00 [hour, °] and the target it followed [from hour, °]
  const HIST = [[0, 19], [2, 18.6], [4, 18.3], [6.33, 18.1], [7, 18.5], [7.5, 20.1], [8, 21.3], [8.5, 21.9], [9, 21.8], [10, 20.6], [11, 19.8], [11.67, 19.5], [12.33, 20.3], [13, 20.8], [13.67, 21.1], [NOW_H, 21.4]];
  const TARGET = [[0, 18], [7, 22], [9, 19], [11.67, 22], [23, 18], [24, 18]];
  // the heating schedule: [id, name, from, to, °]; Night runs over midnight and ends where Morning starts
  const SCHED = {
    weekdays: { label: 'Weekdays', days: 'Mon – Fri', periods: [['morning', 'Morning', 7, 9, 22], ['day', 'Day', 9, 17, 19], ['evening', 'Evening', 17, 23, 22], ['night', 'Night', 23, 7, 18]] },
    weekend: { label: 'Weekend', days: 'Sat – Sun', periods: [['morning', 'Morning', 8.5, 11, 22], ['day', 'Day', 11, 18, 21], ['evening', 'Evening', 18, 23.5, 22], ['night', 'Night', 23.5, 8.5, 18]] },
  };
  const WARM_UP = 40 / 60;   // the flat warms from 18° to 22° in about 40 minutes
  const MORNING_MIN = 5;     // the earliest Morning may start
  const kind = t => (t >= 22 ? 'comfort' : t <= 18 ? 'night' : 'eco');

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
  const VIEWBOX = {};
  const plan = (key) => {
    const room = r => `<g class="vh-room" data-room="${r.id}" style="--heat:${heat(r)}"${r.id === 'living' ? ' role="button" tabindex="0" aria-label="Open Living room"' : ''}>
      <rect class="vh-floor" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>
      <text class="vh-rname" x="${r.x + 14}" y="${r.y + 24}">${r.name}</text>
      <text class="vh-rsub" x="${r.x + 14}" y="${r.y + 40}">${r.temp}${r.id === 'living' && !HEATED(key) ? ' · 3 devices' : ''}</text>${r.id === 'living' ? `<rect class="vh-sel" x="${r.x + 6}" y="${r.y + 6}" width="${r.w - 12}" height="${r.h - 12}" rx="8"/>` : ''}</g>`;
    const clip = r => `<clipPath id="vh-c-${key}-${r.id}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></clipPath>`;
    const glow = (id, room, cx, cy, r, g, extra = '') => `<circle class="vh-l" data-l="${id}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#vh-g-${key}-${g})" clip-path="url(#vh-c-${key}-${room})"${extra}/>`;
    const LB = HEATED(key) ? CLABEL : LABEL;
    const dev = (d, i) => `<g class="vh-dev${d.online ? '' : ' is-off'}" data-dev="${d.id}" style="--i:${i}" transform="translate(${d.x} ${d.y})">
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
      <g class="vh-devs">${DEVICES.map(dev).join('')}</g>
      <g class="vh-pchip" transform="translate(506 224)"><rect width="104" height="28" rx="14"/><text x="14" y="18.5"><tspan class="vh-pchip-k">Blinds</tspan> <tspan class="vh-pchip-v" data-blinds-val>25%</tspan></text></g>
    </svg>`;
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
      <div class="vh-card vh-roomcard">
        <div class="vh-ch"><div><h2>Living room</h2><p>21.4° · 44% · 3 devices</p></div><button class="vh-ghost" data-go="rooms">Open</button></div>
        <div class="vh-tiles">${tile('blinds', 'Blinds', '25%', 'Morning scene', false)}${tile('lamp', 'Floor lamp', 'Off', 'Last on 08:00', false)}${tile('purifier', 'Air purifier', 'Auto', 'PM2.5 · 6', true)}</div>
        <div class="vh-sceneline"><span>Scene</span>${['daylight', 'reading', 'evening'].map(s => `<button data-go="scenes">${svg(P[SCENES[s].icon], { s: 14 })}${SCENES[s].name}</button>`).join('')}</div>
      </div>
      <div class="vh-card vh-devcard">
        <div class="vh-ch"><div><h2>Devices</h2><p><span data-online>${ONLINE}</span> of ${DEVICES.length} online · ${ON_NOW.length} on now</p></div></div>
        <ul class="vh-devlist">${DEVICES.map(d => `<li class="${d.online ? (ON_NOW.includes(d.id) ? 'is-on' : '') : 'is-off'}"><span class="vh-dl-i">${svg(P[d.icon], { s: 15 })}</span><b>${d.name}</b><i>${ROOMS.find(r => r.id === d.room).name}</i><em>${NOW_STATE[d.id]}</em></li>`).join('')}</ul>
      </div>
      <div class="vh-card vh-climate">
        <div class="vh-ch"><div><h2>Climate</h2><p>Heating · eco schedule</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span><button class="vh-ghost" data-go="climate">Open</button></div>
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
  const pct = h => (h / 24 * 100).toFixed(3) + '%';
  const span = (a, b) => (b > a ? b - a : b + 24 - a);
  const dur = h => (h % 1 ? h.toFixed(1) : h) + ' h';
  const deg = t => `${t}<sup>°</sup>`;
  // the blocks of a day on a 24-hour bar; Night is drawn twice: up to Morning and from its own start to midnight
  const segs = (day, m) => SCHED[day].periods.flatMap(([id, n, a, b, t]) => {
    if (id === 'morning') a = m;
    if (id === 'night') return [[id, n, 0, m, t], ['night2', n, a, 24, t]];
    return [[id, n, a, b, t]];
  });
  const mini = (day, m) => segs(day, m).map(([id, , a, b, t]) => `<i class="is-${kind(t)}" style="left:${pct(a)};width:${pct(b - a)}"></i>`).join('');

  // today's curve: the indoor line, the area under it and the target steps on a 17°–23° chart
  const chart = () => {
    const x = h => (h / 24 * 240).toFixed(2), y = t => ((23 - t) / 6 * 100).toFixed(2);
    const line = HIST.map(([h, t], i) => `${i ? 'L' : 'M'}${x(h)} ${y(t)}`).join(' ');
    // the target as one stepped line between hours a and b
    const steps = (a, b) => TARGET.reduce((d, [h, t], i) => {
      const s0 = Math.max(h, a), s1 = Math.min(i < TARGET.length - 1 ? TARGET[i + 1][0] : 24, b);
      return s1 <= s0 ? d : d + (d ? ` V${y(t)} H${x(s1)}` : `M${x(s0)} ${y(t)} H${x(s1)}`);
    }, '');
    return `<div class="vh-chart">
      <div class="vh-chart-y"><span>23°</span><span>21°</span><span>19°</span><span>17°</span></div>
      <div class="vh-chart-plot">
        <svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="vh-histfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB866" stop-opacity=".34"/><stop offset="1" stop-color="#FFB866" stop-opacity="0"/></linearGradient></defs>
          ${[23, 21, 19, 17].map(t => `<path class="vh-grid" d="M0 ${y(t)} H240"/>`).join('')}
          <path class="vh-tgt" d="${steps(0, NOW_H)}"/><path class="vh-tgt is-next" d="${steps(NOW_H, 24)}"/>
          <path class="vh-area" d="${line} L${x(NOW_H)} 100 L0 100 Z"/><path class="vh-line" d="${line}"/>
          <path class="vh-nowline" d="M${x(NOW_H)} 0 V100"/>
        </svg>
        <span class="vh-chart-dot" style="left:${pct(NOW_H)};top:${y(CLIMATE.now)}%"></span>
        <span class="vh-chart-tag" style="left:${pct(NOW_H)};top:${y(CLIMATE.now)}%">${CLIMATE.now}° now</span>
        <span class="vh-chart-mark" style="left:${pct(11.67)}"><i>${pic('nora')}</i>11:40 · hold 22°</span>
      </div>
      <div class="vh-chart-x"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
    </div>`;
  };

  const climate = () => `<section class="vh-view" data-v="climate" aria-label="Climate">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['climate', 'Climate'])}<div><h1>Climate</h1><p>Heating · eco schedule · Hall thermostat · Thu 14:20</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}Air good</span><span class="vh-count"><b>Heating</b> to ${CLIMATE.target}°</span></div>
    <div class="vh-card vh-plancard is-climate">
      <div class="vh-ch"><div><h2>Temperature by room</h2><p>Live · ${ROOMS.length} rooms · the hall thermostat leads</p></div><span class="vh-heatleg"><span>19°</span><i></i><span>23°</span></span></div>
      <div class="vh-plan" data-plan="climate" data-light="climate"></div>
    </div>
    <div class="vh-card vh-hist">
      <div class="vh-ch"><div><h2>Today</h2><p>Indoor temperature and target since 00:00</p></div><span class="vh-legend"><i class="lg-on"></i>Indoor <i class="lg-tgt"></i>Target</span></div>
      ${chart()}
    </div>
    <div class="vh-col">
      <div class="vh-card vh-cnow">
        <div class="vh-ch"><div><h2>Hall thermostat</h2><p>Heating · comfort hold</p></div><span class="vh-pill is-sun">${svg(P.thermo, { s: 13 })}Heating</span></div>
        <div class="vh-cbig"><span><i>Now</i><b>${deg(CLIMATE.now)}</b></span><span class="vh-cto">${svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { s: 22 })}</span><span><i>Target</i><b class="is-tgt">${deg(CLIMATE.target)}</b></span></div>
        <div class="vh-cbar"><i style="--p:${((CLIMATE.now - CLIMATE.from) / (CLIMATE.target - CLIMATE.from)).toFixed(2)}"></i></div>
        <p class="vh-cnote">${pic('nora')}<span><b>${CLIMATE.target}° by ${CLIMATE.by}</b><i>Nora came home at 11:40 · schedule again at 17:00</i></span></p>
      </div>
      <div class="vh-card vh-air">
        <div class="vh-ch"><div><h2>Air</h2><p>Living room purifier · auto</p></div></div>
        <div class="vh-airgrid"><span>${svg(P.drop, { s: 16 })}<b>${CLIMATE.hum}</b><i>Humidity</i></span><span>${svg(P.cloud, { s: 16 })}<b>${CLIMATE.out}</b><i>Outside</i></span><span>${svg(P.leaf, { s: 16 })}<b>PM2.5 · ${CLIMATE.pm}</b><i>Good</i></span></div>
      </div>
      <div class="vh-card vh-eco">
        <div class="vh-ch"><div><h2>Eco schedule</h2><p>Weekdays · 4 periods · 18°–22°</p></div><span class="vh-pill">${svg(P.leaf, { s: 13 })}On</span></div>
        <div class="vh-ecobar">${mini('weekdays', 7)}<em style="left:${pct(NOW_H)}"></em></div>
        <div class="vh-ecoax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <dl class="vh-econext"><div><dt>Next</dt><dd>Evening · 22° at 17:00</dd></div><div><dt>Tomorrow</dt><dd>Morning · 22° at 07:00</dd></div></dl>
        <div class="vh-applyrow"><span>Edited by Nora · Mon 19:05</span><button class="vh-btn" data-go="schedule">View schedule</button></div>
      </div>
    </div>
  </section>`;

  const schedule = () => `<section class="vh-view" data-v="schedule" aria-label="Schedule">
    <div class="vh-vh">${crumbs(['home', 'Home'], ['climate', 'Climate'], ['schedule', 'Schedule'])}<div><h1>Schedule</h1><p>Heating · Hall thermostat · the day in 30-minute steps</p></div><span class="vh-legend"><i class="lg-comfort"></i>Comfort 22° <i class="lg-eco"></i>Eco <i class="lg-night"></i>Night 18°</span></div>
    <div class="vh-card vh-tlcard">
      <div class="vh-ch"><div><h2>Heating schedule</h2><p data-sdays></p></div><span class="vh-edited">${pic('nora')}Edited by Nora · Mon 19:05</span><span class="vh-seg" role="tablist" aria-label="Days">${Object.entries(SCHED).map(([id, d]) => `<button role="tab" data-day="${id}">${d.label}</button>`).join('')}</span></div>
      <div class="vh-sc">
        <div class="vh-sc-y">${[22, 19, 18].map(t => `<span style="--h:${(t - 16) / 7}">${t}°</span>`).join('')}</div>
        <div class="vh-sc-track">
          <div class="vh-sc-axis">${[0, 3, 6, 9, 12, 15, 18, 21, 24].map(h => `<span style="left:${pct(h)}">${clock(h === 24 ? 0 : h)}</span>`).join('')}</div>
          <div class="vh-sc-body" data-scale>
            <div class="vh-sc-lv">${[22, 19, 18].map(t => `<i style="--h:${(t - 16) / 7}"></i>`).join('')}</div>
            <div class="vh-blocks" data-blocks></div>
            <div class="vh-sc-now" style="left:${pct(NOW_H)}"><span>Now 14:20</span></div>
            <div class="vh-handle" data-handle role="slider" tabindex="0" aria-orientation="horizontal"><span class="vh-htag" data-htag></span><i class="vh-hline"></i><i class="vh-knob"></i></div>
          </div>
          <div class="vh-ticks">${Array.from({ length: 49 }, (_, i) => `<i data-tick="${i / 2}" class="${i % 6 === 0 ? 'is-3h' : i % 2 === 0 ? 'is-h' : ''}" style="left:${pct(i / 2)}"></i>`).join('')}</div>
        </div>
      </div>
      <div class="vh-sc-foot"><span>${svg(P.clock, { s: 14 })}Drag the start of Morning · arrow keys move it 30 min</span><span>${svg(P.leaf, { s: 14 })}Eco keeps 18°–19° while the flat sleeps or is empty</span></div>
    </div>
    <div class="vh-srow">
      <div class="vh-card vh-snow">
        <div class="vh-ch"><div><h2>Hall now</h2><p>Thu 14:20 · heating</p></div></div>
        <div class="vh-snow-n"><b>${deg(CLIMATE.now)}</b><span><i>Target</i><em>${CLIMATE.target}° by ${CLIMATE.by}</em></span></div>
        <p class="vh-snow-s">${svg(P.clock, { s: 14 })}<span>Schedule now: <b>Day · 19°</b><i>on hold while Nora is home</i></span></p>
        <dl class="vh-wdl"><div><dt>Next</dt><dd>Evening · 22° at 17:00</dd></div><div><dt>Humidity</dt><dd>${CLIMATE.hum}</dd></div></dl>
      </div>
      <div class="vh-card vh-warm">
        <div class="vh-ch"><div><h2>Morning warm-up</h2><p data-wdays></p></div><span class="vh-preview vh-sprev">Preview</span></div>
        <div class="vh-res" data-res><span data-res-day></span><i>·</i><b data-res-t></b><i>·</i><span data-res-c></span></div>
        <dl class="vh-wdl"><div><dt>${svg(P.thermo, { s: 14 })}Heating starts</dt><dd data-w-start></dd></div><div><dt>${svg(P.sun, { s: 14 })}Morning</dt><dd data-w-morning></dd></div><div><dt>${svg(P.moon, { s: 14 })}Night</dt><dd data-w-night></dd></div></dl>
        <p class="vh-wnote" data-w-note></p>
      </div>
      <div class="vh-card vh-periods">
        <div class="vh-ch"><div><h2>Periods</h2><p data-pdays></p></div></div>
        <ul data-periods></ul>
      </div>
      <div class="vh-card vh-splan">
        <div class="vh-ch"><div><h2>Maple House</h2><p>Hall thermostat · ${ROOMS.length} rooms</p></div></div>
        <div class="vh-plan" data-plan="splan" data-light="climate"></div>
      </div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vh-bg', A + 'home-bg.jpg')}<div class="vh-tint"></div><div class="vh-shell">${side()}<main class="vh-main">${top()}<div class="vh-views">${home()}${rooms()}${activity()}${scenes()}${climate()}${schedule()}<div class="vh-toast" role="status">${svg(P.blinds, { s: 17 })}<span><b>Blinds preview closed</b><i>Living room stays at <span data-toast-v>25%</span> · nothing applied</i></span></div></div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    const st = { view: 'home', blinds: 25, applied: 25, scene: 'daylight', tip: false, day: 'weekdays', draft: {} };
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
    // ——— the schedule: a draft start of Morning per day, saved times in SCHED ———
    const saved = day => SCHED[day].periods[0][2];
    const startOf = day => (day in st.draft ? st.draft[day] : saved(day));
    const maxStart = day => SCHED[day].periods[0][3] - .5;
    const snap = h => Math.round(h * 2) / 2;
    const scale = root.querySelector('[data-scale]'), handle = root.querySelector('[data-handle]');
    // the day's blocks, built once per day; a drag only moves the Morning and Night edges
    const blocksOf = day => {
      root.querySelector('[data-blocks]').innerHTML = segs(day, startOf(day)).map(([id, n, a, b, t]) => `<div class="vh-blk is-${kind(t)}" data-p="${id}" style="left:${pct(a)};width:${pct(b - a)};--h:${((t - 16) / 7).toFixed(3)}">${id === 'night2' ? '' : `<b>${n}</b><i>${t}°</i>`}</div>`).join('');
    };
    // at = where the handle and the block edges stand (follows the pointer); the texts read the 30-minute step it will land on
    const morning = (at, live = false) => {
      const day = st.day, h = snap(at), [, , , end, t] = SCHED[day].periods[0], night = SCHED[day].periods[3];
      if (h === saved(day)) delete st.draft[day]; else st.draft[day] = h;
      const x = live ? at : h;
      handle.style.left = pct(x);
      const m = root.querySelector('[data-p="morning"]'), n = root.querySelector('[data-p="night"]');
      m.style.left = pct(x); m.style.width = pct(end - x); n.style.width = pct(x);
      root.querySelectorAll('[data-tick]').forEach(e => e.classList.toggle('is-at', +e.dataset.tick === h));
      handle.querySelector('[data-htag]').textContent = clock(h);
      handle.setAttribute('aria-valuenow', h); handle.setAttribute('aria-valuetext', `${SCHED[day].label} Morning starts ${clock(h)}`);
      root.querySelector('[data-res-day]').textContent = SCHED[day].label;
      root.querySelector('[data-res-t]').textContent = clock(h);
      root.querySelector('[data-res-c]').textContent = t + '°';
      root.querySelector('[data-w-start]').textContent = `${clock(h - WARM_UP)} · ${night[4]}° → ${t}°`;
      root.querySelector('[data-w-morning]').textContent = `${clock(h)}–${clock(end)} · ${dur(end - h)}`;
      root.querySelector('[data-w-night]').textContent = `${clock(night[2])}–${clock(h)} · ${dur(span(night[2], h))}`;
      const prev = Object.keys(st.draft).length > 0;
      root.classList.toggle('is-sprev', prev);
      root.querySelector('[data-res]').classList.toggle('is-new', day in st.draft);
      root.querySelector('[data-w-note]').textContent = prev ? `Preview only · leaving Schedule keeps ${Object.keys(SCHED).map(d => `${SCHED[d].label.toLowerCase()} at ${clock(saved(d))}`).join(', ')}` : 'Saved · drag the start of Morning to preview';
      root.querySelector('[data-periods]').innerHTML = SCHED[day].periods.map(([id, nm, a, b, tt]) => {
        if (id === 'morning') a = h; if (id === 'night') b = h;
        return `<li class="is-${kind(tt)}${(id === 'morning' || id === 'night') && day in st.draft ? ' is-new' : ''}" data-row="${id}"><i></i><b>${nm}</b><span>${clock(a)}–${clock(b)}</span><em>${tt}°</em><small>${dur(span(a, b))}</small></li>`;
      }).join('');
    };
    const day = (d) => {
      st.day = d;
      root.querySelectorAll('[data-day]').forEach(b => { b.classList.toggle('is-on', b.dataset.day === d); b.setAttribute('aria-selected', String(b.dataset.day === d)); });
      root.querySelectorAll('[data-sdays]').forEach(e => { e.textContent = `${SCHED[d].days} · 4 periods · steps of 30 min`; });
      root.querySelectorAll('[data-wdays], [data-pdays]').forEach(e => { e.textContent = `${SCHED[d].label} · ${SCHED[d].days}`; });
      root.querySelector('.vh-sc-now').hidden = d !== 'weekdays';   // today is a Thursday
      handle.setAttribute('aria-valuemin', MORNING_MIN); handle.setAttribute('aria-valuemax', maxStart(d)); handle.setAttribute('aria-label', `${SCHED[d].label}: start of Morning`);
      blocksOf(d); morning(startOf(d));
    };
    // the drafts live only while Schedule is open
    const closeDraft = () => { st.draft = {}; day('weekdays'); };
    let drag = null;
    const hourAtX = cx => { const r = scale.getBoundingClientRect(); return Math.max(MORNING_MIN, Math.min(maxStart(st.day), 24 * (cx - r.left) / r.width)); };
    const endDrag = () => {
      if (!drag) return;
      if (handle.hasPointerCapture(drag.id)) handle.releasePointerCapture(drag.id);
      drag = null; root.classList.remove('is-drag');
      morning(startOf(st.day));   // the marker lands on its 30-minute step
    };
    handle.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault(); handle.focus({ preventScroll: true });
      drag = { id: e.pointerId, dx: e.clientX - handle.getBoundingClientRect().left - handle.getBoundingClientRect().width / 2 };
      // a real pointer is captured until it lets go; the demo's synthetic events are not (Chrome would drop the capture at once and end the drag)
      if (e.isTrusted) try { handle.setPointerCapture(e.pointerId); } catch (_) { /* no active pointer */ }
      root.classList.add('is-drag');
    });
    handle.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) morning(hourAtX(e.clientX - drag.dx), true); });
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
    handle.addEventListener('lostpointercapture', e => { if (e.isTrusted) endDrag(); });
    handle.addEventListener('keydown', e => {
      const k = { ArrowLeft: -.5, ArrowDown: -.5, ArrowRight: .5, ArrowUp: .5 }[e.key];
      const h = k ? startOf(st.day) + k : e.key === 'Home' ? MORNING_MIN : e.key === 'End' ? maxStart(st.day) : null;
      if (h === null) return;
      e.preventDefault(); morning(Math.max(MORNING_MIN, Math.min(maxStart(st.day), h)));
    });

    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another (Activity also wipes its lanes in from the left)
    const go = (v, enter = true) => {
      if (st.view === 'rooms' && v !== 'rooms' && st.blinds !== st.applied) { blinds(st.applied); toast(true); }
      if (v === 'schedule' && st.view !== 'schedule') closeDraft();   // a new visit starts from the saved times
      const leaving = st.view === 'schedule' && v !== 'schedule';
      endDrag();
      const prev = root.querySelector('.vh-view.is-on'), next = root.querySelector(`.vh-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vh-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; if (leaving) closeDraft(); }, 160);   // the fading view takes no clicks; its draft closes once it is gone
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), v === 'activity' ? 1600 : 1200);
      } else if (leaving) closeDraft();
      const nav = v === 'climate' || v === 'schedule' ? 'home' : v;   // Climate and Schedule sit under Home (Climate → Open)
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
      tip(false); st.applied = 25; blinds(25); scene('daylight'); closeDraft(); go('home', false);
    };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const r = e.target.closest('[data-plan="home"] .vh-room[data-room="living"]'); if (r) return go('rooms');
      const s = e.target.closest('[data-scene]'); if (s) return scene(s.dataset.scene);
      const d = e.target.closest('[data-day]'); if (d) return day(d.dataset.day);
      if (e.target.closest('[data-blinds-apply]')) { st.applied = st.blinds; return blinds(st.blinds); }
      if (e.target.closest('[data-blinds-cancel]')) return blinds(st.applied);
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
    root.vh = { go, blinds, scene, tip, toast, intro, day, morning, reset, state: st };
  };

  document.querySelectorAll('.vh').forEach(mount);
})();
