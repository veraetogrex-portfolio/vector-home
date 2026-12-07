# VECTOR Home — Package at the door

**A smart home dashboard with a front door camera. Play event replays the moment a courier left a parcel on the mat.**

![VECTOR Home — Package at the door preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/package-door](https://veraetogrex-portfolio.github.io/vector-home/package-door/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/package-door/mockup/vector-home-package-door.html)

A smart home dashboard on smoked glass: the floor plan marks the front door camera and tonight's parcel, Play event opens the camera section and replays the 2.5 s clip of a courier setting a box on the mat with the playhead running along the event fragment, and the event page keeps the same box as a still with its detection frame, the clip shot by shot and the door on the plan. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Thu, Dec 3 · 19:12, in the Evening scene: the floor plan shows the porch above the hall with the front door camera on the wall, the doormat and tonight's parcel, and the chip Front door · Package · 19:04. The front door camera card on the right reads Package detected · 19:04 under its live picture.
- Click Play event (or press Enter on it): Cameras opens (breadcrumbs Home / Cameras). The player shows Replay · 19:04 — the recording time, apart from 19:12 in the header — and after a short pause the 2.5 s clip plays.
- Watch the player: the camera keeps a whole shot each time the scene changes — gloved hands carry the box over the step, set it on the mat, let go and leave, the box stays. The timecode, 0.0 / 2.5 s and the playhead run along the lit event fragment on the track and stop at its end; the button turns back to Play.
- Event details stays disabled until the clip has played. Click it: the event page shows the same box as a still with its Package frame, the five shots of the clip, the camera, the door on the plan and the events around 19:04.
- Click Home in the sidebar: the clip stops. Play event (or Replay on the Cameras page) plays it again from the first shot.
- Scenes works as on the other VECTOR Home screens, with Evening on now.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `package-door/index.html`, or copy the three files from `package-door/` into your project.

## License

MIT
