# VECTOR Home — Lighting Groups

**A smart home dashboard with lighting groups. One tap on Preview on lights the living room and the bedroom together.**

![VECTOR Home — Lighting Groups preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/lighting-groups](https://veraetogrex-portfolio.github.io/vector-home/lighting-groups/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/lighting-groups/mockup/vector-home-lighting-groups.html)

A smart home dashboard on smoked glass: the floor plan of a flat with its devices, every light by room, and a lighting group whose preview turns two lamps in two rooms on at once — on the plan, in the rows and in the count — and closes when you leave. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Thu, Dec 3 · 14:20: the floor plan with seven devices (6 of 7 online), the living room, Devices, Climate, Today, the living room camera and who's home. In Devices, the floor lamp and the bedside strip are off; the kitchen pendant is on at 70%.
- Click Lights in the Devices card: Lights opens under Home (breadcrumbs Home / Lights). The plan shows the four lights only, and By room lists each with its state, saved level and colour temperature. The desk lamp in the study is offline.
- Click View groups on the Ambient lights card: Groups opens at 0 of 2 on, with the floor lamp and the bedside strip off, the lights outside the group and the lighting in the flat right now (1 of 4 on).
- Click Preview on (or press Enter): the floor lamp (40%) and the bedside strip (60%) light up together. You see it at once on the plan by their markers, in both rows, in the 2 of 2 count and in Lighting now (3 of 4, 21 W). The kitchen pendant stays at 70%. Preview off turns both back off.
- The preview is not saved. Leaving Groups — Home, the Lights breadcrumb or any section — turns both lights off, and the next visit starts at 0 of 2 again.
- Rooms, Activity and Scenes from the first VECTOR Home work as before.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `lighting-groups/index.html`, or copy the three files from `lighting-groups/` into your project.

## License

MIT
