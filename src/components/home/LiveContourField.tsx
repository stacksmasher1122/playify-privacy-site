'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface TrailNode {
  x: number;
  y: number;
  r: number;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  isAuto?: boolean;
}

export interface FluidEngineHandle {
  pushPointer: (x: number, y: number, nowMs: number) => void;
  clearPointer: () => void;
  reset: () => void;
}

interface HudSignal {
  strength: number;
  variant: 'six' | 'four' | 'both';
}

/**
 * Unified 60fps Lando-Norris-style fluid field engine:
 * 1. Morphing topographic elevation shade bands (cream -> ivory -> pale sage)
 * 2. Two-layer thresholded metaball liquid ink ribbons (primary A + lagging vellum echo B)
 * 3. Morphing hairline contour lines drawn continuously over the shades
 * 4. Pixel-locked foreground reveal canvas compositing:
 *    - Breathing ambient wireframe helmet mesh (`hero-helmet-mesh.webp`)
 *    - Dedicated auto wireframe mesh scan sweep (mirrors 000home_animation.mp4)
 *    - Layer-B liquid metaball highlight revealing crisp wireframe mesh
 *    - Layer-A liquid metaball core solidifying into real carbon helmet (`hero-base-reveal.webp`)
 */
export function LiveContourField({
  tone = 'light',
  mode = 'hero',
  engineRef,
  revealCanvasRef,
  portraitBoxRef,
  revealImageSrc,
  meshImageSrc,
  scrollProgressGetter,
  onHudUpdate,
  className = '',
}: {
  tone?: 'light' | 'dark';
  /** 'hero' runs full interactive metaball + mesh/helmet engine; 'ambient' runs lightweight auto-moving contour lines only (ignores hover). */
  mode?: 'hero' | 'ambient';
  engineRef?: React.MutableRefObject<FluidEngineHandle | null>;
  revealCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  portraitBoxRef?: React.RefObject<HTMLDivElement | null>;
  revealImageSrc?: string;
  meshImageSrc?: string;
  scrollProgressGetter?: () => number;
  onHudUpdate?: (signal: HudSignal) => void;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isAmbient = mode === 'ambient';

    // Pause offscreen ambient contour canvases cleanly so multi-section pages stay 60fps
    let isVisible = true;
    const io = isAmbient
      ? new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
          },
          { rootMargin: '120px' }
        )
      : null;
    if (io) io.observe(canvas);

    let revealImg: HTMLImageElement | null = null;
    let revealImgReady = false;
    if (!isAmbient && revealImageSrc) {
      revealImg = new Image();
      revealImg.onload = () => {
        revealImgReady = true;
      };
      revealImg.src = revealImageSrc;
    }

    let meshImg: HTMLImageElement | null = null;
    let meshImgReady = false;
    if (!isAmbient && meshImageSrc) {
      meshImg = new Image();
      meshImg.onload = () => {
        meshImgReady = true;
      };
      meshImg.src = meshImageSrc;
    }

    // Offscreen buffers for razor-crisp metaball thresholding & compositing
    const fieldACanvas = document.createElement('canvas');
    const fieldBCanvas = document.createElement('canvas');
    const outACanvas = document.createElement('canvas');
    const outBCanvas = document.createElement('canvas');
    const maskAWhiteCanvas = document.createElement('canvas');
    const maskBWhiteCanvas = document.createElement('canvas');
    const scratchComposite = document.createElement('canvas');
    const shadeCanvas = document.createElement('canvas');

    const fACtx = fieldACanvas.getContext('2d');
    const fBCtx = fieldBCanvas.getContext('2d');
    const oACtx = outACanvas.getContext('2d');
    const oBCtx = outBCanvas.getContext('2d');
    const mAWCtx = maskAWhiteCanvas.getContext('2d');
    const mBWCtx = maskBWhiteCanvas.getContext('2d');
    const sCompCtx = scratchComposite.getContext('2d');
    const shadeCtx = shadeCanvas.getContext('2d');

    if (
      !fACtx ||
      !fBCtx ||
      !oACtx ||
      !oBCtx ||
      !mAWCtx ||
      !mBWCtx ||
      !sCompCtx ||
      !shadeCtx
    ) {
      return;
    }

    let width = 1;
    let height = 1;
    let dpr = 1;
    let mw = 1;
    let mh = 1;
    let mScale = 0.5;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Full-res scratch layer so triangulated wireframe & carbon texture stay razor sharp
      scratchComposite.width = Math.round(width * dpr);
      scratchComposite.height = Math.round(height * dpr);
      sCompCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      mScale = Math.min(0.5, 680 / Math.max(width, 1), 425 / Math.max(height, 1));
      mw = Math.max(96, Math.round(width * mScale));
      mh = Math.max(64, Math.round(height * mScale));

      for (const c of [
        fieldACanvas,
        fieldBCanvas,
        outACanvas,
        outBCanvas,
        maskAWhiteCanvas,
        maskBWhiteCanvas,
      ]) {
        c.width = mw;
        c.height = mh;
      }

      if (revealCanvasRef?.current) {
        const rc = revealCanvasRef.current;
        rc.width = Math.round(width * dpr);
        rc.height = Math.round(height * dpr);
        const rctx = rc.getContext('2d');
        if (rctx) rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const cols = 48;
    const rows = 30;
    const field = new Float32Array((cols + 1) * (rows + 1));
    shadeCanvas.width = cols + 1;
    shadeCanvas.height = rows + 1;
    const shadeImgData = shadeCtx.createImageData(cols + 1, rows + 1);
    const levels = [-0.88, -0.46, -0.04, 0.38, 0.8, 1.22];

    resize();
    window.addEventListener('resize', resize);

    let outAImg = oACtx.createImageData(mw, mh);
    let outBImg = oBCtx.createImageData(mw, mh);
    let maskAWImg = mAWCtx.createImageData(mw, mh);
    let maskBWImg = mBWCtx.createImageData(mw, mh);
    const ensureImageData = () => {
      if (outAImg.width !== mw || outAImg.height !== mh) {
        outAImg = oACtx.createImageData(mw, mh);
        outBImg = oBCtx.createImageData(mw, mh);
        maskAWImg = mAWCtx.createImageData(mw, mh);
        maskBWImg = mBWCtx.createImageData(mw, mh);
      }
    };

    let nodesA: TrailNode[] = [];
    let nodesB: TrailNode[] = [];
    const pointer = { x: -1000, y: -1000, active: false, lastRawX: -1000, lastRawY: -1000 };
    let lastMoveMs = -99999;
    let smoothPx = -1000;
    let smoothPy = -1000;
    let lastStampA = { x: -1000, y: -1000 };
    let lastStampB = { x: -1000, y: -1000 };
    let lastHudPush = 0;
    let lastHudStrength = -1;
    let lastHudVariant: 'six' | 'four' | 'both' = 'both';
    let lastAutoEmitMs = -99999;
    let lastAutoA: { x: number; y: number } | null = null;
    let lastAutoB: { x: number; y: number } | null = null;
    let lastAutoBeat = -1;

    const addNode = (
      list: TrailNode[],
      x: number,
      y: number,
      r: number,
      maxLife: number,
      vx: number,
      vy: number,
      isAuto = false
    ) => {
      list.push({ x, y, r, life: 1, maxLife, vx, vy, isAuto });
      if (list.length > 72) list.splice(0, list.length - 72);
    };

    const stampSegment = (
      list: TrailNode[],
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      radius: number,
      maxLife: number,
      isAuto = false
    ) => {
      const dx = toX - fromX;
      const dy = toY - fromY;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) {
        addNode(list, toX, toY, radius, maxLife, 0, 0, isAuto);
        return;
      }
      const step = Math.max(12, radius * 0.24);
      const count = Math.min(18, Math.max(1, Math.ceil(dist / step)));
      const vx = dx / dist;
      const vy = dy / dist;
      for (let i = 1; i <= count; i++) {
        const u = i / count;
        addNode(list, fromX + dx * u, fromY + dy * u, radius, maxLife, vx, vy, isAuto);
      }
    };

    if (engineRef) {
      engineRef.current = {
        pushPointer: (x: number, y: number, nowMs: number) => {
          if (prefersReduced) return;
          const scrollVal = scrollProgressGetter ? scrollProgressGetter() : 0;
          if (scrollVal > 0.14) return;

          if (!pointer.active || nowMs - lastMoveMs > 380) {
            smoothPx = x;
            smoothPy = y;
            lastStampA = { x, y };
            lastStampB = { x, y };
          }
          pointer.x = x;
          pointer.y = y;
          pointer.active = true;
          lastMoveMs = nowMs;

          const speed = Math.hypot(x - pointer.lastRawX, y - pointer.lastRawY);
          pointer.lastRawX = x;
          pointer.lastRawY = y;

          const baseR = Math.max(44, Math.min(82, width * 0.052));
          const radA = baseR + Math.min(28, speed * 0.55);
          const radB = baseR * 1.24 + Math.min(40, speed * 0.65);

          const dA = Math.hypot(x - lastStampA.x, y - lastStampA.y);
          if (dA >= 9) {
            stampSegment(nodesA, lastStampA.x, lastStampA.y, x, y, radA, 1.05, false);
            lastStampA = { x, y };
          } else {
            addNode(nodesA, x, y, radA * 0.94, 0.92, 0, 0, false);
          }

          // Echo wireframe halo trails gracefully wider than carbon helmet core
          smoothPx += (x - smoothPx) * 0.24;
          smoothPy += (y - smoothPy) * 0.24;
          const ex = smoothPx + Math.sin(nowMs * 0.0028) * 26;
          const ey = smoothPy + Math.cos(nowMs * 0.0023) * 18;
          const dB = Math.hypot(ex - lastStampB.x, ey - lastStampB.y);
          if (dB >= 12) {
            stampSegment(nodesB, lastStampB.x, lastStampB.y, ex, ey, radB, 1.55, false);
            lastStampB = { x: ex, y: ey };
          } else {
            addNode(nodesB, ex, ey, radB * 0.96, 1.2, 0, 0, false);
          }
        },
        clearPointer: () => {
          pointer.active = false;
        },
        reset: () => {
          nodesA = [];
          nodesB = [];
          pointer.active = false;
          ctx.clearRect(0, 0, width, height);
          const rc = revealCanvasRef?.current;
          if (rc) {
            const rctx = rc.getContext('2d');
            if (rctx) rctx.clearRect(0, 0, width, height);
          }
        },
      };
    }

    const renderEnergyField = (
      targetCtx: CanvasRenderingContext2D,
      list: TrailNode[],
      powerScale = 1
    ) => {
      targetCtx.globalCompositeOperation = 'source-over';
      targetCtx.fillStyle = '#000000';
      targetCtx.fillRect(0, 0, mw, mh);
      targetCtx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < list.length; i++) {
        const n = list[i];
        const env = Math.pow(Math.max(0, n.life), 0.72);
        // Keep radius mostly stable as nodes fade so liquid tails taper cleanly without detaching into dots
        const r = n.r * mScale * (0.68 + 0.34 * env);
        if (r < 2) continue;
        const cx = n.x * mScale;
        const cy = n.y * mScale;
        const peak = Math.min(255, Math.round(188 * Math.pow(env, 1.15) * powerScale));
        if (peak < 8) continue;

        const g = targetCtx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        g.addColorStop(0, `rgb(${peak},${peak},${peak})`);
        const mid = Math.round(peak * 0.56);
        g.addColorStop(0.55, `rgb(${mid},${mid},${mid})`);
        g.addColorStop(1, 'rgb(0,0,0)');

        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.globalCompositeOperation = 'source-over';
    };

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const lineColor =
      tone === 'light' ? 'rgba(40, 44, 32, 0.115)' : 'rgba(221, 225, 210, 0.09)';

    const colorA = tone === 'light' ? [188, 196, 174, 0.25] : [94, 201, 125, 0.14];
    const colorB = tone === 'light' ? [174, 184, 158, 0.22] : [94, 201, 125, 0.09];

    let raf = 0;
    const startMs = performance.now();
    let prevMs = startMs;

    const drawTopography = (tSec: number, nxPtr: number, nyPtr: number) => {
      for (let j = 0; j <= rows; j++) {
        const ny = j / rows;
        for (let i = 0; i <= cols; i++) {
          const nx = i / cols;
          let v =
            Math.sin(nx * 4.1 + tSec * 0.32 + Math.cos(ny * 3.0 - tSec * 0.21) * 0.92) * 0.68 +
            Math.cos(ny * 4.6 - tSec * 0.26 + Math.sin(nx * 2.6 + tSec * 0.18) * 0.85) * 0.62 +
            Math.sin((nx + ny) * 3.3 - tSec * 0.22) * 0.36;

          if (nxPtr >= 0 && nyPtr >= 0) {
            const dx = (nx - nxPtr) * (width / Math.max(height, 1));
            const dy = ny - nyPtr;
            v += Math.exp(-(dx * dx + dy * dy) * 11) * 0.68;
          }
          field[j * (cols + 1) + i] = v;
        }
      }

      if (tone === 'light') {
        const sd = shadeImgData.data;
        for (let j = 0; j <= rows; j++) {
          for (let i = 0; i <= cols; i++) {
            const v = field[j * (cols + 1) + i];
            const idx = (j * (cols + 1) + i) * 4;
            const band1 = smoothstep(0.32, 0.38, v);
            const band2 = smoothstep(0.86, 0.92, v);
            sd[idx] = Math.round(212 - band2 * 14);
            sd[idx + 1] = Math.round(217 - band2 * 12);
            sd[idx + 2] = Math.round(199 - band2 * 15);
            sd[idx + 3] = Math.round((band1 * 0.10 + band2 * 0.09) * 255);
          }
        }
        shadeCtx.putImageData(shadeImgData, 0, 0);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(shadeCanvas, 0, 0, width, height);
        ctx.restore();
      }
    };

    const strokeContourLines = () => {
      const cw = width / cols;
      const ch = height / rows;
      ctx.beginPath();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.05;

      const interp = (a: number, b: number, level: number) => {
        const denom = b - a;
        if (Math.abs(denom) < 1e-5) return 0.5;
        return Math.max(0, Math.min(1, (level - a) / denom));
      };

      for (const lv of levels) {
        for (let j = 0; j < rows; j++) {
          const y0 = j * ch;
          const rowOff = j * (cols + 1);
          const nextOff = (j + 1) * (cols + 1);
          for (let i = 0; i < cols; i++) {
            const x0 = i * cw;
            const v0 = field[rowOff + i];
            const v1 = field[rowOff + i + 1];
            const v2 = field[nextOff + i + 1];
            const v3 = field[nextOff + i];

            let mask = 0;
            if (v0 > lv) mask |= 8;
            if (v1 > lv) mask |= 4;
            if (v2 > lv) mask |= 2;
            if (v3 > lv) mask |= 1;
            if (mask === 0 || mask === 15) continue;

            const topX = x0 + interp(v0, v1, lv) * cw;
            const topY = y0;
            const rightX = x0 + cw;
            const rightY = y0 + interp(v1, v2, lv) * ch;
            const botX = x0 + interp(v3, v2, lv) * cw;
            const botY = y0 + ch;
            const leftX = x0;
            const leftY = y0 + interp(v0, v3, lv) * ch;

            const seg = (ax: number, ay: number, bx: number, by: number) => {
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
            };

            switch (mask) {
              case 1:
              case 14:
                seg(leftX, leftY, botX, botY);
                break;
              case 2:
              case 13:
                seg(botX, botY, rightX, rightY);
                break;
              case 3:
              case 12:
                seg(leftX, leftY, rightX, rightY);
                break;
              case 4:
              case 11:
                seg(topX, topY, rightX, rightY);
                break;
              case 5:
                seg(leftX, leftY, topX, topY);
                seg(botX, botY, rightX, rightY);
                break;
              case 6:
              case 9:
                seg(topX, topY, botX, botY);
                break;
              case 7:
              case 8:
                seg(leftX, leftY, topX, topY);
                break;
              case 10:
                seg(leftX, leftY, botX, botY);
                seg(topX, topY, rightX, rightY);
                break;
            }
          }
        }
      }
      ctx.stroke();
    };

    const drawStaticMesh = (alpha: number) => {
      const rc = revealCanvasRef?.current;
      if (!rc || !meshImg || !meshImgReady || !portraitBoxRef?.current) return;
      const rctx = rc.getContext('2d');
      if (!rctx) return;
      const pRect = portraitBoxRef.current.getBoundingClientRect();
      const fRect = canvas.getBoundingClientRect();
      rctx.clearRect(0, 0, width, height);
      rctx.save();
      rctx.globalAlpha = alpha;
      rctx.drawImage(
        meshImg,
        pRect.left - fRect.left,
        pRect.top - fRect.top,
        pRect.width,
        pRect.height
      );
      rctx.restore();
    };

    const tick = (nowMs: number) => {
      const dt = Math.min(0.05, (nowMs - prevMs) / 1000);
      prevMs = nowMs;
      const tSec = (nowMs - startMs) / 1000;

      // Ambient mode: ultra-lightweight auto-moving morphing contour lines (zero hover response, pauses offscreen)
      if (isAmbient) {
        if (isVisible) {
          ctx.clearRect(0, 0, width, height);
          drawTopography(tSec, -1, -1);
          strokeContourLines();
        }
        raf = requestAnimationFrame(tick);
        return;
      }

      const scrollVal = scrollProgressGetter ? scrollProgressGetter() : 0;
      const inHero = scrollVal < 0.14;
      const scrollFade = Math.max(0, 1 - scrollVal / 0.08);

      for (let i = nodesA.length - 1; i >= 0; i--) {
        const n = nodesA[i];
        n.life -= dt / n.maxLife;
        n.x += n.vx * dt * 10;
        n.y += n.vy * dt * 10;
        if (n.life <= 0) nodesA.splice(i, 1);
      }
      for (let i = nodesB.length - 1; i >= 0; i--) {
        const n = nodesB[i];
        n.life -= dt / n.maxLife;
        n.x += n.vx * dt * 14;
        n.y += n.vy * dt * 14;
        if (n.life <= 0) nodesB.splice(i, 1);
      }

      const idleSec = (nowMs - lastMoveMs) / 1000;
      let autoStrength = 0;
      let autoVariant: 'six' | 'four' | 'both' = 'both';
      // Ambient 3D wireframe mesh breathing over the mascot hair/head (matches 000home_animation.mp4)
      let ambientMeshAlpha = (0.16 + Math.sin(tSec * 1.15) * 0.09) * scrollFade;

      if (inHero && idleSec > 0.85) {
        const cycleLen = 4.9;
        const cycle = tSec % cycleLen;

        let pCx = width * 0.5;
        let pTop = height * 0.14;
        let pSize = Math.min(width * 0.98, height * 0.86);
        if (portraitBoxRef?.current) {
          const pRect = portraitBoxRef.current.getBoundingClientRect();
          const fRect = canvas.getBoundingClientRect();
          pCx = pRect.left - fRect.left + pRect.width * 0.5;
          pTop = pRect.top - fRect.top;
          pSize = pRect.width;
        }
        const unitR = Math.max(46, Math.min(92, pSize * 0.1));
        const shouldEmit = nowMs - lastAutoEmitMs >= 16;

        if (cycle < 1.25) {
          // Beat 1: Brisk S-curve liquid wave across visor & eyes
          if (lastAutoBeat !== 1) {
            lastAutoBeat = 1;
            lastAutoA = null;
            lastAutoB = null;
          }
          const u = cycle / 1.25;
          const env = Math.sin(u * Math.PI);
          if (shouldEmit) {
            lastAutoEmitMs = nowMs;
            const ax = pCx - pSize * 0.34 + u * pSize * 0.96;
            const ay = pTop + pSize * (0.39 + Math.sin(u * Math.PI * 1.5) * 0.065);
            const ra = unitR * (0.72 + env * 0.32);
            if (lastAutoA) {
              stampSegment(nodesA, lastAutoA.x, lastAutoA.y, ax, ay, ra, 0.62, true);
            } else {
              addNode(nodesA, ax, ay, ra, 0.62, 0.45, 0, true);
            }
            lastAutoA = { x: ax, y: ay };

            const bx = ax - pSize * 0.08;
            const by = pTop + pSize * (0.34 + Math.cos(u * Math.PI * 1.4) * 0.075);
            const rb = unitR * (0.98 + env * 0.3);
            if (lastAutoB) {
              stampSegment(nodesB, lastAutoB.x, lastAutoB.y, bx, by, rb, 0.9, true);
            } else {
              addNode(nodesB, bx, by, rb, 0.9, 0.35, 0, true);
            }
            lastAutoB = { x: bx, y: by };
          }
          ambientMeshAlpha = Math.max(ambientMeshAlpha, (0.22 + env * 0.24) * scrollFade);
          autoStrength = env * 0.96;
          autoVariant = 'six';
        } else if (cycle >= 1.65 && cycle < 3.0) {
          // Beat 2: Brisk twin counter-flowing waves across chin grille & upper carbon crown
          if (lastAutoBeat !== 2) {
            lastAutoBeat = 2;
            lastAutoA = null;
            lastAutoB = null;
          }
          const u = (cycle - 1.65) / 1.35;
          const env = Math.sin(u * Math.PI);
          if (shouldEmit) {
            lastAutoEmitMs = nowMs;
            const gX = pCx - pSize * 0.42 + u * pSize * 0.92;
            const gY = pTop + pSize * (0.55 - Math.sin(u * Math.PI) * 0.085);
            const rg = unitR * (0.68 + env * 0.3);
            if (lastAutoA) {
              stampSegment(nodesA, lastAutoA.x, lastAutoA.y, gX, gY, rg, 0.62, true);
            } else {
              addNode(nodesA, gX, gY, rg, 0.62, 0.35, 0, true);
            }
            lastAutoA = { x: gX, y: gY };

            const cX = pCx + pSize * 0.44 - u * pSize * 0.98;
            const cY = pTop + pSize * (0.29 + Math.sin(u * Math.PI * 1.3) * 0.07);
            const rc = unitR * (0.98 + env * 0.28);
            if (lastAutoB) {
              stampSegment(nodesB, lastAutoB.x, lastAutoB.y, cX, cY, rc, 0.92, true);
            } else {
              addNode(nodesB, cX, cY, rc, 0.92, -0.35, 0, true);
            }
            lastAutoB = { x: cX, y: cY };
          }
          ambientMeshAlpha = Math.max(ambientMeshAlpha, (0.22 + env * 0.28) * scrollFade);
          autoStrength = env;
          autoVariant = 'both';
        } else if (cycle >= 3.25 && cycle < 4.4) {
          // Beat 3: Snappy full wireframe helmet mesh scan
          if (lastAutoBeat !== 3) {
            lastAutoBeat = 3;
            lastAutoA = null;
            lastAutoB = null;
          }
          const u = (cycle - 3.25) / 1.15;
          const env = Math.sin(u * Math.PI);
          ambientMeshAlpha = (0.14 + env * 0.72) * scrollFade;
          if (shouldEmit && u < 0.72) {
            lastAutoEmitMs = nowMs;
            const sideX = width * 0.83 + Math.sin(u * Math.PI) * 28;
            const sideY = height * (0.32 + u * 0.16);
            const rs = unitR * 0.94;
            if (lastAutoB) {
              stampSegment(nodesB, lastAutoB.x, lastAutoB.y, sideX, sideY, rs, 0.9, true);
            } else {
              addNode(nodesB, sideX, sideY, rs, 0.9, 0.2, 0.3, true);
            }
            lastAutoB = { x: sideX, y: sideY };
          }
          autoStrength = env * 0.6;
          autoVariant = 'both';
        } else {
          lastAutoBeat = 0;
          lastAutoA = null;
          lastAutoB = null;
        }
      }

      const nxPtr = pointer.active ? pointer.x / width : -1;
      const nyPtr = pointer.active ? pointer.y / height : -1;

      ctx.clearRect(0, 0, width, height);
      drawTopography(tSec, nxPtr, nyPtr);

      const hasA = nodesA.length > 0 && inHero;
      const hasB = nodesB.length > 0 && inHero;

      if (hasA || hasB) {
        ensureImageData();
      }

      if (hasB) {
        renderEnergyField(fBCtx, nodesB, 1.0);
        const srcB = fBCtx.getImageData(0, 0, mw, mh).data;
        const dstB = outBImg.data;
        const dstMB = maskBWImg.data;
        const rB = colorB[0];
        const gB = colorB[1];
        const bB = colorB[2];
        const aB = colorB[3] * 255;
        for (let p = 0; p < srcB.length; p += 4) {
          const m = smoothstep(103, 108, srcB[p]);
          dstB[p] = rB;
          dstB[p + 1] = gB;
          dstB[p + 2] = bB;
          dstB[p + 3] = m * aB;

          dstMB[p] = 255;
          dstMB[p + 1] = 255;
          dstMB[p + 2] = 255;
          dstMB[p + 3] = Math.round(m * 255);
        }
        oBCtx.putImageData(outBImg, 0, 0);
        mBWCtx.putImageData(maskBWImg, 0, 0);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(outBCanvas, 0, 0, width, height);
        ctx.restore();
      }

      if (hasA) {
        renderEnergyField(fACtx, nodesA, 1.05);
        const srcA = fACtx.getImageData(0, 0, mw, mh).data;
        const dstA = outAImg.data;
        const dstMA = maskAWImg.data;
        const rA = colorA[0];
        const gA = colorA[1];
        const bA = colorA[2];
        const aA = colorA[3] * 255;
        for (let p = 0; p < srcA.length; p += 4) {
          const m = smoothstep(103, 108, srcA[p]);
          dstA[p] = rA;
          dstA[p + 1] = gA;
          dstA[p + 2] = bA;
          dstA[p + 3] = Math.round(m * aA);

          dstMA[p] = 255;
          dstMA[p + 1] = 255;
          dstMA[p + 2] = 255;
          dstMA[p + 3] = Math.round(m * 255);
        }
        oACtx.putImageData(outAImg, 0, 0);
        mAWCtx.putImageData(maskAWImg, 0, 0);

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(outACanvas, 0, 0, width, height);
        ctx.restore();
      }

      strokeContourLines();

      // Composite foreground mesh helmet + metaball mesh halo + solid carbon helmet onto revealCanvas
      const rc = revealCanvasRef?.current;
      if (rc) {
        const rctx = rc.getContext('2d');
        if (rctx) {
          rctx.clearRect(0, 0, width, height);
          if (portraitBoxRef?.current && scrollFade > 0.01) {
            const pRect = portraitBoxRef.current.getBoundingClientRect();
            const fRect = canvas.getBoundingClientRect();
            const dx = pRect.left - fRect.left;
            const dy = pRect.top - fRect.top;
            const dw = pRect.width;
            const dh = pRect.height;

            // 1. Ambient breathing wireframe mesh helmet (auto-shown cleanly over hair/head)
            if (meshImg && meshImgReady && ambientMeshAlpha > 0.01) {
              rctx.save();
              rctx.globalAlpha = ambientMeshAlpha;
              rctx.drawImage(meshImg, dx, dy, dw, dh);
              rctx.restore();
            }

            // 2. Crisp wireframe mesh halo inside wider Layer-B metaball silhouette
            if (hasB && meshImg && meshImgReady) {
              sCompCtx.clearRect(0, 0, width, height);
              sCompCtx.save();
              sCompCtx.imageSmoothingEnabled = true;
              sCompCtx.imageSmoothingQuality = 'high';
              sCompCtx.globalCompositeOperation = 'source-over';
              sCompCtx.drawImage(maskBWhiteCanvas, 0, 0, width, height);
              sCompCtx.globalCompositeOperation = 'source-in';
              sCompCtx.drawImage(meshImg, dx, dy, dw, dh);
              sCompCtx.globalCompositeOperation = 'source-over';
              sCompCtx.restore();

              rctx.save();
              rctx.globalAlpha = 0.92 * scrollFade;
              rctx.drawImage(scratchComposite, 0, 0, width, height);
              rctx.restore();
            }

            // 3. Solid matte carbon helmet & grille inside primary Layer-A metaball silhouette
            if (hasA && revealImg && revealImgReady) {
              sCompCtx.clearRect(0, 0, width, height);
              sCompCtx.save();
              sCompCtx.imageSmoothingEnabled = true;
              sCompCtx.imageSmoothingQuality = 'high';
              sCompCtx.globalCompositeOperation = 'source-over';
              sCompCtx.drawImage(maskAWhiteCanvas, 0, 0, width, height);
              sCompCtx.globalCompositeOperation = 'source-in';
              sCompCtx.drawImage(revealImg, dx, dy, dw, dh);
              sCompCtx.globalCompositeOperation = 'source-over';
              sCompCtx.restore();

              rctx.save();
              rctx.globalAlpha = scrollFade;
              rctx.drawImage(scratchComposite, 0, 0, width, height);
              rctx.restore();
            }
          }
        }
      }

      if (onHudUpdate && nowMs - lastHudPush > 80) {
        const maxLifeA = nodesA.reduce((m, n) => Math.max(m, n.life), 0);
        const effStrength = inHero
          ? Math.max(autoStrength, Math.min(1, maxLifeA * 1.15))
          : 0;
        const effVariant = idleSec > 1.1 ? autoVariant : 'both';
        if (
          Math.abs(effStrength - lastHudStrength) > 0.04 ||
          effVariant !== lastHudVariant
        ) {
          lastHudPush = nowMs;
          lastHudStrength = effStrength;
          lastHudVariant = effVariant;
          onHudUpdate({ strength: effStrength, variant: effVariant });
        }
      }

      raf = requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      drawTopography(1.6, -1, -1);
      strokeContourLines();
      if (meshImg) {
        meshImg.onload = () => {
          meshImgReady = true;
          drawStaticMesh(0.28);
        };
      }
      return () => {
        io?.disconnect();
        window.removeEventListener('resize', resize);
      };
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener('resize', resize);
      if (engineRef) engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone, mode, revealImageSrc, meshImageSrc, prefersReduced]);

  const isAmbientMode = mode === 'ambient';

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={
        isAmbientMode
          ? {
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
            }
          : undefined
      }
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
