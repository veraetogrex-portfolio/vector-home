# VECTOR Home — Sound by room

**One click moves Late Coffee to the kitchen speaker**

![VECTOR Home — Sound by room preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/audio-rooms](https://veraetogrex-portfolio.github.io/vector-home/audio-rooms/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/audio-rooms/mockup/vector-home-audio-rooms.html)

A smart home dashboard with a speaker in every room: Move to Kitchen sends the playing track's cover across the floor plan to the kitchen speaker at its own volume; the player keeps the same track, position and queue when the music moves back. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Thu, Dec 10 · 19:40. Late Coffee by Milo Parks is playing in the living room: on the floor plan the living room speaker carries the track's cover and moving amber level bars, and the kitchen and bedroom speakers say Ready. The Now playing card next to the plan reads Playing in Living Room · 35%.
- Click Move to Kitchen (or press Enter on it): the cover travels across the plan to the kitchen speaker. The living room goes Ready at once, and the kitchen starts playing when the cover lands, at its own saved 26%. The card reads Playing in Kitchen and the button turns into Move to Living Room.
- Open Audio in the sidebar: each room has its speaker, status, volume and today's listening time. The kitchen card shows the cover on its photo and Open player; the other rooms have Move here. The mini player at the bottom keeps the position running.
- Click Open player: Now playing shows the big cover, the position, the controls, the queue and Output. Move to Living Room slides the active output to the living room. The track keeps its position and the queue stays the same.
- Click again while the cover is still moving and it turns back mid-way; only one speaker plays at a time. Pause in the mini player or on Now playing stops the position until you press Play again.
- Scenes works as on the other VECTOR Home screens, with Evening on now.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `audio-rooms/index.html`, or copy the three files from `audio-rooms/` into your project.

## License

MIT
