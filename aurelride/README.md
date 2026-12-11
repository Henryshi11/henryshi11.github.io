# AurelRide

An open-world stylized 3D cycling experience built with **Three.js**, custom **GLSL shaders**, and procedural **Web Audio** — running directly in the browser with no download or installation required.

**Play Now:** https://henryshi11.github.io/aurelride/

## Wind Chimes

Choose **Wind Chimes** at the title screen to ride Morning Bells. Open the map to pick any of eight trails. Follow the gold markers through eight arches to hear a different melody on each trail. The compass points relative to your bicycle. Cruise pedals for you, so you can steer with just A and D.

Steer all the way to set a personal best. Choose **Auto** for a hands-free tour that still counts toward the Vesper cape. After all eight finishes, open **Rider** and choose **Vesper** under Attire. Trail stamps and best times stay in this browser unless site storage is disabled. Pause to return to the last arch or leave the course. Free riding and the Grand Tour remain open from the start.

Pause, turn the camera and choose **Save postcard** to export a JPEG of the current frame. On desktop, press P to capture a view while moving.

## Highlights

- **360° Living Alpine Skyline**: A unified 5-layer horizon lit by a fixed southeast world sun — featuring the White City, Ornate Twin White Rings, wide multi-layer mountain transitions, Southwest Turquoise Waterfall Gorge, Eastern Snow Sanctuary with animated portal light, soaring distant dragon, and drifting shader-driven clouds & valley mist.
- **Tactile Riding & Biome World**: Explore sunlit emerald meadows, lavender & canola fields, cherry petal orchards, high silvergrass plateaus, an eastern snowfield, a rideable monolithic white-stone fortress wall, and splash straight through the river at high speed with dynamic V-spray wakes and biome-specific tire tracks.
- The camera supports free orbit, middle-click pointer lock and four presets. Weather, wind, tyre sounds and the cloth cape respond to the ride.
- Eco mode reduces grass density and pixel count. The renderer also adjusts quality based on frame times.

## Controls

| Input | Action |
| :--- | :--- |
| `W / S` or `↑ / ↓` | Pedal / Brake |
| `A / D` or `← / →` | Steer |
| `Shift` | Sprint Boost |
| `Mouse Drag` / `Scroll` | 360° Free Orbit / Zoom |
| `Middle Click` | Toggle Pointer-Lock Camera |
| `X` / `R` | Last arch / retry a chime trail |
| `C` / `F` | Auto steering / cruise speed |
| `P` | Download a postcard |
| `1 / 2 / 3 / 4` | Cinema Camera Presets |
| `L` | Lock / Unlock Custom Camera Angle |
| `G` / `B` / `V` | World Map / Rider & Bike Outfitter / Quick Outfit |
| `Space` / `R` / `M` | Pause / Reset / Mute Audio |

## Rebuild

Run `node build.mjs` from this directory after editing `src/`. The script checks the file list and JavaScript syntax and regenerates `aurelride.min.js` and `style.min.css`. The historic filenames are preserved for compatibility. No package installation is needed. Serve the directory over HTTP for WebGL texture loading.

## License

MIT License — Copyright (c) 2026 Henry Shi. See [LICENSE](./LICENSE).
