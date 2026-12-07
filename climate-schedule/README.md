# VECTOR Home — Climate Schedule

**A smart home dashboard with a heating schedule. Drag the start of the weekday morning from 07:00 to 07:30.**

![VECTOR Home — Climate Schedule preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/climate-schedule](https://veraetogrex-portfolio.github.io/vector-home/climate-schedule/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/climate-schedule/mockup/vector-home-climate-schedule.html)

A smart home dashboard on smoked glass: the climate of a flat room by room, today's temperature curve and a weekly heating schedule on a 30-minute scale whose Morning start is a handle — drag it or use the arrow keys to preview the new time in the blocks, the periods and the warm-up summary; leaving the page closes the preview. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Thu, Dec 3 · 14:20: the floor plan with seven devices (6 of 7 online), the living room, Devices, Climate, Today, the living room camera and who's home. The Climate card reads 21.4° indoors, heating to 22° by 15:00.
- Click Open on the Climate card: Climate opens under Home (breadcrumbs Home / Climate). The plan shows every room's temperature and the hall thermostat; beside it are the thermostat (21.4° → 22°), today's curve, the air and the eco schedule.
- Click View schedule: Schedule opens on the weekdays — Morning 07:00–09:00 · 22°, Day 09:00–17:00 · 19°, Evening 17:00–23:00 · 22°, Night 23:00–07:00 · 18° — on a 24-hour scale with a step every 30 minutes.
- Drag the handle at the start of Morning (or focus it and press the arrow keys): it lands on the nearest step. Morning and the end of Night move with it, the summary reads Weekdays · 07:30 · 22°, heating starts 40 minutes earlier, and a Preview badge shows the change is not saved. The hall stays at 21.4° with its 22° target: only the schedule changes. Home and End jump to the earliest (05:00) and latest (08:30) start.
- Switch to Weekend to see its own periods; the weekday draft stays while Schedule is open.
- The preview is not saved. Leaving Schedule — Home, the Climate breadcrumb or any section — closes it, and the next visit starts at 07:00 again.
- Rooms, Activity and Scenes from the first VECTOR Home work as before.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `climate-schedule/index.html`, or copy the three files from `climate-schedule/` into your project.

## License

MIT
