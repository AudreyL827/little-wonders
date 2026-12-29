# Little Wonders

An original collection of eight creative-coding animation studies, developed around the directional pencil-fibre material and cobalt/ivory visual language of Rain Study v6.1.

## Explore

Open `index.html` in a browser (no build or internet access needed). Each episode has a player with pause, restart, scrub, and an optional original procedural sound-effect button. The existing Rain Study uses its v6.1 visual compositor, with the source recording audio not included in this shareable project.

| Folder | Episode | Focus |
|---|---|---|
| 01-rain-brush | Rain Brush | rain, collisions, material |
| 02-make-a-wish | Make a Wish | wind, seeded particle systems |
| 03-cup-of-moonlight | A Cup of Moonlight | steam, shape crossfade |
| 04-paper-boat | A Paper Boat's Journey | water, reflection, ripples |
| 05-between-the-pages | Between the Pages | wing motion, page turn |
| 06-midnight-music-box | The Midnight Music Box | stylized spatial rotation |
| 07-ocean-of-stars | Ocean of Stars | flexible tentacles, drift |
| 08-a-little-light | A Little Light | impact, emission, fireflies |

## The consistent design system
- `style.json` — palette, native stage, texture and motion defaults.
- `AGENTS.md` — style contract and quality checks for future coding agents.
- `engine/fibre-engine.js` — shared seeded directional material, explicit feathering, glow and star sprites.
- `engine/scene-tools.js` — shared animation primitives and compositing.
- `engine/player.js` — reusable browser playback and original non-musical sound effects.
- `episodes/*/scene.js` — each new episode's own timing, unique silhouettes and movement.

All new scenes are procedural and require no generated art or music. No source video footage or third-party soundtrack is distributed. Rain Study is a private educational visual study of 一东三水's Xiaohongshu animation; other episodes use original stories and shapes. For the original recording audio, use the user's separate private v6.1 MP4 rather than committing a borrowed recording.

## Render and test

Install Node.js + FFmpeg, then:

```sh
npm install
npm run check
npm run previews
RENDER_SCALE=2 npm run render -- 02-make-a-wish
```

The offline renderer is silent (browser-playable synthesized effects are not muxed into the native video export). It exports native 1440 × 1920 at 60 fps by default, using texture-preserving H.264 settings. On limited memory, set FRAME_START and FRAME_END to render ranges, then concatenate in FFmpeg. RENDER_SCALE=1 makes 720×960 previews; RENDER_SCALE=3 is an optional high-resolution export mode with higher memory cost.

The gallery thumbnails are renders of the actual animation code. Browser-specific differences may exist; verify keyframes and the actual export before publishing.

## Add an episode

Copy one of the new episode folders; change only its scene.js and metadata. Use AGENTS.md and style.json as your acceptance rubric. Do not replace the material engine. Create an original story, implement its own shape masks and choreography, then verify idle, impact and settle frames.
