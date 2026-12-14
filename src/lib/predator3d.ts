import * as THREE from "three";

export interface ArmorFinishPreset {
  id: "jungle" | "crimson" | "copper";
  name: string;
  primary: number;
  secondary: number;
  highlight: number;
  visorGlow: number;
  roughness: number;
  metalness: number;
}

export const ARMOR_FINISHES: ArmorFinishPreset[] = [
  {
    id: "jungle",
    name: "Jungle Gunmetal",
    primary: 0x8b949e,
    secondary: 0x3b414a,
    highlight: 0xd0d7de,
    visorGlow: 0xff2218,
    roughness: 0.4,
    metalness: 0.68,
  },
  {
    id: "crimson",
    name: "PREDDDEV Tactical",
    primary: 0x484d57,
    secondary: 0x202329,
    highlight: 0xd91f27,
    visorGlow: 0xff2424,
    roughness: 0.36,
    metalness: 0.72,
  },
  {
    id: "copper",
    name: "City Bronze",
    primary: 0x9e714f,
    secondary: 0x4a3222,
    highlight: 0xd1a272,
    visorGlow: 0xff4018,
    roughness: 0.42,
    metalness: 0.68,
  },
];

function createSeededRandom(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();

  const domeGeo = new THREE.SphereGeometry(30, 32, 24);
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#aeb8c4");
  grad.addColorStop(0.38, "#6f7985");
  grad.addColorStop(0.55, "#2b3038");
  grad.addColorStop(1, "#121418");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = "rgba(255, 250, 244, 0.85)";
  ctx.fillRect(60, 30, 120, 70);
  ctx.fillStyle = "rgba(180, 205, 235, 0.6)";
  ctx.fillRect(320, 42, 110, 65);
  ctx.fillStyle = "rgba(217, 31, 39, 0.65)";
  ctx.fillRect(210, 70, 90, 40);

  const domeTex = new THREE.CanvasTexture(c);
  domeTex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(
    domeGeo,
    new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide })
  );
  envScene.add(dome);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  domeGeo.dispose();
  domeTex.dispose();
  return envRT.texture;
}

function createGunmetalTextures() {
  const size = 512;
  const colC = document.createElement("canvas");
  const roughC = document.createElement("canvas");
  const bumpC = document.createElement("canvas");
  colC.width = colC.height = size;
  roughC.width = roughC.height = size;
  bumpC.width = bumpC.height = size;

  const cCtx = colC.getContext("2d")!;
  const rCtx = roughC.getContext("2d")!;
  const bCtx = bumpC.getContext("2d")!;

  const baseGrad = cCtx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, "#cfd5dc");
  baseGrad.addColorStop(0.5, "#b3bac3");
  baseGrad.addColorStop(1, "#8c949e");
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = "#6e6e6e";
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(48271);

  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 8 + rand() * 28;
    const isBright = rand() > 0.5;
    const g = cCtx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(
      0,
      isBright ? "rgba(245, 248, 252, 0.24)" : "rgba(32, 36, 42, 0.28)"
    );
    g.addColorStop(1, "rgba(0,0,0,0)");
    cCtx.fillStyle = g;
    cCtx.beginPath();
    cCtx.arc(x, y, rad, 0, Math.PI * 2);
    cCtx.fill();

    const rg = rCtx.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(
      0,
      isBright ? "rgba(65, 65, 65, 0.35)" : "rgba(170, 170, 170, 0.35)"
    );
    rg.addColorStop(1, "rgba(120,120,120,0)");
    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, rad, 0, Math.PI * 2);
    rCtx.fill();
  }

  for (let i = 0; i < 1800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 18 + rand() * 75;
    cCtx.strokeStyle =
      rand() > 0.5 ? "rgba(245, 248, 252, 0.11)" : "rgba(24, 28, 34, 0.14)";
    cCtx.lineWidth = 0.8 + rand() * 0.7;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + len, y + (rand() - 0.5) * 3);
    cCtx.stroke();
  }

  for (let i = 0; i < 150; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const ang = rand() * Math.PI * 2;
    const len = 10 + rand() * 36;
    const ex = x + Math.cos(ang) * len;
    const ey = y + Math.sin(ang) * len;

    cCtx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    cCtx.lineWidth = 1 + rand() * 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(ex, ey);
    cCtx.stroke();

    bCtx.strokeStyle = "rgba(28, 28, 28, 0.65)";
    bCtx.lineWidth = 1.4;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(ex, ey);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colC);
  const roughnessMap = new THREE.CanvasTexture(roughC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  map.colorSpace = THREE.SRGBColorSpace;
  [map, roughnessMap, bumpMap].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
  });
  return { map, roughnessMap, bumpMap };
}

