# VECTOR Home — Solar Shift

**Dishwasher at 1 PM. Powered by the roof.**

![VECTOR Home — Solar Shift preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/solar-shift](https://veraetogrex-portfolio.github.io/vector-home/solar-shift/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/solar-shift/mockup/vector-home-solar-shift.html)

A smart home dashboard: Preview 13:00 moves tomorrow's dishwasher cycle from 19:00 on grid power to the solar peak of the roof; Planner shows the spare solar hour by hour and the 0.8 kWh the wash takes, Energy draws the route from the roof panels to the dishwasher on a section of the house, Devices shows the new cycle on the dishwasher. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Sun, Dec 13 · 15:40, with tomorrow (Mon, Dec 14) on the timeline. The roof's forecast rises to its peak at 13:00 — 2.0 kWh, 1.2 kWh more than the home uses that hour — and the dishwasher card sits at 19:00, on grid power.
- Click Preview 13:00 (or press Enter on it): the same dishwasher card slides along its row and settles under the peak. Its tag turns from Grid to Solar, a dashed Was 19:00 outline stays on the old hour, and Open planner appears.
- Click Preview 13:00 again at any time: the card leaves 19:00 once more and lands under the peak.
- Click Open planner: the whole day hour by hour. 13:00–14:00 is highlighted, and in its bar the wash takes 0.8 of the 1.2 kWh of spare solar; the cycle panel reads 1.2 kWh available, 0.8 kWh needed, 0.0 kWh from grid.
- Click Compare sources: a section of the house. A pulse runs along the amber route from the roof panels through the inverter to the dishwasher in the kitchen, while the grid route from the meter stays a thin dashed line; 0.8 kWh solar and 0.0 kWh from grid appear as it arrives. Hover the kitchen to light up the end of the route and its photo.
- Click Open dishwasher: Devices shows the next cycle on the dishwasher itself — Quick wash · 13:00 · Solar, was 19:00 · Grid.
- Click Done: the preview closes and Home is back exactly as it opened, the wash at 19:00 on grid power.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `solar-shift/index.html`, or copy the three files from `solar-shift/` into your project.

## License

MIT
