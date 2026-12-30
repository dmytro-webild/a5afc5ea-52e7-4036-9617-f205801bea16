"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import { resolveColor } from "@/components/showcase/resolveColor";
import ButtonArrow from "@/components/buttons/ButtonArrow";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Action = { text: string; href: string };

type ScreenItem = { src: string; alt: string };

type ScreenWellHeroProps = {
  screens?: ScreenItem[];
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  cta?: Action;
  length?: number;
  ariaLabel?: string;
  className?: string;
};

type UvFit = {
  rx: number;
  ry: number;
  offsetX: number;
  centerY: number;
  roomY: number;
};

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.42;
const PANEL_ASPECT = 1.6;
const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_RISE: [number, number, number, number] = [0.75, 0, 0.25, 1];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(2, 2, w - 4, h - 4, 22);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

function computeCoverUv(image: unknown, panelAspect: number): UvFit | null {
  if (!image || typeof image !== "object") return null;
  const dim = image as { width?: number; height?: number; naturalWidth?: number; naturalHeight?: number };
  const w = dim.naturalWidth || dim.width || 0;
  const h = dim.naturalHeight || dim.height || 0;
  if (!w || !h) return null;

  const imgAspect = w / h;
  // Tall mobile screenshots include status/navigation bars; inset them so only the room interior fills the screen.
  const isTallScreenshot = imgAspect < 0.75;
  const safeW = isTallScreenshot ? 0.94 : 1;
  const safeH = isTallScreenshot ? 0.64 : 1;
  const safeAspect = (w * safeW) / (h * safeH);

  let rx = safeW;
  let ry = safeH;
  if (safeAspect > panelAspect) {
    rx = safeH * (panelAspect / imgAspect);
  } else {
    ry = safeW * (imgAspect / panelAspect);
  }

  rx = Math.min(rx, safeW);
  ry = Math.min(ry, safeH);

  const offsetX = (1 - rx) * 0.5;
  const centerY = (1 - ry) * 0.5;
  const roomY = Math.max(0, (safeH - ry) * 0.5);
  return { rx, ry, offsetX, centerY, roomY };
}

function applyUv(map: THREE.Texture, fit: UvFit, driftFactor: number) {
  map.repeat.set(fit.rx, fit.ry);
  map.offset.set(fit.offsetX, fit.centerY + fit.roomY * driftFactor);
}

const ScreenWellHero = ({
  screens = [],
  title = "Manasek Al Bait",
  script,
  labelLeft,
  labelRight,
  marquee = [],
  cta,
  length = 3,
  ariaLabel,
  className,
}: ScreenWellHeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [webglReady] = useState(() => canUseWebGL());

  const words = title.split(/\s+/).filter(Boolean);
  const hasArabicScript = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(title + (script ?? ""));
  const longest = Math.max(1, ...words.map((w) => w.length));
  const fit = { "--fit": `${138 / longest}vw`, "--fit-lg": `${58 / longest}vw` } as CSSProperties;
  const offsets = words.map((_, wi) => words.slice(0, wi).join("").length);
  const start = 0.15;
  const scriptDelay = hasArabicScript ? start + words.length * 0.1 + 0.25 : start + words.join("").length * 0.025 + 0.25;
  const restDelay = scriptDelay + 0.18;
  const ticker = marquee.length ? marquee : [];

  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section || screens.length === 0) return;

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 12 : 15;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / PANEL_ASPECT;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    const renderer = createRenderer({ antialias: true, powerPreference: "high-performance" });
    if (!renderer) return;

    const [r, g, b] = resolveColor(section, "var(--deep)");
    const tone = new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
    const [lr, lg, lb] = resolveColor(section, "var(--deep-foreground)");
    const panelTint = new THREE.Color().setRGB(lr / 255, lg / 255, lb / 255, THREE.SRGBColorSpace).lerp(new THREE.Color(0xffffff), 0.72);

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(tone, 3, 26);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 4, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];
    const uvFits = new Map<THREE.Texture, UvFit>();
    const clonesByBase = new Map<THREE.Texture, Array<{ map: THREE.Texture; phase: number }>>();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const baseTextures = screens.map((item) => {
      const src = item.src;
      let t: THREE.Texture;
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.currentTime = Math.random() * 4;
        videos.push(video);
        t = new THREE.VideoTexture(video);
      } else {
        t = textureLoader.load(
          src,
          (loaded) => {
            const cover = computeCoverUv(loaded.image, PANEL_ASPECT);
            if (!cover) return;
            uvFits.set(loaded, cover);
            const entries = clonesByBase.get(loaded);
            if (!entries) return;
            for (const entry of entries) {
              applyUv(entry.map, cover, Math.sin(entry.phase));
              entry.map.needsUpdate = true;
            }
          },
          undefined,
          () => {
            // Keep tunnel running if an individual texture fails to load.
          }
        );
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAnisotropy;
      return t;
    });

    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();
    const filmWaves = new FilmWaves();
    filmWaves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>
