'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { TopographicBackdrop } from '@/components/brand/LandoMarks';
import { VelocityTrack } from '@/components/motion/MotionPrimitives';
import {
  LiveContourField,
  type FluidEngineHandle,
} from '@/components/home/LiveContourField';
import {
  CricketRevealHUD,
  CricketScoreCards,
} from '@/components/home/CricketRevealHUD';
import { withBasePath } from '@/lib/paths';

/**
 * Unified Playify Hero + Auto Wireframe Mesh + Unified Metaball Cursor Trails
 * + Editorial Cricket Telemetry + Scroll-Scrubbed "Play." Signature Morph.
 */
export function HeroMorphStage({
  onThemeChange,
}: {
  onThemeChange: (isLightInk: boolean) => void;
}) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const portraitBoxRef = useRef<HTMLDivElement | null>(null);
  const revealCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fluidEngineRef = useRef<FluidEngineHandle | null>(null);

  const [hudState, setHudState] = useState<{
    strength: number;
    variant: 'six' | 'four' | 'both';
  }>({ strength: 0, variant: 'both' });

  const { scrollYProgress: rawProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(rawProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });

  const getScrollProgress = useCallback(() => rawProgress.get(), [rawProgress]);

  const handleFramePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !frameRef.current || !fluidEngineRef.current) return;
    if (rawProgress.get() > 0.14) return;
    const rect = frameRef.current.getBoundingClientRect();
    fluidEngineRef.current.pushPointer(
      e.clientX - rect.left,
      e.clientY - rect.top,
      performance.now()
    );
  };

  const handleFramePointerLeave = () => {
    fluidEngineRef.current?.clearPointer();
  };

  useEffect(() => {
    return rawProgress.on('change', (v) => {
      onThemeChange(v > 0.06);
      if (v > 0.14) {
        fluidEngineRef.current?.reset();
        setHudState((prev) =>
          prev.strength === 0 ? prev : { strength: 0, variant: 'both' }
        );
      }
    });
  }, [rawProgress, onThemeChange]);

  const frameInset = useTransform(
    p,
    [0, 0.22, 0.56, 0.85, 1],
    [
      'inset(0% 0% 0% 0%)',
      'inset(5% 9% 6% 9%)',
      'inset(18% 34% 18% 34%)',
      'inset(20% 36% 20% 36%)',
      'inset(20% 36% 20% 36%)',
    ]
  );

  const frameFilter = useTransform(
    p,
    [0, 0.18, 0.55, 0.82],
    [
      'brightness(1) saturate(1)',
      'brightness(0.95) saturate(0.95)',
      'brightness(0.76) saturate(0.75)',
      'brightness(0.56) saturate(0.55)',
    ]
  );

  const portraitScale = useTransform(p, [0, 0.56, 0.88], [1, 0.72, 0.66]);
  const portraitY = useTransform(p, [0, 0.56, 1], ['0%', '2%', '2%']);
  const groupLiftY = useTransform(p, [0.8, 1], ['0vh', '-42vh']);
  const heroOverlayOpacity = useTransform(p, [0, 0.14], [1, 0]);
  const microLabelOpacity = useTransform(p, [0.46, 0.62, 0.86, 0.98], [0, 1, 1, 0]);

  // Scroll-scrubbed "Play." italic serif signature + sweeping curved underline (replaces zigzag scribble)
  const sigOpacity = useTransform(p, [0.32, 0.4, 0.95, 1], [0, 1, 1, 0]);
  const sigClip = useTransform(
    p,
    [0.34, 0.68],
    ['inset(-15% 100% -25% -6%)', 'inset(-15% -6% -25% -6%)']
  );
  const sigScale = useTransform(p, [0.34, 0.72], [0.92, 1.02]);
  const sigY = useTransform(p, [0.34, 0.72], [18, 0]);
  const sigLinePath = useTransform(p, [0.5, 0.82], [0, 1]);
  const sigLineOp = useTransform(p, [0.495, 0.515], [0, 1]);

  return (
    <section
      ref={stageRef}
      className={`relative bg-[#282C20] ${prefersReduced ? 'h-[100svh]' : 'h-[340vh]'}`}
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#282C20]">
        <TopographicBackdrop tone="dark" />

        {/* Dual-row scrolling marquee revealed behind shrinking cream hero */}
        <VelocityTrack
          maxSkew={3.0}
          className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-2 overflow-hidden select-none"
        >
          <div className="ln-marquee-left items-baseline gap-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={`top-${i}`}
                className="whitespace-nowrap font-ln-serif text-[14vw] italic leading-[0.88] text-[#5EC97D]/70 sm:text-[9.5vw]"
              >
                Book a turf &middot; Call the squad &middot;
              </span>
            ))}
          </div>
          <div className="ln-marquee-right items-baseline gap-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={`bot-${i}`}
                className="whitespace-nowrap font-ln-display text-[13vw] font-extrabold leading-[0.88] text-[#F4F4ED] sm:text-[8.8vw]"
              >
                SCENE ON HAI &middot; PLAY EVERY NIGHT &middot;
              </span>
            ))}
          </div>
        </VelocityTrack>

        {/* Micro centered header */}
        <motion.div
          style={prefersReduced ? { opacity: 0 } : { opacity: microLabelOpacity }}
          className="pointer-events-none absolute left-1/2 top-20 z-20 -translate-x-1/2 text-center"
        >
          <span className="block text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#B4B8A5]">
            MESSAGE FROM PLAYIFY
          </span>
          <span className="mx-auto mt-2 block h-4 w-px bg-[#DDE1D2]/35" />
        </motion.div>

        {/* Shrinking hero frame + live morphing contours + mesh & carbon helmet reveal */}
        <motion.div
          style={prefersReduced ? undefined : { y: groupLiftY }}
          className="absolute inset-0 z-10"
        >
          <motion.div
            ref={frameRef}
            onPointerMove={handleFramePointerMove}
            onPointerLeave={handleFramePointerLeave}
            style={
              prefersReduced
                ? undefined
                : { clipPath: frameInset, filter: frameFilter }
            }
            className="relative flex h-full w-full items-end justify-center overflow-hidden bg-[#F6F6F1] text-[#282C20]"
          >
            {/* Unified 60fps contours + two-layer vellum metaball trails + mesh/carbon helmet compositor */}
            <LiveContourField
              tone="light"
              engineRef={fluidEngineRef}
              revealCanvasRef={revealCanvasRef}
              portraitBoxRef={portraitBoxRef}
              revealImageSrc={withBasePath('/images/hero-base-reveal.webp')}
              meshImageSrc={withBasePath('/images/hero-helmet-mesh.webp')}
              scrollProgressGetter={getScrollProgress}
              onHudUpdate={setHudState}
            />

            <h1 className="sr-only">Playify — Book. Play. Flex.</h1>

            {/* Exact 1:1 locked portrait stage for base.webp + editorial cricket reticle */}
            <motion.div
              ref={portraitBoxRef}
              style={
                prefersReduced
                  ? undefined
                  : { scale: portraitScale, y: portraitY, transformOrigin: '50% 60%' }
              }
              className="relative aspect-square w-[min(98vw,86svh)] self-end"
            >
              <motion.div
                style={prefersReduced ? undefined : { opacity: heroOverlayOpacity }}
                className="pointer-events-none absolute inset-0 z-0"
              >
                <CricketRevealHUD
                  strength={hudState.strength}
                  variant={hudState.variant}
                />
              </motion.div>

              <img
                src={withBasePath('/images/hero-base.webp')}
                alt="Playify athlete mascot"
                className="relative z-10 h-full w-full object-contain object-bottom select-none"
              />
            </motion.div>

            {/* Foreground canvas: ambient breathing 3D mesh helmet + Layer-B mesh halo + Layer-A solid helmet */}
            <canvas
              ref={revealCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            />

            {/* Viewport-edge hairline editorial cricket stats */}
            <motion.div
              style={prefersReduced ? undefined : { opacity: heroOverlayOpacity }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              <CricketScoreCards strength={hudState.strength} />
            </motion.div>
          </motion.div>

          {/* Scroll-scrubbed giant "Play." italic serif signature with sweeping underline */}
          {!prefersReduced && (
            <motion.div
              style={{ opacity: sigOpacity }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
              aria-hidden="true"
            >
              <motion.div
                style={{ scale: sigScale, y: sigY, rotate: -6 }}
                className="inline-flex flex-col items-center select-none drop-shadow-[0_12px_30px_rgba(17,17,18,0.45)]"
              >
                <motion.span
                  style={{ clipPath: sigClip }}
                  className="block whitespace-nowrap px-4 font-ln-serif text-[7.5rem] italic leading-[0.88] tracking-[-0.04em] text-[#1DB954] sm:text-[11rem] lg:text-[14rem]"
                >
                  Play.
                </motion.span>
                <svg viewBox="0 0 400 28" fill="none" className="-mt-1 w-[70%] max-w-[360px] -translate-x-2 overflow-visible">
                  <motion.path
                    d="M14 20 C118 8, 250 5, 368 12"
                    stroke="#1DB954"
                    strokeWidth="6"
                    strokeLinecap="round"
                    style={{ pathLength: sigLinePath, opacity: sigLineOp }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
