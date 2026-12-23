# VECTOR Home

**An interactive smart home dashboard. Adjust the blinds, inspect device activity, and preview lighting scenes.**

![VECTOR Home preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home](https://veraetogrex-portfolio.github.io/vector-home/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/mockup/vector-home.html)

A smart home dashboard on smoked glass over the living room: the floor plan of the flat with its devices, a blinds slider that previews daylight in the room on the plan and in the window until it is applied, a 24-hour device timeline whose tooltip names what was on, and lighting scenes previewed on the same plan. Vanilla HTML/CSS/JS, zero dependencies.

## All VECTOR Home screens

One app, one repo. Each folder is a full copy of the dashboard with one more feature on top; Rooms, Activity and Scenes work in all of them. `inventory/` is the app's My Stuff section on its own: the things you own with their receipts and warranty cards.

| Feature | Live demo | Code |
|---|---|---|
| Blinds, activity timeline, lighting scenes | [vector-home](https://veraetogrex-portfolio.github.io/vector-home/) | [root](./) |
| Lighting groups: two lamps in two rooms on at once | [vector-home/lighting-groups](https://veraetogrex-portfolio.github.io/vector-home/lighting-groups/) | [`lighting-groups/`](lighting-groups/) |
| Climate schedule: drag the heating start on a 30-minute scale | [vector-home/climate-schedule](https://veraetogrex-portfolio.github.io/vector-home/climate-schedule/) | [`climate-schedule/`](climate-schedule/) |
| Robot vacuum: preview a kitchen clean on the plan, then its run report | [vector-home/kitchen-clean](https://veraetogrex-portfolio.github.io/vector-home/kitchen-clean/) | [`kitchen-clean/`](kitchen-clean/) |
| Front door camera: replay the clip of a parcel left on the mat, then its event page | [vector-home/package-door](https://veraetogrex-portfolio.github.io/vector-home/package-door/) | [`package-door/`](package-door/) |
| Sound by room: move the playing track from the living room speaker to the kitchen and back, same position and queue | [vector-home/audio-rooms](https://veraetogrex-portfolio.github.io/vector-home/audio-rooms/) | [`audio-rooms/`](audio-rooms/) |
| Night Path: preview the walk from the bedroom to the bathroom — floor lights turn on ahead and go dark behind, each sensor linked to its zone | [vector-home/night-path](https://veraetogrex-portfolio.github.io/vector-home/night-path/) | [`night-path/`](night-path/) |
| Solar Shift: preview tomorrow's dishwasher cycle under the solar peak — the card moves from 19:00 to 13:00, the planner shows the spare solar it takes and a section of the house draws the route from the roof to the kitchen | [vector-home/solar-shift](https://veraetogrex-portfolio.github.io/vector-home/solar-shift/) | [`solar-shift/`](solar-shift/) |
| My Stuff: type 85 mm and the grid of 24 items gives way to one lens with its receipt, warranty date and place; on the item page open the store receipt with the lens line marked and the warranty card whose date lights the item's warranty row; Build service card puts the photo, model and serial, receipt, warranty card and the date onto one PDF sheet | [vector-home/inventory](https://veraetogrex-portfolio.github.io/vector-home/inventory/) | [`inventory/`](inventory/) |
| Water Shutoff: a kitchen leak on the floor plan of the flat — Shut off water turns the main valve across the pipe, the flow stops at the valve and every pipe after it goes grey, 1.8 → 0.0 L/min; Water rebuilds 24 hourly bars into 7 days, 42 → 318 L; Sensors shows the photo of where each leak sensor lies, its status and its place on the plan | [vector-home/water-shutoff](https://veraetogrex-portfolio.github.io/vector-home/water-shutoff/) | [`water-shutoff/`](water-shutoff/) |
| Guest PIN: the front door left open on the floor plan of the flat — Lock door throws the bolt and the door turns from amber to green, Locked · 20:14; Create guest PIN types 4 8 2 9 into the door keypad one digit at a time, valid until 23:00 for one entry; Share PIN sends the code to Noor, Sent · 20:15 and Guest access active in her row | [vector-home/guest-pin](https://veraetogrex-portfolio.github.io/vector-home/guest-pin/) | [`guest-pin/`](guest-pin/) |

## Try it

- The dashboard opens on Maple House, Thursday, December 3, 14:20: the floor plan of the flat with 7 devices, 6 of them online, and the living room blinds at 25% — daylight already falls through the window onto the plan.
- Click the living room on the plan (or Tab to it and press Enter): Rooms opens with the living room outlined, and beside it the window with its blinds, the floor lamp, the temperature and the air purifier.
- Drag the Blinds slider: the slats rise in the window and the strip of daylight widens across the living room on the plan, live. It is a preview — Apply keeps it, Cancel takes it back; arrow keys move it by 1%.
- Leave Rooms without Apply: a note says the preview closed and the blinds stay where they were.
- Activity shows the last 24 hours, one lane per device in each room. Hover the timeline: a marker and a tooltip follow your pointer and name the devices that were on — at 19:00 in the living room, the floor lamp and the air purifier.
- Scenes: pick Daylight, Reading or Evening and the plan previews its light — even light everywhere, a warm pool at the armchair, or a soft living room with a warm glow by the bed — with the changes listed under the plan.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `index.html`, or copy the three files into your project.

## License

MIT
