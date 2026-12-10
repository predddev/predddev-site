"use client";

import { useEffect, useRef, useState } from "react";
import { Crosshair, Pause, Play } from "@phosphor-icons/react";
import { prefersReducedMotion, useScrollReveal } from "@/lib/gsap";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}
function easeOut3(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
function easeInOut3(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface Shard {
  ox: number;
  oy: number;
  x: number;
  y: number;
  snapX: number;
  snapY: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  snapRot: number;
  rotV: number;
  alpha: number;
  color: string;
}

interface CardData {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  code: string;
  shards: Shard[];
}

function rrect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPredator(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  t: number,
  charge: number,
  firing: boolean
): [number, number] {
  const breathe = Math.sin(t * 0.55) * 2.5;
  ctx.save();
  ctx.translate(cx, cy + breathe);

  const bone = "#ceb898";
  const boneDim = "rgba(206,184,152,0.28)";
  const boneFaint = "rgba(206,184,152,0.11)";
  const dark = "#000000";

  const DREADS = [
    { sx: -78, sy: -157, ex: -158, ey: 112, mx: -162, my: -18 },
    { sx: -58, sy: -169, ex: -124, ey: 142, mx: -132, my: -4 },
    { sx: -35, sy: -175, ex: -84, ey: 158, mx: -98, my: 12 },
    { sx: -12, sy: -178, ex: -40, ey: 165, mx: -58, my: 16 },
    { sx: 12, sy: -178, ex: 40, ey: 168, mx: 58, my: 16 },
    { sx: 35, sy: -175, ex: 84, ey: 160, mx: 98, my: 12 },
    { sx: 58, sy: -169, ex: 124, ey: 144, mx: 132, my: -4 },
    { sx: 78, sy: -157, ex: 158, ey: 115, mx: 162, my: -18 },
  ];

  DREADS.forEach((d, i) => {
    const sway = Math.sin(t * 0.33 + i * 0.88) * 10;
    ctx.beginPath();
    ctx.moveTo(d.sx, d.sy);
    ctx.quadraticCurveTo(d.mx + sway * 0.6, d.my, d.ex + sway, d.ey);
    ctx.strokeStyle = boneDim;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.stroke();
    for (let s = 0.22; s < 0.88; s += 0.28) {
      const bx = lerp(
        lerp(d.sx, d.mx + sway * 0.6, s),
        lerp(d.mx + sway * 0.6, d.ex + sway, s),
        s
      );
      const by = lerp(lerp(d.sy, d.my, s), lerp(d.my, d.ey, s), s);
      ctx.beginPath();
      ctx.arc(bx, by, 4, 0, Math.PI * 2);
      ctx.fillStyle = boneFaint;
      ctx.fill();
    }
  });

  ctx.beginPath();
  ctx.ellipse(0, -82, 91, 97, 0, 0, Math.PI * 2);
  ctx.fillStyle = dark;
  ctx.fill();
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  for (let i = 0; i < 5; i++) {
    const ry = -165 + i * 22;
    const relY = ry + 82;
    const hw = 91 * Math.sqrt(Math.max(0, 1 - (relY * relY) / (97 * 97)));
    if (hw < 16) continue;
    ctx.beginPath();
    ctx.moveTo(-hw + 9, ry);
    ctx.lineTo(hw - 9, ry);
    ctx.strokeStyle = boneDim;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(-90, -120);
  ctx.quadraticCurveTo(0, -137, 90, -120);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-14, -120);
  ctx.lineTo(0, -112);
  ctx.lineTo(14, -120);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2;
  ctx.stroke();

  const eyePulse = 28 + Math.sin(t * 2.2) * 6;
  [-52, 52].forEach((ex) => {
    const g = ctx.createRadialGradient(ex, -110, 0, ex, -110, eyePulse);
    g.addColorStop(0, "rgba(255,45,45,0.78)");
    g.addColorStop(0.5, "rgba(255,20,20,0.2)");
    g.addColorStop(1, "rgba(255,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(ex - 44, -152, 88, 84);
  });

  ctx.beginPath();
  ctx.moveTo(-91, -101);
  ctx.lineTo(-52, -129);
  ctx.lineTo(-16, -101);
  ctx.closePath();
  ctx.fillStyle = "#ff3030";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,130,130,0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(91, -101);
  ctx.lineTo(52, -129);
  ctx.lineTo(16, -101);
  ctx.closePath();
  ctx.fillStyle = "#ff3030";
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#1a0000";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-53, -104);
  ctx.lineTo(-53, -124);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(53, -104);
  ctx.lineTo(53, -124);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-91, -116);
  ctx.lineTo(-95, -53);
  ctx.lineTo(-63, -19);
  ctx.lineTo(-17, -13);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-91, -83);
  ctx.lineTo(-71, -71);
  ctx.strokeStyle = boneDim;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(91, -116);
  ctx.lineTo(95, -53);
  ctx.lineTo(63, -19);
  ctx.lineTo(17, -13);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(91, -83);
  ctx.lineTo(71, -71);
  ctx.strokeStyle = boneDim;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-17, -13);
  ctx.lineTo(-11, -59);
  ctx.lineTo(0, -69);
  ctx.lineTo(11, -59);
  ctx.lineTo(17, -13);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2;
  ctx.stroke();

  const MANDS = [
    { sx: -61, sy: -16, cpx: -106, cpy: 16, ex: -134, ey: 60 },
    { sx: -43, sy: -9, cpx: -78, cpy: 30, ex: -98, ey: 83 },
    { sx: 43, sy: -9, cpx: 78, cpy: 30, ex: 98, ey: 83 },
    { sx: 61, sy: -16, cpx: 106, cpy: 16, ex: 134, ey: 60 },
  ];
  ctx.strokeStyle = bone;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  MANDS.forEach((m) => {
    ctx.beginPath();
    ctx.moveTo(m.sx, m.sy);
    ctx.quadraticCurveTo(m.cpx, m.cpy, m.ex, m.ey);
    ctx.stroke();
    const ang = Math.atan2(m.ey - m.cpy, m.ex - m.cpx);
    ctx.beginPath();
    ctx.ellipse(m.ex, m.ey, 5, 8.5, ang, 0, Math.PI * 2);
    ctx.fillStyle = bone;
    ctx.fill();
  });

  for (let s = 0; s < 7; s++) {
    const ny = 56 + s * 18;
    const nw = 47 - s * 2;
    ctx.beginPath();
    ctx.moveTo(-nw, ny);
    ctx.lineTo(nw, ny);
    ctx.strokeStyle = s === 0 ? bone : boneDim;
    ctx.lineWidth = s === 0 ? 2.5 : 1.5;
    ctx.stroke();
    if (s < 6) {
      ctx.beginPath();
      ctx.moveTo(-nw, ny);
      ctx.lineTo(-nw + 2, ny + 18);
      ctx.moveTo(nw, ny);
      ctx.lineTo(nw - 2, ny + 18);
      ctx.strokeStyle = boneDim;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  ctx.beginPath();
  ctx.moveTo(-44, 168);
  ctx.lineTo(-90, 150);
  ctx.lineTo(-112, 176);
  ctx.lineTo(-92, 202);
  ctx.lineTo(-44, 192);
  ctx.closePath();
  ctx.fillStyle = dark;
  ctx.fill();
  ctx.strokeStyle = bone;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(44, 168);
  ctx.lineTo(90, 150);
  ctx.lineTo(112, 176);
  ctx.lineTo(92, 202);
  ctx.lineTo(44, 192);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(90, 150);
  ctx.bezierCurveTo(142, 112, 164, 52, 148, 6);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.stroke();

  for (let r = 0.22; r < 0.85; r += 0.32) {
    const ax = lerp(lerp(90, 142, r), lerp(164, 148, r), r);
    const ay = lerp(lerp(150, 112, r), lerp(52, 6, r), r);
    ctx.beginPath();
    ctx.arc(ax, ay, 6.5, 0, Math.PI * 2);
    ctx.strokeStyle = bone;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ax, ay, 3, 0, Math.PI * 2);
    ctx.fillStyle = dark;
    ctx.fill();
  }

  const BS = { x: 152, y: 5 };
  const BE = { x: 280, y: 1 };

  ctx.beginPath();
  ctx.moveTo(BS.x, BS.y);
  ctx.lineTo(BE.x, BE.y);
  ctx.strokeStyle = bone;
  ctx.lineWidth = 12;
  ctx.lineCap = "butt";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(BS.x, BS.y - 4);
  ctx.lineTo(BE.x, BE.y - 4);
  ctx.strokeStyle = "rgba(255,255,255,0.17)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(BS.x, BS.y + 5);
  ctx.lineTo(BE.x, BE.y + 5);
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  for (let r = 0; r < 7; r++) {
    const rt = 0.08 + r * 0.13;
    const rx = lerp(BS.x, BE.x, rt);
    const ry = lerp(BS.y, BE.y, rt);
    ctx.beginPath();
    ctx.arc(rx, ry, 8, 0, Math.PI * 2);
    ctx.strokeStyle = bone;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, ry, 4, 0, Math.PI * 2);
    ctx.fillStyle = dark;
    ctx.fill();
  }

  const tipLX = BE.x + 16;
  const tipLY = BE.y;

  if (charge > 0.04) {
    const gs = 16 + charge * 48;
    const grd = ctx.createRadialGradient(tipLX, tipLY, 0, tipLX, tipLY, gs);
    grd.addColorStop(0, `rgba(80,255,100,${charge})`);
    grd.addColorStop(0.4, `rgba(40,200,60,${charge * 0.42})`);
    grd.addColorStop(1, "rgba(0,180,40,0)");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(tipLX, tipLY, gs, 0, Math.PI * 2);
    ctx.fill();

    const pulse = 14 + Math.sin(t * 11) * 8 * charge;
    ctx.beginPath();
    ctx.arc(tipLX, tipLY, pulse, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(160,255,160,${charge * 0.85})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(tipLX, tipLY, 7 + charge * 6, 0, Math.PI * 2);
  ctx.fillStyle = firing
    ? "rgba(255,255,140,1)"
    : charge > 0.1
      ? `rgba(80,255,100,${0.4 + charge * 0.6})`
      : "#1e1e1e";
  ctx.fill();

  ctx.restore();
  return [cx + tipLX, cy + breathe + tipLY];
}

function drawLaser(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  progress: number
) {
  const tx = lerp(sx, ex, progress);
  const ty = lerp(sy, ey, progress);

  const layers: [string, number][] = [
    ["rgba(15,200,35,0.12)", 36],
    ["rgba(45,230,65,0.30)", 18],
    ["rgba(120,255,120,0.62)", 7],
    ["rgba(210,255,200,0.90)", 2.5],
    ["rgba(255,255,255,0.82)", 1],
  ];
  layers.forEach(([c, w]) => {
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    ctx.stroke();
  });

  if (progress > 0.86) {
    const f = (progress - 0.86) / 0.14;
    const br = 18 + f * 65;
    const grd = ctx.createRadialGradient(tx, ty, 0, tx, ty, br);
    grd.addColorStop(0, `rgba(255,255,200,${f * 0.95})`);
    grd.addColorStop(0.22, `rgba(100,255,100,${f * 0.6})`);
    grd.addColorStop(1, "rgba(30,200,40,0)");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(tx, ty, br, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  card: CardData,
  flash: number,
  selected: boolean
) {
  const { x, y, w, h } = card;
  ctx.shadowColor =
    flash > 0.05
      ? `rgba(80,255,100,${flash * 0.55})`
      : selected
        ? "rgba(217,31,39,0.35)"
        : "rgba(0,0,0,0)";
  ctx.shadowBlur = flash > 0.05 ? 28 : selected ? 18 : 0;
  rrect(ctx, x, y, w, h, 10);
  ctx.fillStyle = "#181818";
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle =
    flash > 0.05
      ? `rgba(100,255,120,${flash})`
      : selected
        ? "#D91F27"
        : "#272727";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "600 14px Geist, sans-serif";
  ctx.fillText(card.title, x + 14, y + 28);

  ctx.fillStyle = "rgba(163,163,163,0.4)";
  ctx.fillRect(x + 14, y + 42, w * 0.68, 5);
  ctx.fillRect(x + 14, y + 54, w * 0.5, 5);
  ctx.fillRect(x + 14, y + 66, w * 0.58, 5);

  rrect(ctx, x + 14, y + 82, w - 28, 28, 6);
  ctx.fillStyle = "#000000";
  ctx.fill();
  ctx.strokeStyle = "#272727";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.font = "500 11px 'Geist Mono', monospace";
  ctx.fillStyle = "#F03039";
  ctx.fillText(card.code, x + 22, y + 100);
}

function makeShards(card: CardData): Shard[] {
  const shards: Shard[] = [];
  const cols = 5;
  const rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sw = (card.w / cols) * (0.65 + Math.random() * 0.7);
      const sh = (card.h / rows) * (0.65 + Math.random() * 0.7);
      const ox = (c / cols) * card.w + sw / 2;
      const oy = (r / rows) * card.h + sh / 2;
      const g = 55 + Math.floor(Math.random() * 85);
      const colors = [
        `rgba(${g},${g - 4},${g + 4},0.9)`,
        "rgba(217,31,39,0.78)",
        `rgba(${g + 42},${g + 40},${g + 44},0.88)`,
        "#181818",
      ];
      const spd = 9 + Math.random() * 15;
      const ang = Math.random() * Math.PI * 2;
      shards.push({
        ox,
        oy,
        x: card.x + ox,
        y: card.y + oy,
        snapX: 0,
        snapY: 0,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 5,
        w: sw,
        h: sh,
        rot: 0,
        snapRot: 0,
        rotV: (Math.random() - 0.5) * 0.3,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }
  return shards;
}

function drawShards(ctx: CanvasRenderingContext2D, shards: Shard[]) {
  shards.forEach((s) => {
    if (s.alpha < 0.02) return;
    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.fillStyle = s.color;
    ctx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
    ctx.strokeStyle = "rgba(120,255,120,0.22)";
    ctx.lineWidth = 0.5;
    ctx.strokeRect(-s.w / 2, -s.h / 2, s.w, s.h);
    ctx.restore();
  });
}

const TARGET_LABELS = ["predd3d", "Scrapers", "Downloaders"] as const;

export default function PredatorSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.12);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTarget, setActiveTarget] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const requestedTargetRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const IW = 1200;
    const IH = 500;
    canvas.width = IW;
    canvas.height = IH;

    const PCX = 228;
    const PCY = 282;

    const CARDS: CardData[] = [
      {
        x: 578,
        y: 148,
        w: 188,
        h: 130,
        title: "predd3d",
        code: "flutter pub add",
        shards: [],
      },
      {
        x: 804,
        y: 218,
        w: 188,
        h: 130,
        title: "Scrapers",
        code: "predd scrape url",
        shards: [],
      },
      {
        x: 1002,
        y: 148,
        w: 188,
        h: 130,
        title: "Downloaders",
        code: "predd get url",
        shards: [],
      },
    ];

    const reduced = prefersReducedMotion();
    if (reduced) {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, IW, IH);
      CARDS.forEach((c, i) => drawCard(ctx, c, 0, i === 0));
      drawPredator(ctx, PCX, PCY, 0, 0.3, false);
      return;
    }

    type Phase = "idle" | "charge" | "fire" | "explode" | "rebuild" | "pause";
    const DUR: Record<Phase, number> = {
      idle: 1.5,
      charge: 1.5,
      fire: 0.3,
      explode: 0.85,
      rebuild: 1.4,
      pause: 0.8,
    };

    let phase: Phase = "idle";
    let phaseT = 0;
    let cardIdx = 0;
    let chargeLevel = 0;
    let laserProg = 0;
    let hitFlash = 0;
    let explProg = 0;
    let rebProg = 0;
    let lastTS = 0;
    let animId = 0;

    function tick(ts: number) {
      const dt = pausedRef.current ? 0 : clamp((ts - lastTS) / 1000, 0, 0.05);
      lastTS = ts;
      const time = ts / 1000;

      if (requestedTargetRef.current !== null) {
        CARDS.forEach((c) => {
          c.shards = [];
        });
        cardIdx = requestedTargetRef.current;
        requestedTargetRef.current = null;
        phase = "charge";
        phaseT = 0;
        chargeLevel = 0.25;
        laserProg = 0;
        hitFlash = 0;
      } else {
        phaseT += dt;
      }

      const card = CARDS[cardIdx];

      if (phase === "idle") {
        chargeLevel = 0;
        laserProg = 0;
        hitFlash = 0;
        if (phaseT >= DUR.idle) {
          phase = "charge";
          phaseT = 0;
        }
      } else if (phase === "charge") {
        chargeLevel = clamp(easeInOut3(phaseT / DUR.charge), 0, 1);
        if (phaseT >= DUR.charge) {
          phase = "fire";
          phaseT = 0;
          laserProg = 0;
        }
      } else if (phase === "fire") {
        chargeLevel = 1;
        laserProg = clamp(phaseT / DUR.fire, 0, 1);
        if (laserProg >= 1) {
          card.shards = makeShards(card);
          hitFlash = 1;
          explProg = 0;
          phase = "explode";
          phaseT = 0;
        }
      } else if (phase === "explode") {
        explProg = clamp(phaseT / DUR.explode, 0, 1);
        hitFlash = Math.max(0, 1 - phaseT * 3.8);
        chargeLevel = Math.max(0, 1 - phaseT * 2.8);
        card.shards.forEach((s) => {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += 190 * dt;
          s.rot += s.rotV;
          s.alpha = clamp(1 - explProg * 0.65, 0, 1);
        });
        if (phaseT >= DUR.explode) {
          card.shards.forEach((s) => {
            s.snapX = s.x;
            s.snapY = s.y;
            s.snapRot = s.rot;
          });
          rebProg = 0;
          phase = "rebuild";
          phaseT = 0;
        }
      } else if (phase === "rebuild") {
        rebProg = clamp(phaseT / DUR.rebuild, 0, 1);
        const tp = easeOut3(rebProg);
        card.shards.forEach((s) => {
          s.x = lerp(s.snapX, card.x + s.ox, tp);
          s.y = lerp(s.snapY, card.y + s.oy, tp);
          s.rot = lerp(s.snapRot, 0, tp);
          s.alpha = clamp(0.15 + tp * 0.85, 0, 1);
        });
        if (phaseT >= DUR.rebuild) {
          card.shards = [];
          phase = "pause";
          phaseT = 0;
        }
      } else if (phase === "pause") {
        chargeLevel = 0;
        laserProg = 0;
        hitFlash = 0;
        if (phaseT >= DUR.pause) {
          cardIdx = (cardIdx + 1) % CARDS.length;
          setActiveTarget(cardIdx);
          phase = "idle";
          phaseT = 0;
        }
      }

      if (!ctx) return;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, IW, IH);

      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= IW; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, IH);
        ctx.stroke();
      }
      for (let y = 0; y <= IH; y += 56) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(IW, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(217,31,39,0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 10]);
      ctx.beginPath();
      ctx.moveTo(520, 32);
      ctx.lineTo(520, IH - 32);
      ctx.stroke();
      ctx.setLineDash([]);

      CARDS.forEach((c, i) => {
        if (i !== cardIdx) drawCard(ctx, c, 0, false);
      });

      if (
        phase === "idle" ||
        phase === "charge" ||
        phase === "fire" ||
        phase === "pause"
      ) {
        drawCard(ctx, card, hitFlash, true);
      } else if (phase === "rebuild" && rebProg > 0.38) {
        ctx.globalAlpha = clamp((rebProg - 0.38) / 0.62, 0, 1);
        drawCard(ctx, card, 0, true);
        ctx.globalAlpha = 1;
      }

      if (card.shards.length > 0) drawShards(ctx, card.shards);

      const [tipX, tipY] = drawPredator(
        ctx,
        PCX,
        PCY,
        time,
        chargeLevel,
        phase === "fire"
      );

      if (phase === "fire" || (phase === "explode" && explProg < 0.35)) {
        const tcx = card.x + card.w / 2;
        const tcy = card.y + card.h / 2;
        const la = phase === "explode" ? 1 - explProg / 0.35 : 1;
        ctx.globalAlpha = la;
        drawLaser(ctx, tipX, tipY, tcx, tcy, phase === "fire" ? laserProg : 1);
        ctx.globalAlpha = 1;
      }

      if ((phase === "idle" || phase === "charge") && chargeLevel > 0.01) {
        const tcx = card.x + card.w / 2;
        const tcy = card.y + card.h / 2;
        ctx.strokeStyle = `rgba(80,255,100,${chargeLevel * 0.25})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 14]);
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tcx, tcy);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animId = requestAnimationFrame(tick);
    }

    animId = requestAnimationFrame((ts) => {
      lastTS = ts;
      tick(ts);
    });

    return () => cancelAnimationFrame(animId);
  }, []);

  function selectTarget(index: number) {
    setActiveTarget(index);
    setIsPaused(false);
    requestedTargetRef.current = index;
  }

  return (
    <section
      id="hunt-lab"
      className="bg-[#181818] py-16 md:py-24"
    >
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <span className="caption-3 inline-flex items-center gap-2 rounded-full border border-[#272727] bg-[#000000] px-3 py-1 text-[#4CFF80]">
              <Crosshair size={14} weight="bold" aria-hidden="true" />
              Interactive lab
            </span>
            <h2 className="heading-2 mt-4 text-[#FFFFFF]">
              Hunt, shatter, and rebuild cleanly
            </h2>
            <p className="body-3 mt-4 text-[#A3A3A3]">
              Pick any target module below to lock the beam and watch legacy
              boilerplate break down into clean building blocks.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {TARGET_LABELS.map((label, idx) => {
              const selected = activeTarget === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => selectTarget(idx)}
                  className={`rounded-lg border px-3 py-2 button-sm predd-transition-color active:scale-[0.98] ${
                    selected
                      ? "border-[#D91F27] bg-[#272727] text-[#FFFFFF]"
                      : "border-[#272727] bg-[#000000] text-[#9B9B9B] hover:bg-[#1F1F1F] hover:text-[#FFFFFF]"
                  }`}
                >
                  {label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume animation" : "Pause animation"}
              className="inline-flex items-center gap-1 rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
            >
              {isPaused ? (
                <>
                  <Play size={14} weight="bold" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause size={14} weight="bold" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-[#272727] bg-[#000000] p-4">
          <div className="overflow-hidden rounded-lg border border-[#272727] bg-[#000000]">
            <canvas
              ref={canvasRef}
              className="block aspect-[1200/500] w-full"
              aria-label="Interactive Predator animation targeting PREDDDEV modules"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
