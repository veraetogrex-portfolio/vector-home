# VECTOR Home — Water Shutoff: Home, Water & Sensors

**Watch the water stop on your smart home plan.**

![VECTOR Home — Water Shutoff: Home, Water & Sensors preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/water-shutoff](https://veraetogrex-portfolio.github.io/vector-home/water-shutoff/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/water-shutoff/mockup/vector-home-water-shutoff.html)

A smart home dashboard on frosted glass over the kitchen: the kitchen sink sensor is wet and water still runs at 1.8 L/min. Shut off water turns the main valve across the pipe on the floor plan, the flow stops at the valve and every pipe after it goes grey; Water rebuilds 24 hourly bars into seven days, 42 → 318 L; Sensors shows a photo of where each leak sensor lies, its status and its place on the plan. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Mon, Dec 21 · 19:42. The kitchen sink sensor got wet at 19:38: the header reads Leak · Kitchen sink, the floor plan carries an amber Kitchen leak mark under the sink, and blue water runs along every pipe from the main valve at the kitchen wall — 1.8 L/min, 7.2 L since 19:38.
- Click Shut off water (or press Enter on it): the valve handle turns a quarter across the pipe, the flow stops at the valve and the pipes to the kitchen, the bath and the hall closet go grey one after another. The reading counts down to 0.0 L/min, the button becomes Valve closed · 19:42 · by Nora, and Main valve closed joins Recent events. The leak mark stays amber — the sensor is still wet.
- Click Water: 24 hours shows today hour by hour, 42 L, with the 7 L of the leak amber in the 19:00 bar.
- Click 7 days: the hourly bars fold down and seven daily bars rise, the total counts to 318 L, Today stays at 42 L and By room switches to the week. Now still reads 0.0 L/min.
- Click Sensors: Hall closet is selected — a photo of the closet with the water heater, a ring on the sensor on the floor, Dry, and its place on the mini plan.
- Click Kitchen sink: the photo crossfades to the open cabinet under the sink, the ring settles on the sensor in the puddle under the trap, Water detected · 19:38 appears above it, and the mini plan marks the kitchen. Laundry shows the sensor by the washer.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `water-shutoff/index.html`, or copy the three files from `water-shutoff/` into your project.

## License

MIT
