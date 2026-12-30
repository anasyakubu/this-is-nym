import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Kind = "phone" | "tablet";
type Options = {
  canvas: HTMLCanvasElement;
  devices: { kind: Kind; screen: string }[];
  still: boolean;
  onReady: () => void;
};

export type DeviceScene = {
  /** Brings one device to the front. -1 shows all of them. */
  focus: (index: number) => void;
  dispose: () => void;
};

const BLUE = 0x0088d1;
const SKY = 0x03a9f5;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function slab(w: number, h: number, r: number, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: depth - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 24,
  });
  g.translate(0, 0, -depth / 2 + bevel);
  return g;
}

/** A device whose screen is `w` by `h`, standing with its bottom edge at y = 0. */
function makeDevice(kind: Kind, texture: THREE.Texture) {
  const phone = kind === "phone";
  const w = phone ? 0.94 : 2.42;
  const h = phone ? 2.03 : 1.69;
  const border = phone ? 0.045 : 0.11;
  const depth = phone ? 0.11 : 0.09;
  const r = phone ? 0.15 : 0.09;

  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    slab(w + border * 2 + 0.03, h + border * 2 + 0.03, r + border, depth, 0.022),
    new THREE.MeshStandardMaterial({ color: 0x9aa3aa, metalness: 1, roughness: 0.28 }),
  );
  const face = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRect(w + border * 2, h + border * 2, r + border - 0.01), 24),
    new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.9, envMapIntensity: 0.25 }),
  );
  face.position.z = depth / 2 + 0.001;
  const glass = new THREE.ShapeGeometry(roundedRect(w, h, r), 24);
  const uv = glass.attributes.uv;
  const at = glass.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, at.getX(i) / w + 0.5, at.getY(i) / h + 0.5);
  const screen = new THREE.Mesh(
    glass,
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
  screen.position.z = depth / 2 + 0.003;
  frame.castShadow = true;
  group.add(frame, face, screen);
  group.children.forEach((c) => (c.position.y += h / 2 + border + 0.015));
  return group;
}

export function createDeviceScene({ canvas, devices, still, onReady }: Options): DeviceScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.65;

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(-4.5, 7, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 20 });
  scene.add(sun);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ opacity: 0.2, color: 0x0b2a3d }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Each device stands on its own block
  const places = [
    { x: -1.75, wide: -2.75, z: 0.5, top: 0.3, turn: 0.36, w: 1.5, d: 1.0, color: BLUE },
    { x: 0.3, wide: 0.15, z: -0.5, top: 0.62, turn: 0.04, w: 3.1, d: 1.1, color: 0x25323b },
    { x: 2.25, wide: 2.95, z: 0.55, top: 0.16, turn: -0.44, w: 1.5, d: 1.0, color: SKY },
  ];
  const loader = new THREE.TextureLoader();
  const stands = places.map((p, i) => {
    const stand = new THREE.Group();
    stand.position.set(p.x, 0, p.z);
    stand.rotation.y = p.turn;
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(p.w, p.top, p.d),
      new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.62 }),
    );
    block.position.y = p.top / 2;
    block.castShadow = block.receiveShadow = true;
    const texture = loader.load(devices[i].screen, () => {
      loaded++;
      if (loaded === places.length) {
        start = performance.now();
        onReady();
        wake();
      }
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const device = makeDevice(devices[i].kind, texture);
    device.position.set(0, p.top, 0);
    device.rotation.x = -0.12;
    stand.add(block, device);
    scene.add(stand);
    return { ...p, stand, device, near: p.x, kind: devices[i].kind };
  });

  let loaded = 0;
  let start = 0;
  let frame = 0;
  let visible = true;
  let selected = -1;
  let aspect = 1;
  const pointer = { x: 0, y: 0 };
  const eye = new THREE.Vector3();
  const look = new THREE.Vector3();
  const eyeGoal = new THREE.Vector3();
  const lookGoal = new THREE.Vector3();
  let placed = false;

  const aim = () => {
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fit = (w: number, h: number) => Math.max(h / 2 / half, w / 2 / half / aspect);
    if (selected < 0) {
      const wide = aspect > 2.1;
      const d = fit(wide ? 7.9 : 5.5, 2.75) + 0.8;
      const x = wide ? 0.1 : 0.25;
      lookGoal.set(x, 1.24, 0);
      eyeGoal.set(x - d * 0.08 + pointer.x * 0.8, 1.24 + d * 0.13 - pointer.y * 0.35, d);
    } else {
      const s = stands[selected];
      const phone = s.kind === "phone";
      const d = fit(phone ? 1.4 : 2.9, phone ? 2.15 : 1.95) + 0.3;
      const face = s.turn * 0.72;
      lookGoal.set(s.x, s.top + (phone ? 1.4 : 1.12), s.z);
      eyeGoal.set(
        s.x + Math.sin(face) * d + pointer.x * 0.35,
        lookGoal.y + d * 0.1 - pointer.y * 0.2,
        s.z + Math.cos(face) * d,
      );
    }
  };

  const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

  const render = (now: number) => {
    frame = 0;
    if (loaded < places.length) return;
    aim();
    const k = still || !placed ? 1 : 0.075;
    placed = true;
    eye.lerp(eyeGoal, k);
    look.lerp(lookGoal, k);
    camera.position.copy(eye);
    camera.lookAt(look);

    // On load the blocks rise and the devices are set down on them
    let settling = false;
    stands.forEach((s, i) => {
      const t = still ? 1 : (now - start - i * 170) / 1100;
      if (t < 1) settling = true;
      const e = ease(t);
      s.stand.position.y = (e - 1) * 1.6;
      s.device.position.y = s.top + (1 - e) * 1.9;
      s.device.rotation.y = (1 - e) * -1.3;
      s.stand.visible = t > 0;
    });
    renderer.render(scene, camera);
    if (visible && (settling || eye.distanceTo(eyeGoal) > 0.002)) wake();
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const sizes = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    aspect = camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Short, wide canvases have room to spread the devices out
    stands.forEach((s) => {
      s.x = aspect > 2.1 ? s.wide : s.near;
      s.stand.position.x = s.x;
    });
    placed = false;
    wake();
  });
  sizes.observe(canvas);
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  });
  seen.observe(canvas);
  const onMove = (e: PointerEvent) => {
    if (still || e.pointerType === "touch" || !visible) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    wake();
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  return {
    focus: (index) => {
      selected = index;
      wake();
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
