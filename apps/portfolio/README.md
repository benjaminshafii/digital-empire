# Digital Garden

Open sourcing my personal website. A few fun things packed into it:

## Features

### 3D portrait
Open `/3d` or click “dollars” on the editorial page. Drag the portrait to rotate it, click to scatter the particles, or switch between Particles, Wireframe and Color. With the canvas focused, use the arrow keys, Space and Home. Reduced motion disables the idle rotation and scatter.

`src/portraitScene.ts` loads Three.js on demand. `public/portrait.bin` contains 235,000 surface samples from `textured_mesh_glb 4.glb`, with extra detail around the face. Each 12-byte record stores XYZ (little-endian signed 16-bit, divided by 12500), a signed normalized 8-bit normal and 8-bit RGB. Wireframe uses `ben_wireframe_lowpoly.glb`. `portrait.webp` is the initial frame and fallback if WebGL is unavailable.

Edit `TECHNICAL_WORK` in `src/data-raw.ts` for 3D projects and `src/TechnicalResume.tsx` for the introduction.

### Wallet Detection Mode Switch
The root page defaults to the 3D view when `window.ethereum` is present. The 2D control opens `/?view=2d` to select the editorial version explicitly.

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

Open the printed development URL with `/3d` appended.