uniform float uAspect;
${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    const siteAt: number[][] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount && baseTextures.length; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    for (let ring = 0; ring < siteAt.length; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        const phase = ring * 1.7 + a * 3 + hash(ring * 31 + slot) * Math.PI * 2;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        if (!material) {
          const map = isVideo ? base : base.clone();
          if (!isVideo) {
            const list = clonesByBase.get(base) ?? [];
            list.push({ map, phase });
            clonesByBase.set(base, list);
            const cover = uvFits.get(base);
            if (cover) {
              applyUv(map, cover, Math.sin(phase));
            }
          }
          material = new THREE.MeshBasicMaterial({
            map,
            alphaMap: roundedMask,
            color: panelTint,
            transparent: true,
            depthTest: false,
            depthWrite: false,
          });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        mesh.userData.phase = phase;
        mesh.userData.still = !isVideo;
        mesh.userData.baseTexture = base;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const twist = rings.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.25 + (i / ringCount) * 0.35));
    let lastCopy = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      if (reduce) return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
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

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const p = progressFromScroll();

      if (!reduce) {
        const scale = (1 - 0.22 * range(p, 0, 0.8)).toFixed(3);
        const alpha = (1 - range(p, 0.55, 0.82)).toFixed(3);
        if (copyRef.current && scale + alpha !== lastCopy) {
          lastCopy = scale + alpha;
          copyRef.current.style.transform = `scale(${scale})`;
          copyRef.current.style.opacity = alpha;
        }

        for (let i = 0; i < rings.length; i++) rings[i].rotation.y = p * twist[i];

        pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
        pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));
      }

      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 2.9, reduce ? p * 0.65 : p);
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = reduce ? 0 : p * 1.5;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.9, camY - 10, pointer.y * 0.9);

      if (!reduce) {
        for (const ring of rings) {
          for (const child of ring.children) {
            const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
            if (!mesh.userData.still) continue;
            const baseTex = mesh.userData.baseTexture as THREE.Texture | undefined;
            const cover = baseTex ? uvFits.get(baseTex) : undefined;
            if (!cover || !mesh.material.map) continue;
            const drift = Math.sin((mesh.userData.phase as number) + p * 8);
            mesh.material.map.offset.y = cover.centerY + cover.roomY * drift;
          }
        }
      }

      const onCanvas = !reduce && Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.55 * range(p, 0.72, 1)).toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) fadeRef.current.style.opacity = fadeValue;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      baseTextures.forEach((t) => t.dispose());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      geometry.dispose();
      roundedMask.dispose();
      shaft.geometry.dispose();
      shaft.material.dispose();
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [screens, reduce]);

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-deep text-deep-foreground", className)}
      style={{ height: `${Math.max(1.5, length) * 100}svh` }}
      aria-label={ariaLabel || title}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {webglReady ? (
          <div ref={canvasHostRef} className="absolute inset-0" />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 gap-3 p-3 opacity-35 md:grid-cols-4">
            {screens.slice(0, 8).map((item, idx) => (
              <div key={`${item.src}-${idx}`} className="overflow-hidden rounded-[0.75rem]">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover object-center" />
              </div>
            ))}
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--deep)_68%,transparent)_0%,color-mix(in_srgb,var(--deep)_24%,transparent)_42%,color-mix(in_srgb,var(--deep)_82%,transparent)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_14%,transparent)_0%,transparent_58%)]"
        />
        <div ref={fadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep opacity-0" />

        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] text-center will-change-transform [filter:drop-shadow(0_12px_40px_color-mix(in_srgb,var(--deep)_80%,transparent))]"
        >
          {(labelLeft || labelRight) && (
            <div className="flex flex-wrap items-center justify-center gap-x-[1.5rem] gap-y-2">
              {labelLeft && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE_OUT, delay: start }}
                  className="font-[family-name:var(--font-heading)] text-[length:clamp(1rem,4.2vw,1.375rem)] uppercase leading-none tracking-[0.06em] lg:text-[clamp(1rem,1.45vw,1.375rem)]"
                >
                  {labelLeft}
                </motion.p>
              )}
              {labelLeft && labelRight && (
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent opacity-80" />
              )}
              {labelRight && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE_OUT, delay: start + 0.08 }}
                  className="font-[family-name:var(--font-heading)] text-[length:clamp(1rem,4.2vw,1.375rem)] uppercase leading-none tracking-[0.06em] lg:text-[clamp(1rem,1.45vw,1.375rem)]"
                >
                  {labelRight}
                </motion.p>
              )}
            </div>
          )}

          <div className="relative mt-[clamp(1.25rem,3vh,2rem)] flex flex-col items-center">
            <h1
              aria-label={title}
              style={hasArabicScript ? undefined : fit}
              className={cn(
                "text-center font-[family-name:var(--font-heading)] tracking-[var(--heading-tracking)] text-deep-foreground",
                hasArabicScript
                  ? "max-w-[90vw] text-[length:clamp(3.25rem,12vw,7.5rem)] leading-[1.2] normal-case"
                  : "w-min text-[length:min(22vw,var(--fit))] uppercase leading-[0.86] lg:text-[length:min(var(--text-display),var(--fit-lg))]",
              )}
            >
              <div aria-hidden="true">
                {hasArabicScript
                  ? words.flatMap((word, wi) => [
                      <div key={`${word}-${wi}`} className="inline-block overflow-hidden -mt-[0.2em] pt-[0.2em] pb-[0.18em] align-top">
                        <motion.div
                          className="inline-block whitespace-nowrap"
                          initial={reduce ? false : { y: "115%" }}
                          animate={{ y: "0%" }}
                          transition={{ duration: 0.75, ease: EASE_OUT, delay: start + wi * 0.1 }}
                        >
                          {word}
                        </motion.div>
                      </div>,
                      wi < words.length - 1 ? " " : null,
                    ])
                  : words.flatMap((word, wi) => [
                      <div key={`${word}-${wi}`} className="inline-block overflow-hidden whitespace-nowrap -mt-[0.3em] pt-[0.3em] pb-[0.04em] align-top">
                        {Array.from(word).map((ch, ci) => (
                          <motion.div
                            key={`${word}-${wi}-${ch}-${ci}`}
                            className="inline-block whitespace-pre"
                            initial={reduce ? false : { y: "120%" }}
                            animate={{ y: "0%" }}
                            transition={{ duration: 0.7, ease: EASE_OUT, delay: start + (offsets[wi] + ci) * 0.025 }}
                          >
                            {ch}
                          </motion.div>
                        ))}
                      </div>,
                      wi < words.length - 1 ? " " : null,
                    ])}
              </div>
            </h1>

            {script && (
              <motion.p
                aria-hidden="true"
                initial={
                  reduce
                    ? false
                    : hasArabicScript
                      ? { opacity: 0, y: 12 }
                      : { clipPath: "inset(-20% 100% -20% 0%)" }
                }
                animate={
                  hasArabicScript
                    ? { opacity: 1, y: 0 }
                    : { clipPath: "inset(-20% 0% -20% 0%)" }
                }
                transition={{ duration: 0.9, ease: hasArabicScript ? EASE_OUT : EASE_RISE, delay: scriptDelay }}
                className={cn(
                  "pointer-events-none mt-[0.12em] whitespace-nowrap font-[family-name:var(--font-script)] leading-none normal-case text-accent",
                  hasArabicScript
                    ? "self-center text-[length:clamp(1.75rem,5.5vw,3.5rem)] leading-[1.35]"
                    : "self-end text-[length:11.5vw] -rotate-6 lg:text-[length:calc(var(--text-display)*0.36)]",
                )}
              >
                {script}
              </motion.p>
            )}
          </div>

          {ticker.length > 0 && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: restDelay }}
              className="mt-[clamp(1.25rem,3.5vh,2.25rem)] w-[min(100%,24rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]"
            >
              <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
                {["a", "b"].map((copy) => (
                  <div key={copy} aria-hidden={copy === "b" ? true : undefined} className="flex shrink-0">
                    {[0, 1, 2].flatMap((repeat) =>
                      ticker.map((word) => (
                        <p key={`${copy}-${repeat}-${word}`} className="shrink-0 px-[1rem] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/85">
                          {word} ·
                        </p>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {cta && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: restDelay + 0.1 }}
              className="pointer-events-auto mt-[clamp(1.5rem,4vh,2.5rem)]"
            >
              <ButtonArrow text={cta.text} href={cta.href} variant="secondary" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ScreenWellHero;
