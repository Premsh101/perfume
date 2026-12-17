// 3D wood-fired distillery, driven by scroll. Loaded on demand by site.js.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const brickTex = () => {
  const t = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = "#2f160d"; g.fillRect(0, 0, w, h);
    const bw = 64, bh = 32;
    for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) {
      const x = c * bw + (r % 2 ? bw / 2 : 0), y = r * bh;
      const l = 26 + Math.random() * 12, s = 45 + Math.random() * 14;
      g.fillStyle = `hsl(${12 + Math.random() * 8} ${s}% ${l}%)`;
      g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x + 2, y + bh - 8, bw - 4, 6);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
const glowTex = () => canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.55)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
const logEndTex = () => canvasTex(128, 128, (g) => {
  g.fillStyle = "#b98a55"; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#7a5229"; g.lineWidth = 2;
  for (let r = 8; r < 64; r += 9) { g.beginPath(); g.arc(64 + (Math.random() - .5) * 4, 64, r, 0, 6.3); g.stroke(); }
});

export function mount(section) {
  const canvas = section.querySelector("[data-still3d]");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xfff1d6, 2.2);
  key.position.set(-6, 10, 7); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4, near: 1, far: 30 });
  key.shadow.bias = -0.0004;
  scene.add(key, new THREE.AmbientLight(0x9fd0b4, 0.35));

  const world = new THREE.Group();
  world.position.x = -1.75;
  scene.add(world);
  const add = (mesh, shadow = true) => { mesh.castShadow = shadow; mesh.receiveShadow = shadow; world.add(mesh); return mesh; };

  // materials
  const copper = new THREE.MeshStandardMaterial({ color: 0xc27a3e, metalness: 1, roughness: 0.28 });
  const copperDark = new THREE.MeshStandardMaterial({ color: 0x7c4722, metalness: 1, roughness: 0.45 });
  const bricks = brickTex();
  const brick = (rx, ry) => { const m = bricks.clone(); m.repeat.set(rx, ry); m.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: m, roughness: 0.95 }); };
  const wood = new THREE.MeshStandardMaterial({ color: 0x7b4f2b, roughness: 0.9 });
  const woodEnd = new THREE.MeshStandardMaterial({ map: logEndTex(), roughness: 0.85 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xa9d6c8, transparent: true, opacity: 0.2, roughness: 0.04, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
  const glow = glowTex();

  // ground shadow
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.45 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // furnace
  add(new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.2, 2.1), brick(2.4, 2.2))).position.set(0, 0.6, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 2.3), new THREE.MeshStandardMaterial({ color: 0x5a2b1b, roughness: 0.9 }))).position.set(0, 1.27, 0);
  const arch = new THREE.Shape();
  arch.moveTo(-0.5, 0); arch.lineTo(-0.5, 0.42); arch.absarc(0, 0.42, 0.5, Math.PI, 0, true); arch.lineTo(0.5, 0);
  const mouth = new THREE.Mesh(new THREE.ShapeGeometry(arch, 24), new THREE.MeshBasicMaterial({ color: 0x120603 }));
  mouth.position.set(0, 0.02, 1.052); world.add(mouth);
  // chimney
  add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.3, 0.5), brick(0.5, 4))).position.set(-0.95, 2.15, -0.95);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.62), new THREE.MeshStandardMaterial({ color: 0x5a2b1b, roughness: 0.9 }))).position.set(-0.95, 4.35, -0.95);

  // logs: in the fire and stacked beside it
  const logGeo = new THREE.CylinderGeometry(0.13, 0.13, 1.1, 14);
  const log = (x, y, z, len = 1) => { const m = add(new THREE.Mesh(logGeo, [wood, woodEnd, woodEnd])); m.rotation.x = Math.PI / 2; m.scale.y = len; m.position.set(x, y, z); return m; };
  [[-0.24, 0.14], [0.02, 0.15], [0.27, 0.14], [-0.1, 0.36], [0.16, 0.36]].forEach(([x, y]) => log(x, y, 1.0, 0.7));
  const sx = 1.75, sz = 1.25;
  [0, 1, 2, 3].forEach((i) => log(sx + (i - 1.5) * 0.27, 0.13, sz));
  [0, 1, 2].forEach((i) => log(sx + (i - 1) * 0.27, 0.36, sz));
  [0, 1].forEach((i) => log(sx + (i - 0.5) * 0.27, 0.59, sz));

  // vertical still
  const R = 0.82, H = 2.0, baseY = 1.34;
  add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 48), copper)).position.set(0, baseY + H / 2, 0);
  const dome = add(new THREE.Mesh(new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), copper));
  dome.scale.y = 0.7; dome.position.set(0, baseY + H, 0);
  [0.25, 1.0, 1.75].forEach((y) => { const t = add(new THREE.Mesh(new THREE.TorusGeometry(R + 0.012, 0.035, 10, 64), copperDark)); t.rotation.x = Math.PI / 2; t.position.set(0, baseY + y, 0); });
  const hatch = add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 32), copperDark)); hatch.rotation.x = Math.PI / 2; hatch.position.set(0, baseY + 1.38, R + 0.01);
  const hatchRing = add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 10, 32), copper)); hatchRing.position.set(0, baseY + 1.38, R + 0.05);
  // charging funnel
  const FX = -0.42, FZ = 0.3, FY = baseY + H + 0.62;
  const funnel = add(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.1, 0.42, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xc27a3e, metalness: 1, roughness: 0.3, side: THREE.DoubleSide })));
  funnel.position.set(FX, FY - 0.14, FZ);
  // basket of flowers
  const BX = -1.5, BY = FY + 0.95, BZ = 0.3;
  const basket = new THREE.Group();
  const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.32, 0.5, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x9a6b3a, roughness: 0.9, side: THREE.DoubleSide })); bMesh.castShadow = true;
  const bBase = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), new THREE.MeshStandardMaterial({ color: 0x7b5229, roughness: 0.9, side: THREE.DoubleSide })); bBase.rotation.x = Math.PI / 2; bBase.position.y = -0.25;
  const heap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12), new THREE.MeshStandardMaterial({ color: 0xd9809a, roughness: 0.8 })); heap.scale.set(1, 0.35, 1); heap.position.y = 0.2;
  basket.add(bMesh, bBase, heap); basket.position.set(BX, BY, BZ); basket.rotation.z = -1.05; world.add(basket);

  // petals falling into the funnel
  const PET = 70;
  const petals = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshStandardMaterial({ roughness: 0.7 }), PET);
  const petalSeed = Array.from({ length: PET }, () => ({ o: Math.random(), dx: (Math.random() - 0.5) * 0.3, dz: (Math.random() - 0.5) * 0.3, r: Math.random() * 6.3, s: 0.7 + Math.random() * 0.7 }));
  const pc = new THREE.Color();
  petalSeed.forEach((_, i) => petals.setColorAt(i, pc.setHSL(0.93 + Math.random() * 0.05, 0.55 + Math.random() * 0.2, 0.6 + Math.random() * 0.18)));
  petals.castShadow = true; world.add(petals);
  const dummy = new THREE.Object3D();

  // swan neck
  const neck = new THREE.CatmullRomCurve3([[0.22, baseY + H + 0.5, 0], [0.22, baseY + H + 1.0, 0], [0.5, baseY + H + 1.42, 0], [1.3, baseY + H + 1.55, 0], [2.3, baseY + H + 1.5, 0], [2.8, baseY + H + 1.15, 0], [2.95, baseY + H + 0.6, 0], [2.95, baseY + H + 0.1, 0]].map((p) => new THREE.Vector3(...p)));
  add(new THREE.Mesh(new THREE.TubeGeometry(neck, 90, 0.1, 16), copper));
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.16, 20), copperDark)).position.set(0.22, baseY + H + 0.5, 0);

  // condenser on a plinth
  const CX = 2.95, tankBot = 1.0, tankTop = 3.4, TR = 0.72;
  add(new THREE.Mesh(new THREE.BoxGeometry(1.7, tankBot, 1.7), brick(1.6, 1.6))).position.set(CX, tankBot / 2, 0);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, tankTop - tankBot, 48, 1, true), glass); tank.position.set(CX, (tankTop + tankBot) / 2, 0); tank.renderOrder = 3; world.add(tank);
  [tankBot + 0.03, tankTop].forEach((y) => { const t = add(new THREE.Mesh(new THREE.TorusGeometry(TR, 0.04, 10, 64), copperDark)); t.rotation.x = Math.PI / 2; t.position.set(CX, y, 0); });
  const water = new THREE.Mesh(new THREE.CylinderGeometry(TR - 0.03, TR - 0.03, tankTop - tankBot - 0.25, 40), new THREE.MeshStandardMaterial({ color: 0x3f9484, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false }));
  water.position.set(CX, (tankTop + tankBot) / 2 - 0.1, 0); water.renderOrder = 2; world.add(water);
  const coilPts = [];
  const turns = 6, coilTop = tankTop - 0.25, coilBot = tankBot + 0.3;
  coilPts.push(new THREE.Vector3(CX, tankTop + 0.12, 0));
  for (let i = 0; i <= turns * 24; i++) { const a = (i / 24) * Math.PI * 2, u = i / (turns * 24); coilPts.push(new THREE.Vector3(CX + Math.sin(a) * 0.44 * Math.min(1, u * 12 + 0.1), coilTop + (coilBot - coilTop) * u, Math.cos(a) * 0.44 * Math.min(1, u * 12 + 0.1) - 0.0)); }
  coilPts.push(new THREE.Vector3(CX + 0.6, coilBot - 0.12, 0.25), new THREE.Vector3(CX + 0.95, coilBot - 0.15, 0.3), new THREE.Vector3(CX + 1.02, coilBot - 0.32, 0.3));
  const coil = new THREE.CatmullRomCurve3(coilPts);
  const coilMesh = new THREE.Mesh(new THREE.TubeGeometry(coil, 420, 0.055, 10), copper); coilMesh.renderOrder = 1; world.add(coilMesh);

  // receiver flask + oil
  const RX = CX + 1.02, RZ = 0.3;
  const flask = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.34, 0], [0.4, 0.08], [0.4, 0.44], [0.27, 0.6], [0.17, 0.66], [0.17, 0.74]].map(([x, y]) => new THREE.Vector2(x, y)), 40), glass.clone());
  flask.material.opacity = 0.36; flask.position.set(RX, 0, RZ); flask.renderOrder = 4; world.add(flask);
  const oilMat = new THREE.MeshStandardMaterial({ color: 0xd08a12, emissive: 0x6b3a00, emissiveIntensity: 0.45, roughness: 0.18, transparent: true, opacity: 0.95 });
  const oil = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1, 32), oilMat); oil.renderOrder = 2; world.add(oil);
  const drops = [0, 1, 2].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), oilMat); world.add(d); return d; });

  // sprites: fire, smoke, vapour flow
  const sprite = (color, blending = THREE.AdditiveBlending, depthTest = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, transparent: true, depthWrite: false, depthTest, blending })); world.add(s); return s; };
  const flames = Array.from({ length: 34 }, () => ({ s: sprite(0xffa040), o: Math.random(), x: (Math.random() - 0.5) * 0.7, z: 1.02 + Math.random() * 0.2, v: 0.7 + Math.random() * 0.6 }));
  const smoke = Array.from({ length: 12 }, () => ({ s: sprite(0x9fb0a6, THREE.NormalBlending), o: Math.random(), d: (Math.random() - 0.5) * 0.5 }));
  const flowA = Array.from({ length: 12 }, (_, i) => ({ s: sprite(0xffffff, THREE.AdditiveBlending, false), o: i / 12 }));
  const flowB = Array.from({ length: 22 }, (_, i) => ({ s: sprite(0xffe2a0, THREE.AdditiveBlending, false), o: i / 22 }));
  const fireLight = new THREE.PointLight(0xff7a2a, 6, 9, 1.6); fireLight.position.set(0, 0.5, 1.5); world.add(fireLight);
  const oilLight = new THREE.PointLight(0xffc860, 0, 3, 2); oilLight.position.set(RX, 0.5, RZ + 0.4); world.add(oilLight);

  // camera path: overview → load → fire → condense → collect (scene-local coordinates)
  const shots = [
    { p: [1.9, 3.3, 11.6], l: [1.75, 2.45, 0] },
    { p: [-0.9, 5.5, 6.4], l: [-0.55, 4.25, 0.2] },
    { p: [-1.5, 1.0, 5.8], l: [0.2, 0.85, 0.5] },
    { p: [5.4, 4.6, 6.6], l: [2.1, 3.0, 0] },
    { p: [5.4, 1.5, 5.0], l: [3.0, 0.8, 0.2] },
  ].map((s) => ({ p: new THREE.Vector3(...s.p), l: new THREE.Vector3(...s.l) }));
  const camP = shots[0].p.clone(), camL = shots[0].l.clone(), tp = new THREE.Vector3(), tl = new THREE.Vector3(), off = new THREE.Vector3();
  let progress = 0, step = -1, wide = 1, raf = 0, visible = false, w = 0, h = 0;
  const pointer = { x: 0, y: 0 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || (r.width === w && r.height === h)) return;
    w = r.width; h = r.height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (w > 960) camera.setViewOffset(w, h, -w * 0.17, 0, w, h); else camera.setViewOffset(w, h, 0, h * 0.21, w, h);
    camera.updateProjectionMatrix();
    wide = Math.max(1, (w > 960 ? 1.75 : 1.35) / camera.aspect);
  };
  const readScroll = () => {
    const r = section.getBoundingClientRect();
    progress = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    const s = Math.round(progress * 4);
    if (s !== step) { step = s; section.dataset.step = String(s); }
    section.style.setProperty("--p", progress.toFixed(4));
    const near = r.top < window.innerHeight + 200 && r.bottom > -200;
    if (near && !visible) { visible = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    visible = near;
  };

  const frame = (ms) => {
    const t = ms / 1000;
    resize();
    // camera
    const f = progress * 4, i = Math.min(3, Math.floor(f)), u = smooth(clamp((f - i - 0.18) / 0.64));
    tp.lerpVectors(shots[i].p, shots[i + 1].p, u); tl.lerpVectors(shots[i].l, shots[i + 1].l, u);
    off.subVectors(tp, tl).multiplyScalar(wide); tp.addVectors(tl, off);
    tp.x += Math.sin(t * 0.25) * 0.25 + pointer.x * 0.5; tp.y += Math.cos(t * 0.2) * 0.1 - pointer.y * 0.3;
    camP.lerp(tp, 0.07); camL.lerp(tl, 0.07);
    camera.position.set(camP.x + world.position.x, camP.y, camP.z);
    camera.lookAt(camL.x + world.position.x, camL.y, camL.z);

    // petals: basket lip → arc → funnel
    petalSeed.forEach((p, k) => {
      const a = (t * 0.42 + p.o) % 1;
      const x0 = BX + 0.42, y0 = BY + 0.05, x1 = FX, y1 = FY;
      let x, y, sc = p.s;
      if (a < 0.75) { const q = a / 0.75; x = x0 + (x1 - x0) * q + p.dx * (1 - q); y = y0 + (y1 - y0) * q * q + Math.sin(q * Math.PI) * 0.12; }
      else { const q = (a - 0.75) / 0.25; x = x1 + p.dx * 0.1; y = y1 - q * 0.45; sc *= 1 - q; }
      dummy.position.set(x, y, BZ + p.dz * (a < 0.75 ? 1 - a / 0.75 : 0));
      dummy.rotation.set(t * 2 + p.r, p.r, t * 1.5 + p.r); dummy.scale.set(sc, sc * 0.28, sc * 0.75); dummy.updateMatrix();
      petals.setMatrixAt(k, dummy.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
    basket.rotation.z = -1.05 + Math.sin(t * 1.3) * 0.05;

    // fire
    const heat = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3);
    flames.forEach((fl) => {
      const a = (t * fl.v + fl.o) % 1;
      fl.s.position.set(fl.x * (1 - a * 0.6) + Math.sin(t * 6 + fl.o * 20) * 0.04, 0.2 + a * 0.85, fl.z);
      const sc = (0.55 - a * 0.4) * (0.9 + heat * 0.3); fl.s.scale.set(sc, sc * 1.5, 1);
      fl.s.material.opacity = (1 - a) * 0.5; fl.s.material.color.setHSL(0.11 - a * 0.09, 1, 0.6 - a * 0.15);
    });
    fireLight.intensity = 5 + heat * 4;
    smoke.forEach((sm) => {
      const a = (t * 0.12 + sm.o) % 1;
      sm.s.position.set(-0.95 + Math.sin(a * 5 + sm.o * 9) * 0.25 * a + sm.d * a, 4.5 + a * 2.6, -0.95);
      const sc = 0.4 + a * 1.3; sm.s.scale.set(sc, sc, 1); sm.s.material.opacity = Math.sin(a * Math.PI) * 0.22;
    });

    // vapour through the neck, condensate through the coil
    flowA.forEach((fl) => { const a = (t * 0.16 + fl.o) % 1; neck.getPointAt(a, fl.s.position); fl.s.scale.setScalar(0.3); fl.s.material.opacity = Math.sin(a * Math.PI) * 0.75; });
    flowB.forEach((fl) => { const a = (t * 0.07 + fl.o) % 1; coil.getPointAt(a, fl.s.position); fl.s.scale.setScalar(0.2 - a * 0.06); fl.s.material.opacity = 0.75; fl.s.material.color.setHSL(0.11, a, 0.95 - a * 0.3); });

    // oil level follows the scroll; drops keep falling
    const level = 0.05 + 0.31 * smooth(clamp((progress - 0.55) / 0.45));
    oil.scale.y = level; oil.position.set(RX, 0.02 + level / 2, RZ);
    drops.forEach((d, k) => { const a = (t * 0.9 + k / 3) % 1; d.position.set(RX, coilBot - 0.36 - a * a * (coilBot - 0.4 - level), RZ); d.visible = a < 0.95; });
    oilLight.intensity = level * 2;

    renderer.render(scene, camera);
    if (visible) raf = requestAnimationFrame(frame);
  };

  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("resize", readScroll);
  section.addEventListener("pointermove", (e) => { pointer.x = e.clientX / window.innerWidth - 0.5; pointer.y = e.clientY / window.innerHeight - 0.5; });
  resize();
  readScroll();
}
