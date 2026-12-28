# REAL-DRIVE 2.0
A new browser-based driving simulator prototype built from scratch with Three.js.

## Run locally
Because this project uses JavaScript modules, serve the folder through a local web server (do not open `index.html` directly).

### Python
```bash
python -m http.server 8000
```
Then open http://localhost:8000

## GitHub Pages
1. Upload the contents of this folder to the repository root.
2. In GitHub, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published Pages URL after the deployment completes.

## Controls
- W / Up Arrow: accelerate
- S / Down Arrow: brake / reverse
- A,D / Left,Right: steer
- Space: handbrake
- C: cycle camera
- R: reset vehicle
- Escape: open settings

On touch devices, use the on-screen steering and pedal controls.

## Current build
This is the first playable foundation: procedural road environment, stylized sports car, arcade drift-oriented vehicle controller, five camera modes, weather presets, graphics presets, HUD, and touch controls. It does not yet include imported production car models, a full open-world streaming system, advanced tire simulation, traffic AI, or real planar reflections. These are planned expansion points, not claimed as completed features.