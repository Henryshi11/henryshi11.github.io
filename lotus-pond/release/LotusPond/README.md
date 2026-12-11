# LivingPond

An interactive pond by Henry Shi. The water, rock bed, vegetation and koi are rendered locally in WebGL 2. No internet connection or account is required to run the wallpaper.

## Web version

Open the top-level `index.html` to use the toolbar. Select **Ripple** to scatter fish or **Feed koi** to drop a pinch of food. Drag a finger across the surface to leave a wake. Enter interacts at the center of the view. The camera saves a PNG without the controls.

**Scene** changes the light, sky, rain intensity, population, detail and frame cap. These preferences are saved in this browser if local storage is available. The twelve-minute light cycle runs independently of the weather. Night and dusk bring out fireflies in clear weather. Use **Hide controls** for uninterrupted viewing. Tap the lotus at bottom right to return.

Use F for feeding, L for light and W for weather. H toggles the controls. Space pauses the web view when the pond has focus. The web view starts paused if reduced motion is enabled.

## Wallpaper

For Lively Wallpaper, import `livingpond-wallpaper.zip` or choose the extracted `index.html`. For Wallpaper Engine, extract the archive and open its `project.json` in the editor. Enable mouse input in your wallpaper host to interact with the fish. In the full source package these files are in `release/LotusPond`.

The wallpaper hides the web toolbar and uses the host’s property controls. The F, W and L keys also work in a browser when the wallpaper page has keyboard focus. If WebGL 2 with floating-point targets is unavailable, the poster remains in place. Use a lower detail setting or 30 fps for a quieter desktop.

The separate Windows launcher is included only in the full source package. On Windows with Microsoft Edge or Chrome, use `release/start.bat` to start the wallpaper behind the icons and `release/stop.bat` to stop it. The optional launcher forwards pointer movements through a loopback connection. The regular web and wallpaper views do not require it.

## Development

With Node.js and npm installed, run `npm install`, then `npm run release` to type-check, bundle the two versions and rebuild both ZIPs. The website reads the same script as the standalone wallpaper in `release/LotusPond/app.js`. Keep that script and the metadata in sync when publishing.

The GPU solver lives in `src/sim.ts`, the optical pass in `src/shaders/water.ts`, the day and weather model in `src/env.ts`, fish behaviour in `src/fish.ts`, and grains and lights in `src/surface.ts`. The desktop background has no remote dependencies.
