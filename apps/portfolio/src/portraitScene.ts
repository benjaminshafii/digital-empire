import {
  BufferAttribute, BufferGeometry, Group, LineBasicMaterial, LineSegments, MathUtils,
  Mesh, MeshBasicMaterial, OrthographicCamera, Points, Scene, ShaderMaterial,
  Vector2, WebGLRenderer, WireframeGeometry,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { Mode } from './Portrait';

const vertexShader = /* glsl */ `
  uniform float uScale, uTime, uPulse, uColor, uMesh;
  uniform vec2 uPointer;
  attribute vec3 albedo;
  varying vec3 ink;
  varying float opacity;

  float hash(float x) { return fract(sin(x) * 43758.5453); }

  void main() {
    float id = float(gl_VertexID);
    float seed = hash(id * 12.72);
    vec3 random = vec3(hash(id + 2.1), hash(id + 8.4), hash(id + 9.7)) - 0.5;
    vec3 p = (modelViewMatrix * vec4(position, 1.0)).xyz;
    vec3 n = normalize(normalMatrix * normal);
    float height = smoothstep(-2.26, -0.97, position.y);
    float edge = pow(1.0 - abs(n.z), 2.0);
    float light = max(dot(n, normalize(vec3(-0.85, 0.65, 0.6))), 0.0);
    float lum = dot(albedo, vec3(0.42, 0.48, 0.10));
    float shade = smoothstep(0.12, 0.79, lum) * (0.64 + 0.48 * light);
    float rim = edge * (0.16 + 0.64 * abs(n.x)) + 0.27 * light;
    vec3 cobalt = vec3(0.17, 0.43, 1.0);
    vec3 silver = vec3(0.94, 0.985, 1.0);
    vec3 tint = mix(vec3(0.04, 0.115, 0.35), cobalt, smoothstep(0.0, 0.6, shade + rim));
    tint = mix(tint, silver, smoothstep(0.15, 0.81, shade + rim * 0.34));
    tint *= 0.65 + seed * 0.55 + 0.26 * rim;

    // Let a fine spray of points break free of the silhouette.
    float dust = pow(seed, 15.0) * (0.10 + 0.78 * edge + 0.45 * (1.0 - height));
    float drift = sin(uTime * 0.64 + random.y * 28.0 + position.y * 6.0);
    vec3 spray = random + vec3(0.50 + 0.20 * drift, 0.18 * drift, 0.0);
    p += (1.0 - uColor) * dust * spray;
    float radius = length(p.xy - uPointer);
    float wave = (1.0 - smoothstep(0.0, 0.45, radius)) * seed;
    p.xy += wave * (p.xy - uPointer) * 0.52;
    p += uPulse * (random * 2.1 + vec3(p.xy, 0.0) * seed);
    ink = mix(tint + wave * 0.32, albedo * 1.12, uColor);
    ink += uPulse * vec3(0.11, 0.22, 0.36);
    opacity = height * mix(0.17, 1.0, smoothstep(-0.3, 0.35, n.z));
    opacity *= mix(1.0 - dust * 0.50, 1.0, uColor) * (1.0 - uMesh * 0.87);
    gl_Position = projectionMatrix * vec4(p, 1.0);
    gl_PointSize = max(1.0, uScale * (1.08 + 1.32 * seed + 0.65 * shade + uColor * 2.6 - dust * 1.2));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 ink;
  varying float opacity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = opacity * (1.0 - smoothstep(0.29, 0.5, d));
    if (a < 0.04) discard;
    gl_FragColor = vec4(ink, a);
  }
`;

// Packed samples of the original textured scan, in random order for uniform subsampling.
function unpack(buffer: ArrayBuffer) {
  const count = buffer.byteLength / 12;
  const bytes = new DataView(buffer);
  const positions = new Float32Array(count * 3);
  const normals = new Int8Array(count * 3);
  const colors = new Uint8Array(count * 3);
  for (let i = 0; i < count; i++) {
    for (let c = 0; c < 3; c++) {
      positions[3 * i + c] = bytes.getInt16(i * 12 + 2 * c, true) / 12500;
      normals[3 * i + c] = bytes.getInt8(i * 12 + 6 + c);
      colors[3 * i + c] = bytes.getUint8(i * 12 + 9 + c);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new BufferAttribute(normals, 3, true));
  geometry.setAttribute('albedo', new BufferAttribute(colors, 3, true));
  return geometry;
}

async function load(path: string, signal: AbortSignal) {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error('Portrait unavailable');
  return response.arrayBuffer();
}

export type Viewer = { setMode(mode: Mode): void; reset(): void; dispose(): void };

export async function createPortrait(canvas: HTMLCanvasElement, signal: AbortSignal, fallback: () => void): Promise<Viewer> {
  const [cloud, glb] = await Promise.all([
    load('/portrait.bin', signal),
    load('/ben_wireframe_lowpoly.glb', signal).then(buffer => new GLTFLoader().parseAsync(buffer, '')),
  ]);
  signal.throwIfAborted();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.6, 1.6, 1.6, -1.6, 0.1, 16);
  camera.position.z = 6;
  const model = new Group();
  const pivot = new Group();
  model.position.set(0.04, 0.71, 0.12);
  pivot.add(model);
  scene.add(pivot);

  const uniforms = {
    uTime: { value: 0 }, uScale: { value: 1 }, uPulse: { value: 0 },
    uColor: { value: 0 }, uMesh: { value: 0 }, uPointer: { value: new Vector2(5, 5) },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true });
  const points = new Points(unpack(cloud), material);
  model.add(points);

  const mesh = glb.scene.getObjectByProperty('isMesh', true) as Mesh<BufferGeometry, MeshBasicMaterial>;
  mesh.material.dispose();
  mesh.material = new MeshBasicMaterial({ color: 0x040a1e, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const lines = new LineSegments(new WireframeGeometry(mesh.geometry), new LineBasicMaterial({
    color: 0x91c0ff, transparent: true, opacity: 0.9,
  }));
  lines.renderOrder = 1;
  mesh.add(lines);
  model.add(mesh);

  let mode: Mode = 'Particles';
  let yaw = 0, pitch = 0, lastTime = 0, time = 0, raf = 0, pulse = 2;
  let visible = false;
  let drag: { id: number; x: number; y: number; yaw: number; pitch: number } | null = null;
  const target = new Vector2(5, 5);
  function frame(now: number) {
    raf = 0;
    if (!visible || signal.aborted) return;
    const dt = Math.min(0.06, (now - lastTime) / 1000);
    lastTime = now;
    const still = reduce.matches;
    if (!still) time += dt;
    pulse += dt;
    const mix = still ? 1 : 1 - Math.exp(-dt * 12);
    const turn = still || drag ? 0 : 0.085 * Math.sin(time * 0.7);
    pivot.rotation.y += (yaw + turn - pivot.rotation.y) * mix;
    pivot.rotation.x += (pitch - pivot.rotation.x) * mix;
    uniforms.uTime.value = time;
    uniforms.uPointer.value.lerp(target, mix);
    uniforms.uColor.value += (Number(mode === 'Color') - uniforms.uColor.value) * mix;
    uniforms.uMesh.value += (Number(mode === 'Wireframe') - uniforms.uMesh.value) * mix;
    uniforms.uPulse.value = still || pulse >= 1.2 ? 0 : Math.sin(pulse / 1.2 * Math.PI) ** 2 * 0.72;
    mesh.visible = mode === 'Wireframe' && uniforms.uPulse.value < 0.07;
    material.depthWrite = !mesh.visible;
    renderer.render(scene, camera);
    if (!still) requestFrame();
  }
  function requestFrame() {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  }
  const resize = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const pixels = Math.min(1800, Math.round(width * devicePixelRatio));
    if (!pixels || (pixels === canvas.width && pixels === canvas.height)) return;
    renderer.setSize(pixels, pixels, false);
    const compact = width < 550;
    points.geometry.setDrawRange(0, compact ? 140000 : Infinity);
    uniforms.uScale.value = (pixels / 680) * (compact ? 1.32 : 1);
    if (visible) renderer.render(scene, camera);
  });
  resize.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    requestFrame();
  });
  visibility.observe(canvas);

  const reset = () => {
    yaw = pitch = 0;
    target.set(5, 5);
    requestFrame();
  };
  function scatter() {
    if (reduce.matches) return;
    pulse = 0;
    requestFrame();
  }
  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch };
    target.set(5, 5);
  }, { signal });
  canvas.addEventListener('pointermove', e => {
    const bounds = canvas.getBoundingClientRect();
    if (drag && e.pointerId === drag.id) {
      yaw = drag.yaw + (e.clientX - drag.x) * 5 / bounds.width;
      pitch = MathUtils.clamp(drag.pitch + (e.clientY - drag.y) * 2 / bounds.height, -0.58, 0.58);
      requestFrame();
    } else if (!drag && !reduce.matches && e.pointerType === 'mouse') {
      target.set(((e.clientX - bounds.left) / bounds.width - 0.5) * 3.2, (0.5 - (e.clientY - bounds.top) / bounds.height) * 3.2);
    }
  }, { signal });
  canvas.addEventListener('pointerleave', () => target.set(5, 5), { signal });
  canvas.addEventListener('pointerup', e => {
    if (drag && e.pointerId === drag.id && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) scatter();
  }, { signal });
  canvas.addEventListener('lostpointercapture', () => { drag = null; }, { signal });
  canvas.addEventListener('keydown', e => {
    switch (e.key) {
      case 'ArrowLeft': yaw -= 0.24; break;
      case 'ArrowRight': yaw += 0.24; break;
      case 'ArrowUp': pitch = Math.max(-0.58, pitch - 0.12); break;
      case 'ArrowDown': pitch = Math.min(0.58, pitch + 0.12); break;
      case 'Home': reset(); break;
      case ' ': scatter(); break;
      default: return;
    }
    e.preventDefault();
    requestFrame();
  }, { signal });
  canvas.addEventListener('webglcontextlost', () => { visible = false; fallback(); }, { signal });
  reduce.addEventListener('change', requestFrame, { signal });
  return {
    setMode(next) {
      mode = next;
      requestFrame();
    },
    reset,
    dispose() {
      cancelAnimationFrame(raf);
      visibility.disconnect();
      resize.disconnect();
      for (const object of [points, mesh, lines]) {
        object.geometry.dispose();
        object.material.dispose();
      }
      renderer.dispose();
    },
  };
}
