"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Crosshair } from "@phosphor-icons/react";
import { prefersReducedMotion, useScrollReveal } from "@/lib/gsap";
import {
  ARMOR_FINISHES,
  createGlowSpriteTexture,
  createPredatorRig,
  createStudioEnvironment,
} from "@/lib/predator3d";

interface TargetModule {
  title: string;
  subtitle: string;
  code: string;
  pos: THREE.Vector3;
}

interface Shard3D {
  mesh: THREE.Mesh;
  origin: THREE.Vector3;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  snapPos: THREE.Vector3;
  snapRot: THREE.Euler;
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOut3(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function createTargetCardTexture(
  title: string,
  subtitle: string,
  code: string,
  highlighted: boolean
): THREE.CanvasTexture {
  const w = 512;
  const h = 340;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#141519";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = highlighted ? "#D91F27" : "#2b2e36";
  ctx.lineWidth = highlighted ? 8 : 5;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = highlighted ? "#D91F27" : "#272727";
  ctx.fillRect(28, 28, 86, 8);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 40px Geist, sans-serif";
  ctx.fillText(title, 28, 92);

  ctx.fillStyle = "#9B9B9B";
  ctx.font = "400 22px Geist, sans-serif";
  ctx.fillText(subtitle, 28, 134);

  ctx.fillStyle = "#08090B";
  ctx.fillRect(28, 198, w - 56, 100);
  ctx.strokeStyle = "#272727";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 198, w - 56, 100);

  ctx.fillStyle = "#F03039";
  ctx.font = "500 26px 'Geist Mono', monospace";
  ctx.fillText(`$ ${code}`, 48, 258);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function PredatorSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.1);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.Fog(0x000000, 14, 34);

    const envTex = createStudioEnvironment(renderer);
    scene.environment = envTex;

    // Fixed cinematic 3/4 view (no 360 orbit)
    const cam = new THREE.PerspectiveCamera(36, 16 / 7, 0.1, 100);
    const lookTarget = new THREE.Vector3(0.45, 0.02, 0.25);
    const FIXED_THETA = 0.26;
    const FIXED_PHI = 1.44;
    const BASE_RADIUS = 7.4;

    const updateCamera = () => {
      const aspectBoost = cam.aspect < 1.3 ? 1 + (1.3 - cam.aspect) * 0.7 : 1;
      const r = BASE_RADIUS * aspectBoost;
      cam.position.set(
        lookTarget.x + r * Math.sin(FIXED_PHI) * Math.sin(FIXED_THETA),
        lookTarget.y + r * Math.cos(FIXED_PHI),
        lookTarget.z + r * Math.sin(FIXED_PHI) * Math.cos(FIXED_THETA)
      );
      cam.lookAt(lookTarget);
    };

    const fit = () => {
      const w = host.clientWidth || 960;
      const h = host.clientHeight || 420;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      updateCamera();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);

    scene.add(new THREE.HemisphereLight(0xc2cbd4, 0x15171c, 0.65));

    const keyLight = new THREE.DirectionalLight(0xf6f8fa, 1.55);
    keyLight.position.set(4.5, 6.0, 6.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x7c96b8, 0.72);
    fillLight.position.set(-6.0, 2.2, 4.5);
    scene.add(fillLight);

    const rimCrimson = new THREE.DirectionalLight(0xff2b22, 1.5);
    rimCrimson.position.set(-4.0, 3.6, -5.0);
    scene.add(rimCrimson);

    const muzzleLight = new THREE.PointLight(0xff3822, 0, 12);
    scene.add(muzzleLight);

    const grid = new THREE.GridHelper(32, 32, 0x2a1416, 0x13151a);
    grid.position.y = -2.1;
    scene.add(grid);

    const rig = createPredatorRig();
    rig.root.position.set(-2.05, 0.28, 0.35);
    rig.root.scale.setScalar(0.95);
    let finishIdx = Math.floor(Math.random() * ARMOR_FINISHES.length);
    rig.applyFinish(ARMOR_FINISHES[finishIdx]);
    scene.add(rig.root);

