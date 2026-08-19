# Plotbed

Turn an Ender 3 S1 or CR-10 V2 (or any Marlin printer with a pen mount) into a pen plotter. Converts SVG artwork into plotter G-code, previews the toolpath, and can stream the job straight to the printer over USB from your browser.

**[Live demo →](#)** *(fill in once GitHub Pages is enabled, see below)*

No build step, no dependencies, no server. It's a single HTML file that runs entirely client-side — your artwork and G-code never leave your machine.

## Features

- SVG → G-code conversion (paths, lines, polylines, polygons, rects, circles, ellipses — curves are auto-flattened)
- Bed presets for Ender 3 S1 (220×220) and CR-10 V2 (300×300), plus a custom size option
- Two pen-lift modes: Z-axis lift (no extra hardware) or servo via `M280` (if you've added a servo pen holder)
- Adjustable travel/draw feedrates, drawing scale, and print-area margin
- Live toolpath preview with stroke count, draw distance, and time estimate
- Direct USB control via the [Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API) (Chrome/Edge desktop) — connect, stream, and watch progress without leaving the browser
- `.gcode` download for SD card / OctoPrint / Pronterface workflows if you'd rather not use Web Serial

## Getting started

### Option 1 — Use it online
Enable GitHub Pages for this repo (**Settings → Pages → Deploy from branch → main / root**) and open the resulting `https://<username>.github.io/<repo>/` URL.

### Option 2 — Open the file directly
Just open `index.html` in Chrome or Edge. No install required.

### Option 3 — Desktop app (Windows/Mac/Linux)
This repo also ships as an Electron app, so it can run as a real installed program instead of a browser tab — same tool, native window, and USB/serial connects without the browser's permission popup dance.

**Download a prebuilt installer:** once this repo has a tagged release, prebuilt installers (`.exe` for Windows, `.dmg` for Mac, `.AppImage` for Linux) are attached automatically — check the **[Releases](../../releases)** page.

**Build it yourself:**
```
npm install
npm start          # run it in dev mode
npm run dist        # build an installer for your current OS
npm run dist:win     # cross-target flags, if the platform supports it
npm run dist:mac
npm run dist:linux
```
Installers land in `dist/`.

**Publish a new release with auto-built installers:** tag a commit and push it — a GitHub Actions workflow (`.github/workflows/build.yml`) builds the Windows/Mac/Linux installers on real runners for each OS and attaches them to a GitHub Release:
```
git tag v1.0.0
git push origin v1.0.0
```
Check the **Actions** tab for build progress; the release with all three installers appears once it finishes (a few minutes).

## Converting your printer

1. **Pen holder** — print a pen-mount adapter for your carriage (search Printables/Thingiverse for "Ender 3 S1 pen holder" or "CR-10 V2 pen plotter mount") and swap it in place of the hotend.
2. **Pen lift** — choose one:
   - *Z-axis lift* (default, zero extra parts): the pen sits fixed and the whole Z axis raises a few mm between strokes. Works on stock firmware immediately.
   - *Servo lift*: mount a small SG90 servo to lift the pen, wired into the BLTouch/probe port, controlled with `M280 P0 S<angle>`. Needs a printed mount and one cable, but no firmware changes on stock Marlin.
3. Load your printer as usual (USB or SD), home XY, and you're ready to plot.

## Usage

1. Pick your printer/bed size.
2. Choose your pen-lift mechanism and set the up/down Z heights (or servo angles).
3. Drop in or paste an SVG.
4. Set the drawing width and margin — the tool scales and centers the artwork on the bed automatically.
5. Click **Generate G-code** to see the toolpath preview and stats.
6. Either **Download .gcode** or **Connect printer** and **Send G-code** to plot directly over USB.

## Notes

- Only vector strokes/outlines are plotted — embedded raster images or filled regions in the SVG are ignored.
- Test pen pressure on scrap paper first; dial in the pen-down height/angle so it contacts the paper without gouging or skipping.
- Web Serial requires Chrome or Edge on desktop; it isn't available on iOS/Safari or the mobile Claude app browser.

## License

MIT — see [LICENSE](LICENSE).
