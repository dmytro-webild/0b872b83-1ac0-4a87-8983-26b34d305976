"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon, { type IconName } from "@/components/kit/Icon";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { BEAD_FRAGMENT, BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ParticleShape =
  | "compass"
  | "layers"
  | "users"
  | "graduation-cap"
  | "briefcase"
  | "shield-check"
  | "award"
  | "chart"
  | "globe";

type Tool = { name: string; logoSrc?: string; icon?: IconName };
type Service = {
  title: string;
  description?: string;
  icon?: IconName;
  shape?: ParticleShape;
  href?: string;
};

type FeaturesParticleBentoProps = {
  titleQuiet?: string;
  title: string;
  toolsLabel?: string;
  tools?: Tool[];
  items: Service[];
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const EASE = [0.4, 0, 0.2, 1] as const;
const TINTED_FRAGMENT = `uniform vec3 uTint;
${BEAD_FRAGMENT.replace("vec3(0.88, 0.885, 0.89)", "uTint")}`;

const ICON_TO_SHAPE: Partial<Record<IconName, ParticleShape>> = {
  compass: "compass",
  layers: "layers",
  users: "users",
  "graduation-cap": "graduation-cap",
  briefcase: "briefcase",
  "shield-check": "shield-check",
  award: "award",
  "trending-up": "chart",
  target: "compass",
  globe: "globe",
};

const FALLBACK_SHAPES: ParticleShape[] = [
  "compass",
  "layers",
  "users",
  "graduation-cap",
  "briefcase",
  "shield-check",
  "award",
];

function resolveShape(item: Service, index: number): ParticleShape {
  if (item.shape) return item.shape;
  if (item.icon && ICON_TO_SHAPE[item.icon]) return ICON_TO_SHAPE[item.icon]!;
  return FALLBACK_SHAPES[index % FALLBACK_SHAPES.length];
}

function getCardSpan(count: number, index: number): string {
  if (count === 7) {
    if (index === 0) return "md:col-span-4";
    if (index >= 5) return "md:col-span-3";
    return "md:col-span-2";
  }
  if (count === 5) {
    return index === 0 ? "md:col-span-4" : "md:col-span-2";
  }
  if (count === 4) {
    return "md:col-span-3";
  }
  if (count % 3 === 0) {
    return "md:col-span-2";
  }
  const rem = count % 3;
  if (rem === 2 && index >= count - 2) return "md:col-span-3";
  return index === 0 ? "md:col-span-4" : "md:col-span-2";
}

function getSlotHeight(count: number, index: number): string {
  if (count === 7) {
    if (index <= 1) return "h-[13.5rem] md:h-[15.5rem]";
    if (index <= 4) return "h-[12.5rem] md:h-[13rem]";
    return "h-[13rem] md:h-[14rem]";
  }
  if (count === 5) {
    return index <= 1 ? "h-[13.5rem] md:h-[15.5rem]" : "h-[12.5rem] md:h-[13rem]";
  }
  return "h-[12.5rem] md:h-[14rem]";
}

const DRAW: Record<ParticleShape, (ctx: CanvasRenderingContext2D) => void> = {
  compass: (ctx) => {
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.arc(256, 256, 170, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 18;
    [
      [256, 86, 256, 126],
      [256, 386, 256, 426],
      [86, 256, 126, 256],
      [386, 256, 426, 256],
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.moveTo(352, 160);
    ctx.lineTo(292, 292);
    ctx.lineTo(160, 352);
    ctx.lineTo(220, 220);
    ctx.closePath();
    ctx.fill();

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 256, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  },

  layers: (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 80);
    ctx.lineTo(426, 152);
    ctx.lineTo(256, 224);
    ctx.lineTo(86, 152);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(92, 252);
    ctx.lineTo(256, 322);
    ctx.lineTo(420, 252);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(92, 348);
    ctx.lineTo(256, 418);
    ctx.lineTo(420, 348);
    ctx.stroke();
  },

  users: (ctx) => {
    // Side figures behind
    [118, 394].forEach((cx) => {
      ctx.beginPath();
      ctx.arc(cx, 198, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, 354, 72, Math.PI, 0, false);
      ctx.lineTo(cx + 72, 382);
      ctx.quadraticCurveTo(cx + 72, 396, cx + 56, 396);
      ctx.lineTo(cx - 56, 396);
      ctx.quadraticCurveTo(cx - 72, 396, cx - 72, 382);
      ctx.closePath();
      ctx.fill();
    });

    // Cut clean depth halo around center figure
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 162, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(256, 368, 126, Math.PI, 0, false);
    ctx.lineTo(382, 414);
    ctx.lineTo(130, 414);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    // Center foreground figure
    ctx.beginPath();
    ctx.arc(256, 162, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(256, 368, 108, Math.PI, 0, false);
    ctx.lineTo(364, 404);
    ctx.quadraticCurveTo(364, 420, 344, 420);
    ctx.lineTo(168, 420);
    ctx.quadraticCurveTo(148, 420, 148, 404);
    ctx.closePath();
    ctx.fill();
  },

  "graduation-cap": (ctx) => {
    // Skullcap base
    ctx.beginPath();
    ctx.moveTo(144, 246);
    ctx.lineTo(368, 246);
    ctx.lineTo(368, 346);
    ctx.quadraticCurveTo(256, 412, 144, 346);
    ctx.closePath();
    ctx.fill();

    // Seam behind mortarboard
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(256, 326);
    ctx.lineTo(44, 224);
    ctx.lineTo(256, 122);
    ctx.lineTo(468, 224);
    ctx.closePath();
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";

    // Mortarboard diamond
    ctx.beginPath();
    ctx.moveTo(256, 114);
    ctx.lineTo(462, 214);
    ctx.lineTo(256, 314);
    ctx.lineTo(50, 214);
    ctx.closePath();
    ctx.fill();

    // Tassel
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(426, 236);
    ctx.lineTo(426, 356);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(426, 376, 20, 0, Math.PI * 2);
    ctx.fill();
  },

  briefcase: (ctx) => {
    // Handle
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(184, 92, 144, 84, 28);
    ctx.stroke();

    // Body
    ctx.beginPath();
    ctx.roundRect(68, 162, 376, 258, 42);
    ctx.fill();

    // Lid seam and clasp cutout
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(68, 272);
    ctx.lineTo(444, 272);
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(212, 238, 88, 68, 16);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    // Inner buckle
    ctx.beginPath();
    ctx.roundRect(230, 256, 52, 32, 8);
    ctx.fill();
  },

  "shield-check": (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 62);
    ctx.lineTo(418, 120);
    ctx.lineTo(418, 240);
    ctx.bezierCurveTo(418, 344, 348, 412, 256, 454);
    ctx.bezierCurveTo(164, 412, 94, 344, 94, 240);
    ctx.lineTo(94, 120);
    ctx.closePath();
    ctx.fill();

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(182, 252);
    ctx.lineTo(234, 306);
    ctx.lineTo(342, 198);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },

  award: (ctx) => {
    // Ribbon tails
    ctx.beginPath();
    ctx.moveTo(188, 286);
    ctx.lineTo(132, 454);
    ctx.lineTo(208, 424);
    ctx.lineTo(246, 456);
    ctx.lineTo(256, 316);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(324, 286);
    ctx.lineTo(380, 454);
    ctx.lineTo(304, 424);
    ctx.lineTo(266, 456);
    ctx.lineTo(256, 316);
    ctx.closePath();
    ctx.fill();

    // Depth cutout under rosette
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 196, 152, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    // Rosette outer scalloped ring
    ctx.beginPath();
    const lobes = 12;
    for (let i = 0; i < lobes * 2; i++) {
      const angle = (i * Math.PI) / lobes;
      const r = i % 2 === 0 ? 136 : 118;
      const x = 256 + Math.cos(angle) * r;
      const y = 196 + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Carved inner ring
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(256, 196, 76, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },

  chart: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(84, 334, 76, 112, 12);
    ctx.roundRect(190, 276, 76, 170, 12);
    ctx.roundRect(296, 206, 76, 240, 12);
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(84, 250);
    ctx.lineTo(210, 160);
    ctx.lineTo(290, 206);
    ctx.lineTo(414, 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(448, 62);
    ctx.lineTo(446, 152);
    ctx.lineTo(360, 66);
    ctx.closePath();
    ctx.fill();
  },

  globe: (ctx) => {
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(256, 256, 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(256, 256, 78, 180, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(76, 256);
    ctx.lineTo(436, 256);
    ctx.moveTo(110, 166);
    ctx.lineTo(402, 166);
    ctx.moveTo(110, 346);
    ctx.lineTo(402, 346);
    ctx.stroke();
  },
};

function makeShapeGeometry(shape: ParticleShape, count: number, width: number) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return new THREE.BufferGeometry();
  }
  const paint = () => {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW[shape](ctx);
  };
  paint();
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(14px)";
  paint();
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  for (let i = 0; i < size * size; i++) {
    if (mask[i * 4] > 128 && mask[i * 4 + 3] > 128) filled.push(i);
  }

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;
  const maxFilled = Math.max(1, filled.length);

  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * maxFilled)] ?? 0;
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = (height[px * 4] / 255) * (height[px * 4 + 3] / 255);
    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(h) * width * 0.08;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * width * 0.9;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.7;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * width;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

const FeaturesParticleBento = ({
  titleQuiet,
  title,
  toolsLabel,
  tools = [],
  items,
  ariaLabel,
  className,
  still = false,
}: FeaturesParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    const renderer = createRenderer({ antialias: true, alpha: true });
    if (!renderer) {
      setWebglReady(false);
      return;
    }
    setWebglReady(true);

    const budget = frameBudget();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const styles = getComputedStyle(host);
    const fgRaw = styles.getPropertyValue("--foreground").trim();
    const accentRaw = styles.getPropertyValue("--accent").trim();
    const tint = new THREE.Color(0.88, 0.885, 0.89);
    if (fgRaw) tint.setStyle(fgRaw, THREE.LinearSRGBColorSpace);
    if (accentRaw) {
      const accentColor = new THREE.Color();
      accentColor.setStyle(accentRaw, THREE.LinearSRGBColorSpace);
      tint.lerp(accentColor, 0.65);
    }

    const isMobile = window.innerWidth < 768;
    const SHAPE_W = 3.15;
    const particleCount = isMobile ? 2200 : items.length > 5 ? 3400 : 4200;

    const makeShape = (item: Service, index: number) => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.5;
      const geometry = makeShapeGeometry(resolveShape(item, index), particleCount, SHAPE_W);
      const posAttr = geometry.attributes.position;
      const scatterAttr = geometry.attributes.aScatter;
      const randAttr = geometry.attributes.aRandom;
      const home = (posAttr.array as Float32Array).slice();
      const cloud = new BeadCloud(
        home,
        scatterAttr.array as Float32Array,
        randAttr.array as Float32Array,
        3,
      );
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: TINTED_FRAGMENT,
        uniforms: {
          uSize: { value: items.length > 5 ? 0.04 : 0.038 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 1.2 },
          uTime: { value: 0 },
          uDrift: { value: reduceMotion ? 0 : 0.01 },
          uAlpha: { value: 1 },
          uTint: { value: tint },
        },
        transparent: true,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);
      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        seenAt: -1,
      };
    };

    const shapes: ReturnType<typeof makeShape>[] = [];
    let buildTimer = 0;
    const build = (i: number) => {
      shapes[i] = makeShape(items[i], i);
      if (i + 1 < items.length) buildTimer = window.setTimeout(() => build(i + 1), 0);
    };
    if (items.length) buildTimer = window.setTimeout(() => build(0), 0);

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);
    document.fonts?.ready.then(resize);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          -((e.clientY - r.top) / r.height) * 2 + 1,
        );
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      rootMargin: "0px 0px 60% 0px",
    });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => (near[slotRefs.current.indexOf(e.target as HTMLDivElement)] = e.isIntersecting),
        ),
      { rootMargin: "0px 0px 60% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        const r = rects[i];
        if (!r || !near[i] || r.w === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduceMotion ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        shape.camera.aspect = r.w / r.h;
        shape.camera.position.z = Math.max(6.5, 6.5 / Math.min(1, shape.camera.aspect * 1.1));
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();
        u.uScale.value =
          (r.h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2)));

        if (!reduceMotion && !still) {
          shape.group.rotation.set(
            Math.sin(now / 2300 + i) * 0.08,
            Math.sin(now / 2900 + i * 1.7) * 0.22,
            0,
          );
        }
        shape.group.updateMatrixWorld(true);

        shape.field.update(
          dt,
          shape.inside && form > 0.6 ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 } : null,
          shape.camera.aspect,
        );
        const viewH =
          2 * shape.camera.position.z * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2));
        u.uTime.value = still ? 0 : now / 1000;
        if (
          shape.cloud.step(
            dt,
            now,
            shape.field,
            shape.points,
            shape.camera,
            { x: viewH * shape.camera.aspect, y: viewH },
            form,
          )
        ) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [items, still]);

  return (
    <section
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn(
        "relative border-b border-border py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,3.5rem)]">
        <div className="flex flex-col gap-[clamp(1.75rem,3.5vw,2.5rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <LaunchfolioTwoTone
            quiet={titleQuiet}
            strong={title}
            className="max-w-[14em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [overflow-wrap:break-word]"
          />

          {tools.length > 0 && (
            <div className="flex min-w-0 flex-col gap-3 lg:max-w-[28rem] lg:items-end">
              {toolsLabel && (
                <p className="text-[length:var(--text-label)] font-semibold leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">
                  {toolsLabel}
                </p>
              )}
              <ul className="flex flex-wrap gap-2 lg:justify-end">
                {tools.map((tool, i) => (
                  <motion.li key={`${i}-${tool.name}`} {...lfSlide(i, reduce)}>
                    <div className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--foreground)_12%,var(--background))] bg-[color-mix(in_srgb,var(--foreground)_3%,var(--background))] px-3 py-1.5 text-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--background))]">
                      {tool.logoSrc ? (
                        <Media
                          src={tool.logoSrc}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="size-3.5 shrink-0 object-contain"
                        />
                      ) : tool.icon ? (
                        <Icon
                          name={tool.icon}
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-accent"
                          strokeWidth={1.85}
                        />
                      ) : null}
                      <p className="whitespace-nowrap text-[length:var(--text-label)] font-semibold leading-[1.12] tracking-[-0.02em]">
                        {tool.name}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div ref={gridRef} className="relative">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-6">
            {items.map((item, i) => {
              const span = getCardSpan(items.length, i);
              const slotHeight = getSlotHeight(items.length, i);
              const featured = items.length === 7 ? i === 0 : items.length === 5 && i === 0;

              const inner = (
                <>
                  <div
                    ref={(el) => {
                      slotRefs.current[i] = el;
                    }}
                    className={cn("relative w-full shrink-0", slotHeight)}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--accent)_11%,transparent)_0%,transparent_64%)] opacity-80 transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_76%)]"
                    />
                    {!webglReady && item.icon && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center text-accent"
                      >
                        <Icon name={item.icon} className="size-16 opacity-80" strokeWidth={1.25} />
                      </div>
                    )}
                  </div>

                  <div
                    className={cn(
                      "flex flex-1 flex-col gap-1.5 px-[clamp(1.25rem,2vw,1.75rem)] pb-[clamp(1.25rem,2vw,1.75rem)] pt-1",
                      featured && "md:max-w-[34rem]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-pretty text-[length:calc(var(--text-body-lg)*1.22)] leading-[1.3] tracking-[-0.03em] text-foreground [overflow-wrap:break-word]">
                        {item.title}
                      </h3>
                      {item.href && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors duration-[var(--dur-fast)] group-hover:text-foreground"
                          strokeWidth={1.75}
                        />
                      )}
                    </div>
                    {item.description && (
                      <p className="text-pretty text-[length:var(--text-small)] leading-[1.6] tracking-[-0.01em] text-muted-foreground [overflow-wrap:break-word]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </>
              );

              return (
                <motion.li
                  key={`${i}-${item.title}`}
                  initial={reduce ? false : { opacity: 0.001 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
                  className={cn(
                    "group relative flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_12%,var(--background))] bg-[color-mix(in_srgb,var(--foreground)_2.5%,var(--background))] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--background))] hover:bg-[color-mix(in_srgb,var(--foreground)_4.5%,var(--background))]",
                    span,
                  )}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex h-full flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FeaturesParticleBento;
