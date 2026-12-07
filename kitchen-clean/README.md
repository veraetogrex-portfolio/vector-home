# VECTOR Home — Kitchen clean

**A smart home dashboard with a robot vacuum. Preview clean shows where it will go before it cleans the kitchen.**

![VECTOR Home — Kitchen clean preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/kitchen-clean](https://veraetogrex-portfolio.github.io/vector-home/kitchen-clean/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/kitchen-clean/mockup/vector-home-kitchen-clean.html)

A smart home dashboard on smoked glass: the floor plan of a flat with a robot vacuum that previews a kitchen clean — it drives parallel passes around the table, the plan keeps every stripe and the area grows to 12 m² — and a run report where each pass lights up on the coverage map. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Thu, Dec 3 · 14:20: the floor plan with the kitchen outlined in amber and the robot vacuum on its dock by the east wall. The Robot vacuum card reads Kitchen · Docked · 82%, and Devices lists it as the eighth device (7 of 8 online).
- Click Preview clean (or press Enter on it): Robot vacuum opens under Home (breadcrumbs Home / Robot vacuum). After a short pause the robot leaves its dock and replays an 8 min kitchen clean in about two seconds.
- Watch the plan: the robot drives seven parallel passes around the dining table and under the counter, and every stripe it has driven stays on the plan. The Kitchen cleaned chip under the kitchen, the big number, the progress bar, Coverage, Elapsed and Battery all read the same path, up to 12 m², 100%, 8:00 and 79%.
- When the robot is back on its dock, the status turns to Kitchen complete and View run appears. Click it: Run details shows the coverage map of the kitchen and the summary — 12 m², 8 min, 82% → 79%, Vacuum, 7 passes.
- Hover a pass in Passes, in order (or Tab to it): its stripe lights up on the map, the other stripes dim, and the chip names it — Pass 4 started 2:52.
- Click Home in the sidebar: the preview closes, the robot is docked again and the stripes are gone. Preview clean starts again from the dock.
- Rooms, Activity, Scenes and Lights from the other VECTOR Home screens work as before.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `kitchen-clean/index.html`, or copy the three files from `kitchen-clean/` into your project.

## License

MIT