    const targetSpecs: TargetModule[] = [
      {
        title: "predd3d",
        subtitle: "Pure Dart 3D poses",
        code: "flutter pub add predd3d",
        pos: new THREE.Vector3(0.95, 0.72, -0.35),
      },
      {
        title: "Scrapers",
        subtitle: "Structured extraction",
        code: "predd scrape url",
        pos: new THREE.Vector3(2.45, -0.32, 0.42),
      },
      {
        title: "Downloaders",
        subtitle: "Resumable queue engine",
        code: "predd get url",
        pos: new THREE.Vector3(3.48, 0.74, -0.82),
      },
    ];

    const cardWidth = 1.65;
    const cardHeight = 1.1;
    const cardGeo = new THREE.BoxGeometry(cardWidth, cardHeight, 0.08);
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x1e2026,
      metalness: 0.75,
      roughness: 0.4,
    });

    const cards = targetSpecs.map((spec, idx) => {
      const normalTex = createTargetCardTexture(
        spec.title,
        spec.subtitle,
        spec.code,
        false
      );
      const hotTex = createTargetCardTexture(
        spec.title,
        spec.subtitle,
        spec.code,
        true
      );
      const faceNormalMat = new THREE.MeshBasicMaterial({ map: normalTex });
      const faceHotMat = new THREE.MeshBasicMaterial({ map: hotTex });

      const mesh = new THREE.Mesh(cardGeo, [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        faceNormalMat,
        sideMat,
      ]);
      mesh.position.copy(spec.pos);
      mesh.rotation.y = -0.36;
      scene.add(mesh);

      const shardGroup = new THREE.Group();
      shardGroup.position.copy(spec.pos);
      shardGroup.rotation.copy(mesh.rotation);
      shardGroup.visible = false;
      scene.add(shardGroup);

      const shards: Shard3D[] = [];
      const cols = 6;
      const rows = 4;
      const sw = cardWidth / cols;
      const sh = cardHeight / rows;
      const shardGeo = new THREE.BoxGeometry(sw * 0.92, sh * 0.92, 0.06);
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0x262930,
        emissive: 0x3b0b0e,
        emissiveIntensity: 0.4,
        metalness: 0.8,
        roughness: 0.32,
      });

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = -cardWidth / 2 + sw * (c + 0.5);
          const oy = -cardHeight / 2 + sh * (r + 0.5);
          const sm = new THREE.Mesh(shardGeo, shardMat);
          sm.position.set(ox, oy, 0);
          shardGroup.add(sm);
          shards.push({
            mesh: sm,
            origin: new THREE.Vector3(ox, oy, 0),
            vel: new THREE.Vector3(),
            rotVel: new THREE.Vector3(),
            snapPos: new THREE.Vector3(),
            snapRot: new THREE.Euler(),
          });
        }
      }

      return {
        spec,
        mesh,
        normalTex,
        hotTex,
        faceNormalMat,
        faceHotMat,
        shardGroup,
        shards,
        baseY: spec.pos.y,
        phaseOffset: idx * 1.3,
      };
    });

    const crimsonGlowTex = createGlowSpriteTexture(
      "rgba(255,90,65,0.95)",
      "rgba(255,20,16,0.4)"
    );
    const dotGlowTex = createGlowSpriteTexture(
      "rgba(255,30,24,0.95)",
      "rgba(255,0,0,0.38)"
    );

    const triBeamMat = new THREE.MeshBasicMaterial({
      color: 0xff1e1e,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const triBeams = [0, 1, 2].map(() => {
      const m = new THREE.Mesh(
        new THREE.CylinderGeometry(0.007, 0.007, 1, 6),
        triBeamMat
      );
      scene.add(m);
      return m;
    });
    const triDots = [0, 1, 2].map(() => {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dotGlowTex,
          color: 0xff2222,
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false,
        })
      );
      s.scale.setScalar(0.24);
      scene.add(s);
      return s;
    });

    const plasmaBeam = new THREE.Group();
    plasmaBeam.visible = false;
    scene.add(plasmaBeam);
    const beamCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    const beamHalo = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1, 12),
      new THREE.MeshBasicMaterial({
        color: 0xff281c,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    plasmaBeam.add(beamCore, beamHalo);

    const muzzleOrb = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: crimsonGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      })
    );
    rig.muzzle.add(muzzleOrb);

    const impactFlash = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: crimsonGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        opacity: 0,
      })
    );
    scene.add(impactFlash);

    const SPARK_COUNT = 120;
    const sPos = new Float32Array(SPARK_COUNT * 3).fill(-999);
    const sVel = new Float32Array(SPARK_COUNT * 3);
    const sLife = new Float32Array(SPARK_COUNT);
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    const sparkPoints = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        size: 0.22,
        map: crimsonGlowTex,
        color: 0xff6b3d,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      })
    );
    scene.add(sparkPoints);

    let sparkIdx = 0;
    function emitSparks(origin: THREE.Vector3, count: number) {
      for (let k = 0; k < count; k++) {
        const i = sparkIdx++ % SPARK_COUNT;
        sPos[i * 3] = origin.x;
        sPos[i * 3 + 1] = origin.y;
        sPos[i * 3 + 2] = origin.z;
        sVel[i * 3] = (Math.random() - 0.5) * 6.5;
        sVel[i * 3 + 1] = Math.random() * 4.2 - 0.5;
        sVel[i * 3 + 2] = (Math.random() - 0.35) * 5.0;
        sLife[i] = 0.4 + Math.random() * 0.5;
      }
    }

    const triOffsets = [
      new THREE.Vector3(0, 0.08, 0),
      new THREE.Vector3(-0.08, -0.055, 0),
      new THREE.Vector3(0.08, -0.055, 0),
    ];

    const upVec = new THREE.Vector3(0, 1, 0);
    const diodeWorld = new THREE.Vector3();
    const muzzleWorld = new THREE.Vector3();
    const dotWorld = new THREE.Vector3();
    const dirVec = new THREE.Vector3();
    const aimPoint = new THREE.Vector3().copy(cards[0].spec.pos);

    const reduced = prefersReducedMotion();
    if (reduced) {
      cards[0].mesh.material[4] = cards[0].faceHotMat;
      rig.updateAnimation({
        elapsed: 0,
        dt: 0.016,
        targetWorld: cards[0].spec.pos,
        deploy: 0.9,
        charge: 0.4,
        recoil: 0,
      });
      rig.root.updateMatrixWorld(true);
      rig.triEmitters.forEach((em, i) => {
        em.getWorldPosition(diodeWorld);
        dotWorld.copy(cards[0].spec.pos).add(triOffsets[i]);
        dirVec.copy(dotWorld).sub(diodeWorld);
        const len = dirVec.length();
        triBeams[i].position.copy(diodeWorld).add(dotWorld).multiplyScalar(0.5);
        triBeams[i].quaternion.setFromUnitVectors(upVec, dirVec.normalize());
        triBeams[i].scale.set(1, len, 1);
        triDots[i].position.copy(dotWorld);
      });
      renderer.render(scene, cam);
      return () => {
        ro.disconnect();
        envTex.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      };
    }

    type Phase = "lock" | "charge" | "fire" | "shatter" | "rebuild" | "pause";
    const DUR: Record<Phase, number> = {
      lock: 1.05,
      charge: 0.65,
      fire: 0.32,
      shatter: 0.85,
      rebuild: 1.1,
      pause: 0.55,
    };

    let phase: Phase = "lock";
    let phaseT = 0;
    let cardIdx = Math.floor(Math.random() * cards.length);
    let deploy = 0.2;
    let charge = 0;
    let recoil = 0;
    let elapsed = 0;
    let lastTS = performance.now();
    let rafId = 0;

    const pickNextRandom = (current: number, total: number) => {
      if (total <= 1) return 0;
      const offset = 1 + Math.floor(Math.random() * (total - 1));
      return (current + offset) % total;
    };

    const tick = (ts: number) => {
      const dt = clamp((ts - lastTS) / 1000, 0, 0.05);
      lastTS = ts;
      elapsed += dt;
      phaseT += dt;

      const activeCard = cards[cardIdx];

      cards.forEach((c, idx) => {
        c.mesh.position.y =
          c.baseY + Math.sin(elapsed * 1.4 + c.phaseOffset) * 0.06;
        c.shardGroup.position.y = c.mesh.position.y;
        c.mesh.material[4] = idx === cardIdx ? c.faceHotMat : c.faceNormalMat;
      });

      const targetPos = activeCard.mesh.position;
      aimPoint.lerp(targetPos, 1 - Math.exp(-8 * Math.max(dt, 0.016)));

      let beamOn = false;

      if (phase === "lock") {
        charge = 0;
        recoil = 0;
        deploy = lerp(deploy, 0.65, 1 - Math.exp(-6 * dt));
        if (phaseT >= DUR.lock) {
          phase = "charge";
          phaseT = 0;
        }
      } else if (phase === "charge") {
        charge = clamp(phaseT / DUR.charge, 0, 1);
        deploy = lerp(deploy, 1.0, 1 - Math.exp(-10 * dt));
        if (phaseT >= DUR.charge) {
          phase = "fire";
          phaseT = 0;
          emitSparks(targetPos, 28);
        }
      } else if (phase === "fire") {
        charge = 1;
        beamOn = true;
        recoil = Math.max(0, 1 - phaseT / DUR.fire);
        emitSparks(targetPos, 4);
        if (phaseT >= DUR.fire) {
          activeCard.mesh.visible = false;
          activeCard.shardGroup.visible = true;
          activeCard.shards.forEach((s) => {
            s.mesh.position.copy(s.origin);
            s.mesh.rotation.set(0, 0, 0);
            const speed = 2.4 + Math.random() * 4.2;
            const ang = Math.random() * Math.PI * 2;
            s.vel.set(
              Math.cos(ang) * speed,
              Math.sin(ang) * speed + 1.4,
              (Math.random() - 0.35) * 3.8
            );
            s.rotVel.set(
              (Math.random() - 0.5) * 9,
              (Math.random() - 0.5) * 9,
              (Math.random() - 0.5) * 9
            );
          });
          phase = "shatter";
          phaseT = 0;
        }
      } else if (phase === "shatter") {
        charge = Math.max(0, 1 - phaseT * 2.5);
        recoil = Math.max(0, recoil - dt * 3);
        activeCard.shards.forEach((s) => {
          s.vel.y -= 7.2 * dt;
          s.mesh.position.addScaledVector(s.vel, dt);
          s.mesh.rotation.x += s.rotVel.x * dt;
          s.mesh.rotation.y += s.rotVel.y * dt;
          s.mesh.rotation.z += s.rotVel.z * dt;
        });
        if (phaseT >= DUR.shatter) {
          activeCard.shards.forEach((s) => {
            s.snapPos.copy(s.mesh.position);
            s.snapRot.copy(s.mesh.rotation);
          });
          phase = "rebuild";
          phaseT = 0;
        }
      } else if (phase === "rebuild") {
        deploy = lerp(deploy, 0.25, 1 - Math.exp(-5 * dt));
        const p = easeOut3(clamp(phaseT / DUR.rebuild, 0, 1));
        activeCard.shards.forEach((s) => {
          s.mesh.position.lerpVectors(s.snapPos, s.origin, p);
          s.mesh.rotation.set(
            lerp(s.snapRot.x, 0, p),
            lerp(s.snapRot.y, 0, p),
            lerp(s.snapRot.z, 0, p)
          );
        });
        if (phaseT >= DUR.rebuild) {
          activeCard.shardGroup.visible = false;
          activeCard.mesh.visible = true;
          phase = "pause";
          phaseT = 0;
        }
      } else if (phase === "pause") {
        charge = 0;
        deploy = lerp(deploy, 0.25, 1 - Math.exp(-5 * dt));
        if (phaseT >= DUR.pause) {
          cardIdx = pickNextRandom(cardIdx, cards.length);
          finishIdx = pickNextRandom(finishIdx, ARMOR_FINISHES.length);
          rig.applyFinish(ARMOR_FINISHES[finishIdx]);
          phase = "lock";
          phaseT = 0;
        }
      }

      rig.updateAnimation({
        elapsed,
        dt: Math.max(dt, 0.001),
        targetWorld: aimPoint,
        deploy,
        charge,
        recoil,
      });

      rig.root.updateMatrixWorld(true);

      const showTri =
        phase === "lock" || phase === "charge" || phase === "fire";
      const spreadScale = lerp(2.2, 0.55, charge);

      rig.triEmitters.forEach((em, i) => {
        triBeams[i].visible = showTri;
        triDots[i].visible = showTri;
        if (!showTri) return;

        em.getWorldPosition(diodeWorld);
        dotWorld
          .copy(aimPoint)
          .addScaledVector(triOffsets[i], spreadScale)
          .add(new THREE.Vector3(0, 0, 0.06));

        dirVec.copy(dotWorld).sub(diodeWorld);
        const len = dirVec.length();
        triBeams[i].position.copy(diodeWorld).add(dotWorld).multiplyScalar(0.5);
        triBeams[i].quaternion.setFromUnitVectors(upVec, dirVec.normalize());
        triBeams[i].scale.set(1 + charge * 0.5, len, 1 + charge * 0.5);

        triDots[i].position.copy(dotWorld);
        triDots[i].scale.setScalar(0.22 + charge * 0.14);
      });
      triBeamMat.opacity = 0.45 + charge * 0.45;

      rig.muzzle.getWorldPosition(muzzleWorld);
      muzzleOrb.scale.setScalar(0.05 + charge * 0.65 + (beamOn ? 0.45 : 0));
      muzzleLight.position.copy(muzzleWorld);
      muzzleLight.intensity = charge * 2.5 + (beamOn ? 10 : 0);

      plasmaBeam.visible = beamOn;
      if (beamOn) {
        dirVec.copy(aimPoint).sub(muzzleWorld);
        const len = dirVec.length();
        plasmaBeam.position.copy(muzzleWorld).add(aimPoint).multiplyScalar(0.5);
        plasmaBeam.quaternion.setFromUnitVectors(upVec, dirVec.normalize());
        const w = 0.85 + Math.random() * 0.45;
        beamCore.scale.set(w, len, w);
        beamHalo.scale.set(w * 1.15, len, w * 1.15);
      }

      impactFlash.position.copy(aimPoint).add(new THREE.Vector3(0, 0, 0.12));
      impactFlash.material.opacity = beamOn
        ? 1
        : Math.max(0, impactFlash.material.opacity - dt * 4);
      impactFlash.scale.setScalar(beamOn ? 1.55 : 1.1);

      for (let i = 0; i < SPARK_COUNT; i++) {
        if (sLife[i] > 0) {
          sLife[i] -= dt;
          sVel[i * 3 + 1] -= 9.5 * dt;
          sPos[i * 3] += sVel[i * 3] * dt;
          sPos[i * 3 + 1] += sVel[i * 3 + 1] * dt;
          sPos[i * 3 + 2] += sVel[i * 3 + 2] * dt;
          if (sLife[i] <= 0) sPos[i * 3 + 1] = -999;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, cam);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame((ts) => {
      lastTS = ts;
      tick(ts);
    });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      cards.forEach((c) => {
        c.normalTex.dispose();
        c.hotTex.dispose();
        c.faceNormalMat.dispose();
        c.faceHotMat.dispose();
      });
      cardGeo.dispose();
      sideMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="hunt-lab" className="bg-[#181818] py-16 md:py-24">
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="max-w-[680px]">
          <span className="caption-3 inline-flex items-center gap-2 rounded-full border border-[#272727] bg-[#000000] px-3 py-1 text-[#D91F27]">
            <Crosshair size={14} weight="bold" aria-hidden="true" />
            Live 3D lab
          </span>
          <h2 className="heading-2 mt-4 text-[#FFFFFF]">
            Hunt, shatter, and rebuild cleanly
          </h2>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            The bio mask locks on, shifts armor finishes automatically, and
            fires the plasma caster to shatter legacy boilerplate before
            rebuilding each module.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#272727] bg-[#000000] p-4">
          <div
            ref={canvasHostRef}
            aria-label="3D Predator Bio Mask and Plasma Caster targeting PREDDDEV modules"
            className="aspect-[16/9] md:aspect-[1200/500] w-full overflow-hidden rounded-lg border border-[#272727] bg-[#000000]"
          />
        </div>
      </div>
    </section>
  );
}
