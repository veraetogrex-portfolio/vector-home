# VECTOR Home — Night Path

**3 lights follow you to the bathroom at 11:48 PM.**

![VECTOR Home — Night Path preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/night-path](https://veraetogrex-portfolio.github.io/vector-home/night-path/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/night-path/mockup/vector-home-night-path.html)

A smart home dashboard at night: Preview walk replays the way from the bedroom to the bathroom on the floor plan, each motion sensor lights the floor zone ahead and the one behind goes dark; Lights shows the level of every zone and Activity links each sensor to the stretch of the plan it lit. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Sat, Dec 12 · 23:48, in Night mode. On the floor plan the kitchen and the living room keep their low warm light; the bedroom, the L-shaped hall and the bathroom are dark. The Night Path card next to them lists three floor lights: Bedroom 8% → Hall 12% → Bath 16%.
- Click Preview walk (or press Enter on it): Automations opens on Night Path and the walk starts from the bed. The bedroom motion sensor lights the threshold at 8%; as the person reaches the hall, the strip along the wall lights up step by step and the bedroom goes dark behind; at the bathroom door the light under the vanity comes on and the hall goes dark. Each step turns from Waiting to On, then Checked, and Check lights appears.
- Click Preview walk again at any time: the walk starts over from the bed, with every Night Path light off.
- Click Check lights: Lights lists every lamp by room, with the bathroom still on at 16%. Click Hall strip to open it — 12% during Night Path — and the same strip lights up and is outlined on the plan, next to a photo of the same corner.
- Click View run: Activity shows the three sensors in order, a timeline of when each zone was lit and 3 zones checked. Click Hall motion and its stretch of the plan and its row on the timeline stand out.
- Click Done: the preview closes and Home is back exactly as it opened.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `night-path/index.html`, or copy the three files from `night-path/` into your project.

## License

MIT
