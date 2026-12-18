# Digital Garden

Open sourcing my personal website. A few fun things packed into it:

## Features

### 3D portrait
The homepage opens directly to the 3D portrait. Existing `/3d` links redirect to `/`. Drag the portrait to rotate it, click to scatter the particles, or switch between Particles, Wireframe and Color. With the canvas focused, use the arrow keys, Space and Home. Reduced motion disables the idle rotation and scatter.

`src/portraitScene.ts` loads Three.js on demand. `public/portrait.bin` contains 235,000 surface samples from `textured_mesh_glb 4.glb`, with extra detail around the face. Each 12-byte record stores XYZ (little-endian signed 16-bit, divided by 12500), a signed normalized 8-bit normal and 8-bit RGB. Wireframe uses `ben_wireframe_lowpoly.glb`. `portrait.webp` is the initial frame and fallback if WebGL is unavailable.

Edit `TECHNICAL_WORK` in `src/data-raw.ts` for 3D projects and `src/TechnicalResume.tsx` for the introduction.

### Side projects
`SIDE_PROJECTS` in `src/data-raw.ts` lists recent projects in [Different AI](https://github.com/different-ai). Each ID matches its GitHub repo and the files in `public/side-projects/`. Still images load lazily; muted clips play once on hover or keyboard focus unless reduced motion is enabled. Previews are adapted from the [Metal Cinema orrery](https://github.com/different-ai/metal-cinema/blob/3e28c39/examples/orrery.webp), [Trail rewind demo](https://github.com/different-ai/trail/blob/d7d7267/docs/rewind.webp), and [Room config demo](https://github.com/different-ai/room/blob/22d2356/docs/room-config.gif).

## Tools

### `decimate.py` - Blender Mesh Decimation
Python script for Blender that intelligently decimates meshes with different ratios for face vs body regions. Useful for creating low-poly wireframe models from high-poly scans.

```bash
blender --background --python decimate.py -- input.glb output.glb 0.02 0.15 0.5
# Args: body_ratio, face_ratio, face_cutoff_y
```

### Splat Workflow
The `.ply` splat file is pre-cropped and compressed (2.1MB vs 27MB original). To create your own:
1. Capture with a Gaussian Splat app (Luma, Polycam, etc.)
2. Export as `.ply`
3. Use [antimatter15/splat](https://github.com/antimatter15/splat) tools to crop/compress
4. Load with Spark.js `SplatMesh`

## Tech Stack

- React + Vite
- Three.js and GLSL
- Tailwind CSS

## Development

```bash
pnpm --filter @digital-empire/portfolio dev
```

Open the printed development URL.