function createHexMeshTexture() {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#080a0d";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#48505a";
  ctx.lineWidth = 2;
  for (let i = -size; i < size * 2; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + size, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createRibbedDreadTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#121316";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 8) {
    const g = ctx.createLinearGradient(0, y, 0, y + 8);
    g.addColorStop(0, "#070809");
    g.addColorStop(0.45, "#2d3138");
    g.addColorStop(1, "#070809");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, size, 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  return tex;
}

export function createGlowSpriteTexture(innerColor: string, midColor: string) {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.24, innerColor);
  g.addColorStop(0.6, midColor);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

/**
 * Reconfigured angular Predator Bio-Mask shell:
 * Sleeker swept forehead, sharper V-brow overhang, deeper eye recesses,
 * tapered central snout bridge, and tighter mandible cheek guards.
 */
function buildBioMaskShellGeometry(): THREE.BufferGeometry {
  const uSeg = 88;
  const vSeg = 72;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= vSeg; iv++) {
    const v = iv / vSeg;
    const vAngle = v * Math.PI;
    const sinV = Math.sin(vAngle);

    const yBase = 1.04 - v * 1.88;
    const cheekFlare = Math.exp(-Math.pow((v - 0.52) / 0.14, 2)) * 0.14;
    const crownTaper = v < 0.24 ? 0.48 + (v / 0.24) * 0.52 : 1.0;
    const jawTaper =
      v > 0.54 ? 1.0 - Math.pow((v - 0.54) / 0.46, 1.25) * 0.68 : 1.0;
    const halfWidth = (0.72 * crownTaper + cheekFlare) * jawTaper;
    const sweepBack = Math.pow(Math.max(0, 0.42 - v), 1.35) * 1.45;

    for (let iu = 0; iu <= uSeg; iu++) {
      const u = (iu / uSeg) * 2 - 1;
      const absU = Math.abs(u);
      const ang = u * Math.PI * 0.52;

      let x = Math.sin(ang) * halfWidth;
      let z = Math.cos(ang) * (0.74 * Math.pow(sinV, 0.38) + 0.34) - sweepBack;
      let y = yBase;

      if (v < 0.22) {
        y += (1 - absU) * (1 - v / 0.22) * 0.1;
      }

      // Twin swept-back temple ridges
      if (v > 0.12 && v < 0.44) {
        const ridgeDist = Math.abs(absU - (0.36 + (0.44 - v) * 0.42));
        const ridge = Math.exp(-ridgeDist * ridgeDist * 160) * 0.07;
        z += ridge;
        y += ridge * 0.45;
      }

      // Central forehead seam
      if (v > 0.16 && v < 0.42) {
        z -= Math.exp(-u * u * 280) * 0.03;
      }

      // Sharp V-shaped brow overhang
      const browV = 0.42 - absU * 0.085;
      const browBump =
        Math.exp(-Math.pow((v - browV) / 0.048, 2)) *
        Math.max(0, 1 - absU * 0.8);
      z += browBump * 0.21;
      y -= browBump * 0.025;

      // Deeply recessed angled eye sockets
      const eyeCenterV = 0.505 - (absU - 0.16) * 0.13;
      const eyeU = (absU - 0.33) / 0.16;
      const eyeV = (v - eyeCenterV) / 0.045;
      const eyeDist = eyeU * eyeU + eyeV * eyeV;
      if (eyeDist < 1.0 && absU > 0.11) {
        const recess = Math.cos(Math.sqrt(eyeDist) * (Math.PI / 2));
        z -= recess * 0.24;
      }

      // Tapered central snout + cheek hollows + mandible shields
      if (v > 0.45) {
        const muzzleWidth = 0.21 - (v - 0.45) * 0.11;
        const inMuzzle = Math.exp(
          -Math.pow(absU / Math.max(0.07, muzzleWidth), 2.5)
        );
        const lowerFade = Math.sin(Math.min(1, (v - 0.45) / 0.55) * Math.PI);
        z += inMuzzle * (0.16 * lowerFade + 0.05);

        const hollowU = (absU - (muzzleWidth + 0.14)) / 0.13;
        const hollow = Math.exp(-hollowU * hollowU) * lowerFade;
        z -= hollow * 0.13;

        const bladeU = (absU - 0.54) / 0.14;
        const blade =
          Math.exp(-bladeU * bladeU) *
          Math.sin(Math.min(1, (v - 0.44) / 0.52) * Math.PI);
        z += blade * 0.1;
        x += Math.sign(u) * blade * 0.05;
      }

      if (v > 0.85) {
        const t = (v - 0.85) / 0.15;
        z -= t * 0.12;
        y += absU * t * 0.09;
      }

      positions.push(x, y, z);
      uvs.push(iu / uSeg, 1 - v);
    }
  }

  for (let iv = 0; iv < vSeg; iv++) {
    for (let iu = 0; iu < uSeg; iu++) {
      const a = iv * (uSeg + 1) + iu;
      const b = a + 1;
      const c = a + (uSeg + 1);
      const d = c + 1;
      indices.push(a, c, d, a, d, b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export interface PredatorRig {
  root: THREE.Group;
  yaw: THREE.Group;
  pitch: THREE.Group;
  head: THREE.Group;
  bioMask: THREE.Group;
  cannon: THREE.Group;
  barrel: THREE.Group;
  muzzle: THREE.Object3D;
  triEmitters: THREE.Mesh[];
  dreads: { group: THREE.Group; phase: number }[];
  applyFinish: (preset: ArmorFinishPreset) => void;
  updateAnimation: (params: {
    elapsed: number;
    dt: number;
    targetWorld: THREE.Vector3;
    deploy: number;
    charge: number;
    recoil: number;
  }) => void;
}

export function createPredatorRig(): PredatorRig {
  const metalTex = createGunmetalTextures();
  const hexTex = createHexMeshTexture();
  const dreadTex = createRibbedDreadTexture();

  const initial = ARMOR_FINISHES[0];

  const primaryMat = new THREE.MeshStandardMaterial({
    map: metalTex.map,
    roughnessMap: metalTex.roughnessMap,
    bumpMap: metalTex.bumpMap,
    bumpScale: 0.02,
    color: initial.primary,
    metalness: initial.metalness,
    roughness: initial.roughness,
    side: THREE.DoubleSide,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    map: metalTex.map,
    roughnessMap: metalTex.roughnessMap,
    bumpMap: metalTex.bumpMap,
    bumpScale: 0.016,
    color: initial.secondary,
    metalness: 0.72,
    roughness: 0.45,
    side: THREE.DoubleSide,
  });

  const highlightMat = new THREE.MeshStandardMaterial({
    map: metalTex.map,
    roughnessMap: metalTex.roughnessMap,
    color: initial.highlight,
    metalness: 0.78,
    roughness: 0.3,
  });

  const meshVentMat = new THREE.MeshStandardMaterial({
    map: hexTex,
    bumpMap: hexTex,
    bumpScale: 0.024,
    color: 0x16191f,
    metalness: 0.68,
    roughness: 0.4,
  });

  const eyeLensMat = new THREE.MeshStandardMaterial({
    map: hexTex,
    color: 0x1e0404,
    emissive: initial.visorGlow,
    emissiveIntensity: 1.45,
    metalness: 0.42,
    roughness: 0.16,
  });

  const dreadMat = new THREE.MeshStandardMaterial({
    color: 0x15171b,
    bumpMap: dreadTex,
    bumpScale: 0.036,
    metalness: 0.22,
    roughness: 0.54,
  });

  const dreadRingMat = new THREE.MeshStandardMaterial({
    color: 0x9aa3ad,
    metalness: 0.82,
    roughness: 0.32,
  });

  const dreadBronzeMat = new THREE.MeshStandardMaterial({
    color: 0x8f6f4b,
    metalness: 0.8,
    roughness: 0.36,
  });

  const hoseMat = new THREE.MeshStandardMaterial({
    color: 0x1a1c21,
    bumpMap: dreadTex,
    bumpScale: 0.034,
    metalness: 0.38,
    roughness: 0.48,
  });

  const exportRoot = new THREE.Group();
  exportRoot.name = "Predator_BioMask_Rig";

  const yaw = new THREE.Group();
  yaw.position.y = -0.22;
  exportRoot.add(yaw);

  const pitch = new THREE.Group();
  yaw.add(pitch);

  // ── Dark Mechanical Neck & Armored Shoulder Collar (No organic skin) ──
  const collarGroup = new THREE.Group();
  collarGroup.position.set(0, -1.06, -0.06);
  exportRoot.add(collarGroup);

  const neckMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.56, 1.05, 24),
    hoseMat
  );
  neckMesh.position.set(0, 0.16, -0.18);
  collarGroup.add(neckMesh);

  const nettingCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.96, 0.54, 16),
    meshVentMat
  );
  nettingCollar.scale.set(1.3, 1.0, 0.82);
  nettingCollar.position.set(0, -0.28, -0.04);
  collarGroup.add(nettingCollar);

  const gorget = new THREE.Mesh(
    new THREE.CylinderGeometry(0.74, 1.02, 0.4, 8),
    secondaryMat
  );
  gorget.scale.set(1.24, 1.0, 0.72);
  gorget.position.set(0, -0.46, 0.05);
  collarGroup.add(gorget);

  [-1, 1].forEach((side) => {
    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 20, 14, 0, Math.PI * 1.4, 0, Math.PI * 0.48),
      primaryMat
    );
    pauldron.scale.set(1.16, 0.7, 1.15);
    pauldron.position.set(side * 1.02, -0.34, -0.04);
    pauldron.rotation.set(0.1, side * 0.5, side * -0.48);
    collarGroup.add(pauldron);

    const trim = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.022, 6, 18, Math.PI),
      highlightMat
    );
    trim.position.set(side * 0.94, -0.34, 0.18);
    trim.rotation.set(0.55, side * 0.4, side * -0.45);
    collarGroup.add(trim);
  });

  // ── Head Group ──────────────────────────────────────────────────────
  const head = new THREE.Group();
  head.position.set(0, 0.35, 0.08);
  pitch.add(head);

  // Dark inner helmet core (replaces organic skull)
  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.66, 24, 20),
    secondaryMat
  );
  innerCore.scale.set(0.92, 1.18, 1.12);
  innerCore.position.set(0, 0.08, -0.22);
  head.add(innerCore);

  // ── Sculpted Bio-Mask ───────────────────────────────────────────────
  const bioMask = new THREE.Group();
  bioMask.name = "Yautja_BioMask";
  head.add(bioMask);

  const maskShell = new THREE.Mesh(buildBioMaskShellGeometry(), primaryMat);
  maskShell.name = "BioMask_Shell";
  bioMask.add(maskShell);

  [-1, 1].forEach((side) => {
    const visorShape = new THREE.Shape();
    visorShape.moveTo(-0.18, -0.04);
    visorShape.quadraticCurveTo(0.02, -0.075, 0.2, 0.055);
    visorShape.quadraticCurveTo(0.11, 0.095, -0.05, 0.04);
    visorShape.closePath();

    const bezelGeo = new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    const bezel = new THREE.Mesh(bezelGeo, highlightMat);
    bezel.position.set(side * 0.27, 0.09, 0.78);
    bezel.rotation.set(0.08, side * -0.4, side * 0.22);
    if (side < 0) bezel.scale.x = -1;
    bioMask.add(bezel);

    const lens = new THREE.Mesh(new THREE.ShapeGeometry(visorShape), eyeLensMat);
    lens.position.set(side * 0.27, 0.09, 0.83);
    lens.rotation.set(0.08, side * -0.4, side * 0.22);
    if (side < 0) lens.scale.x = -1;
    bioMask.add(lens);

    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.17, 0.25, 0.87),
      new THREE.Vector3(side * 0.4, 0.54, 0.56),
      new THREE.Vector3(side * 0.46, 0.84, 0.04),
      new THREE.Vector3(side * 0.34, 0.92, -0.44),
    ]);
    bioMask.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(ribCurve, 22, 0.024, 8, false),
        secondaryMat
      )
    );

    for (let g = 0; g < 3; g++) {
      const vent = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, 0.15 - g * 0.03, 0.04),
        meshVentMat
      );
      vent.position.set(
        side * (0.11 + g * 0.032),
        -0.38 - g * 0.04,
        0.82 - g * 0.03
      );
      vent.rotation.set(0.14, side * 0.24, side * -0.14);
      bioMask.add(vent);
    }

    const port = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.084, 0.055, 14),
      secondaryMat
    );
    port.position.set(side * 0.54, -0.34, 0.46);
    port.rotation.set(0.12, side * 0.98, 0);
    bioMask.add(port);

    [0, 1].forEach((hIdx) => {
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.52, -0.34 - hIdx * 0.062, 0.46),
        new THREE.Vector3(side * 0.4, -0.52 - hIdx * 0.058, 0.7),
        new THREE.Vector3(side * 0.15, -0.65 - hIdx * 0.052, 0.8),
      ]);
      bioMask.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(hoseCurve, 18, 0.024, 8, false),
          hoseMat
        )
      );
    });
  });

  const keelCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.08, 0.95),
    new THREE.Vector3(0, -0.22, 0.95),
    new THREE.Vector3(0, -0.54, 0.88),
    new THREE.Vector3(0, -0.76, 0.76),
  ]);
  bioMask.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(keelCurve, 18, 0.03, 8, false),
      secondaryMat
    )
  );
  const keelAccent = new THREE.Mesh(
    new THREE.TubeGeometry(keelCurve, 16, 0.015, 6, false),
    highlightMat
  );
  keelAccent.position.z = 0.02;
  bioMask.add(keelAccent);

  // ── Flush Right-Temple Tri-Laser Pod ────────────────────────────────
  const triLaserPod = new THREE.Group();
  triLaserPod.name = "TriLaserPod";
  triLaserPod.position.set(-0.44, 0.33, 0.7);
  triLaserPod.rotation.set(-0.08, 0.22, 0);
  bioMask.add(triLaserPod);

  const podShroud = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.102, 0.2, 16),
    secondaryMat
  );
  podShroud.rotation.x = Math.PI / 2;
  triLaserPod.add(podShroud);

  const podRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.08, 0.014, 8, 18),
    highlightMat
  );
  podRing.position.z = 0.098;
  triLaserPod.add(podRing);

  const podLensBack = new THREE.Mesh(
    new THREE.CircleGeometry(0.074, 16),
    new THREE.MeshBasicMaterial({ color: 0x1e0303 })
  );
  podLensBack.position.z = 0.096;
  triLaserPod.add(podLensBack);

  const triVerts = [
    { x: 0, y: 0.038 },
    { x: -0.034, y: -0.025 },
    { x: 0.034, y: -0.025 },
  ];
  const diodeMat = new THREE.MeshBasicMaterial({ color: 0xff1c1c });
  const triEmitters: THREE.Mesh[] = [];
  triVerts.forEach((v) => {
    const diode = new THREE.Mesh(
      new THREE.SphereGeometry(0.014, 10, 10),
      diodeMat
    );
    diode.position.set(v.x, v.y, 0.104);
    triLaserPod.add(diode);
    triEmitters.push(diode);
  });

  // ── 22 Dreadlocks ───────────────────────────────────────────────────
  const dreads: { group: THREE.Group; phase: number }[] = [];
  const dreadSpecs = [
    { x: 0.0, y: 0.84, z: -0.58, sx: 0.0, bz: -1.24, len: 2.2 },
    { x: -0.22, y: 0.8, z: -0.56, sx: -0.44, bz: -1.18, len: 2.15 },
    { x: 0.22, y: 0.8, z: -0.56, sx: 0.44, bz: -1.18, len: 2.15 },
    { x: -0.42, y: 0.7, z: -0.44, sx: -0.78, bz: -1.0, len: 2.08 },
    { x: 0.42, y: 0.7, z: -0.44, sx: 0.78, bz: -1.0, len: 2.08 },
    { x: -0.6, y: 0.54, z: -0.24, sx: -0.96, bz: -0.68, len: 1.98 },
    { x: 0.6, y: 0.54, z: -0.24, sx: 0.96, bz: -0.68, len: 1.98 },
    { x: -0.66, y: 0.34, z: -0.1, sx: -1.04, bz: -0.42, len: 1.88 },
    { x: 0.66, y: 0.34, z: -0.1, sx: 1.04, bz: -0.42, len: 1.88 },
    { x: -0.68, y: 0.14, z: -0.02, sx: -1.02, bz: -0.18, len: 1.74 },
    { x: 0.68, y: 0.14, z: -0.02, sx: 1.02, bz: -0.18, len: 1.74 },
    { x: -0.16, y: 0.52, z: -0.88, sx: -0.3, bz: -1.34, len: 2.05 },
    { x: 0.16, y: 0.52, z: -0.88, sx: 0.3, bz: -1.34, len: 2.05 },
    { x: -0.42, y: 0.42, z: -0.78, sx: -0.74, bz: -1.2, len: 1.96 },
    { x: 0.42, y: 0.42, z: -0.78, sx: 0.74, bz: -1.2, len: 1.96 },
    { x: -0.6, y: 0.28, z: -0.56, sx: -0.96, bz: -0.92, len: 1.88 },
    { x: 0.6, y: 0.28, z: -0.56, sx: 0.96, bz: -0.92, len: 1.88 },
    { x: 0.0, y: 0.22, z: -0.98, sx: 0.0, bz: -1.4, len: 1.9 },
    { x: -0.28, y: 0.16, z: -0.92, sx: -0.48, bz: -1.28, len: 1.84 },
    { x: 0.28, y: 0.16, z: -0.92, sx: 0.48, bz: -1.28, len: 1.84 },
    { x: -0.52, y: 0.12, z: -0.72, sx: -0.88, bz: -1.04, len: 1.76 },
    { x: 0.52, y: 0.12, z: -0.72, sx: 0.88, bz: -1.04, len: 1.76 },
  ];

  const upVec = new THREE.Vector3(0, 1, 0);
  const downVec = new THREE.Vector3(0, -1, 0);

  dreadSpecs.forEach((d, idx) => {
    const g = new THREE.Group();
    g.position.set(d.x, d.y, d.z);
    head.add(g);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3((d.sx - d.x) * 0.55, -d.len * 0.22, (d.bz - d.z) * 0.64),
      new THREE.Vector3((d.sx - d.x) * 0.94, -d.len * 0.58, (d.bz - d.z) * 0.94),
      new THREE.Vector3((d.sx - d.x) * 1.06, -d.len * 0.96, (d.bz - d.z) * 0.86),
    ]);
    g.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 20, 0.046, 8, false),
        dreadMat
      )
    );

    const tipPos = curve.getPoint(1);
    const tipTan = curve.getTangent(1);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.044, 0.14, 8),
      dreadMat
    );
    tip.position.copy(tipPos);
    tip.quaternion.setFromUnitVectors(downVec, tipTan);
    g.add(tip);

    [0.28, 0.56, 0.8].forEach((u, rIdx) => {
      if ((idx + rIdx) % 2 === 0) {
        const pt = curve.getPoint(u);
        const tan = curve.getTangent(u);
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(0.056, 0.056, 0.066, 10),
          (idx + rIdx) % 4 === 0 ? dreadBronzeMat : dreadRingMat
        );
        ring.position.copy(pt);
        ring.quaternion.setFromUnitVectors(upVec, tan);
        g.add(ring);
      }
    });

    dreads.push({ group: g, phase: idx * 0.45 });
  });

  // ── Left-Shoulder Articulated Plasma Caster ─────────────────────────
  const cannon = new THREE.Group();
  cannon.name = "Shoulder_Plasma_Caster";
  cannon.position.set(1.12, 0.36, -0.02);
  pitch.add(cannon);

  const servoArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.13, 0.34),
    secondaryMat
  );
  servoArm.position.set(-0.2, -0.18, -0.06);
  servoArm.rotation.z = 0.44;
  cannon.add(servoArm);

  const pivotHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.24, 14),
    highlightMat
  );
  pivotHub.position.set(-0.04, -0.04, 0.04);
  pivotHub.rotation.z = Math.PI / 2;
  cannon.add(pivotHub);

  const breech = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.28, 0.6),
    secondaryMat
  );
  breech.position.z = 0.04;
  cannon.add(breech);

  const topRail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.072, 0.72, 12),
    primaryMat
  );
  topRail.rotation.x = Math.PI / 2;
  topRail.position.set(0, 0.12, 0.1);
  cannon.add(topRail);

  const barrel = new THREE.Group();
  cannon.add(barrel);

  const barrelTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 1.04, 14),
    primaryMat
  );
  barrelTube.rotation.x = Math.PI / 2;
  barrel.add(barrelTube);

  const plasmaRingMat = new THREE.MeshBasicMaterial({ color: 0xff5424 });
  [0.14, 0.3, 0.46].forEach((zOff, i) => {
    const fin = new THREE.Mesh(
      new THREE.TorusGeometry(0.095 - i * 0.008, 0.015, 6, 14),
      i === 2 ? plasmaRingMat : secondaryMat
    );
    fin.position.z = zOff;
    barrel.add(fin);
  });

  const muzzle = new THREE.Object3D();
  muzzle.position.z = 0.56;
  barrel.add(muzzle);

  const restQ = cannon.quaternion.clone();
  const tmpVec = new THREE.Vector3();
  const yawPos = new THREE.Vector3();

  function applyFinish(preset: ArmorFinishPreset) {
    primaryMat.color.setHex(preset.primary);
    primaryMat.roughness = preset.roughness;
    primaryMat.metalness = preset.metalness;
    secondaryMat.color.setHex(preset.secondary);
    highlightMat.color.setHex(preset.highlight);
    eyeLensMat.emissive.setHex(preset.visorGlow);
  }

  function updateAnimation({
    elapsed,
    dt,
    targetWorld,
    deploy,
    charge,
    recoil,
  }: {
    elapsed: number;
    dt: number;
    targetWorld: THREE.Vector3;
    deploy: number;
    charge: number;
    recoil: number;
  }) {
    yawPos.setFromMatrixPosition(yaw.matrixWorld);
    tmpVec.copy(targetWorld).sub(yawPos);

    const targetYaw = Math.max(
      -0.88,
      Math.min(0.88, Math.atan2(tmpVec.x, Math.max(0.4, tmpVec.z)))
    );
    const targetPitch = Math.max(
      -0.42,
      Math.min(0.42, -Math.atan2(tmpVec.y, Math.hypot(tmpVec.x, tmpVec.z)))
    );

    const smooth = 1 - Math.exp(-7 * dt);
    yaw.rotation.y += (targetYaw - yaw.rotation.y) * smooth;
    pitch.rotation.x += (targetPitch - pitch.rotation.x) * smooth - recoil * 0.03;

    head.position.y = 0.35 + Math.sin(elapsed * 1.65) * 0.016;

    dreads.forEach((d) => {
      d.group.rotation.x =
        Math.sin(elapsed * 1.3 + d.phase) * 0.042 - pitch.rotation.x * 0.25;
      d.group.rotation.z =
        Math.cos(elapsed * 1.05 + d.phase) * 0.03 - yaw.rotation.y * 0.14;
    });

    eyeLensMat.emissiveIntensity =
      1.25 + Math.sin(elapsed * 3.2) * 0.22 + charge * 1.3;

    cannon.updateMatrixWorld(true);
    cannon.lookAt(targetWorld);
    const aimQ = cannon.quaternion.clone();
    cannon.quaternion.copy(restQ).slerp(aimQ, deploy);
    barrel.position.z = 0.06 + deploy * 0.38 - recoil * 0.16;
  }

  return {
    root: exportRoot,
    yaw,
    pitch,
    head,
    bioMask,
    cannon,
    barrel,
    muzzle,
    triEmitters,
    dreads,
    applyFinish,
    updateAnimation,
  };
}
