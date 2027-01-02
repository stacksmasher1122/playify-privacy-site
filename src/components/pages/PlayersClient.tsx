'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronDown, Trophy } from 'lucide-react';
import {
  BrushAccentWord,
  LaurelCrest,
  PlayifySignature,
} from '@/components/brand/LandoMarks';
import { LiveContourField } from '@/components/home/LiveContourField';
import {
  BlockReveal,
  ImageReveal,
  Reveal,
  RollText,
  SplitLineReveal,
} from '@/components/motion/MotionPrimitives';
import { SportsHallOfPlay } from '@/components/shared/SportsHallOfPlay';
import { SocialsFanDeck } from '@/components/shared/SocialsFanDeck';
import { withBasePath } from '@/lib/paths';

const MATCH_RESULTS = [
  {
    id: 'r1',
    series: 'BOX CRICKET',
    arena: 'Forza Arena 3.0',
    when: 'SAT · 09 PM',
    place: '1ST',
    score: '107/1',
    note: 'Won by 14 runs with two overs to spare under emerald LED trusses.',
  },
  {
    id: 'r2',
    series: '5V5 FOOTBALL',
    arena: 'Skyline Rooftop',
    when: 'FRI · 08 PM',
    place: '1ST',
    score: '6 — 3',
    note: 'Rain-soaked rooftop thriller — hat-trick inside the final 10 minutes.',
  },
  {
    id: 'r3',
    series: 'BADMINTON',
    arena: 'Conquer Courts',
    when: 'WED · 07 PM',
    place: '1ST',
    score: '21 — 16',
    note: 'Clean doubles sweep on BWF cushioned synthetic mats.',
  },
  {
    id: 'r4',
    series: 'PICKLEBALL',
    arena: 'Glasshouse Club',
    when: 'SUN · 06 PM',
    place: '2ND',
    score: '11 — 9',
    note: 'Deciding rally on Court 02 against weekend ladder leaders.',
  },
  {
    id: 'r5',
    series: 'NIGHT CUP',
    arena: 'Elite Complex',
    when: 'NOV · FINAL',
    place: '1ST',
    score: 'CHAMPION',
    note: 'Unbeaten 5-match knockout run verified ball-by-ball on Playify.',
  },
];

const JOURNEY_MILESTONES = [
  { label: 'FIRST SLOT BOOKED', meta: 'STEP 01', champ: false },
  { label: 'SQUAD CREATED', meta: 'STEP 02', champ: false },
  { label: 'QR GATE CHECK-IN', meta: 'STEP 03', champ: true },
  { label: 'FIRST FIFTY', meta: 'STEP 04', champ: true },
  { label: '5V5 WIN STREAK', meta: 'STEP 05', champ: false },
  { label: 'TOP 10 RANKING', meta: 'STEP 06', champ: true },
  { label: 'KNOCKOUT TROPHY', meta: 'STEP 07', champ: true },
  { label: 'CLUB CAPTAIN', meta: 'STEP 08', champ: true },
];

const GALLERY_STRIP = [
  { id: 'g1', label: 'NIGHT INNINGS', meta: '107/1', image: '/images/batter-night.webp', mono: true },
  { id: 'g2', label: '5V5 RAIN CLASH', meta: '6 — 3', image: '/images/football-action.webp', mono: false },
  { id: 'g3', label: 'GLASS COURTS', meta: 'SET 3', image: '/images/multisport-courts.webp', mono: true },
  { id: 'g4', label: 'CUP FINALS', meta: 'CHAMPION', image: '/images/squad-celebration.webp', mono: false, trophy: true },
  { id: 'g5', label: 'QR GATE', meta: '1-SCAN', image: '/images/qr-gate.webp', mono: true },
];

function usePrimeKickoffCountdown() {
  const [parts, setParts] = useState({
    h: '--',
    m: '--',
    s: '--',
    label: 'PRIME 7:00 PM KICKOFF',
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const target = new Date(now);
      target.setHours(19, 0, 0, 0);
      let label = 'TONIGHT · 7:00 PM KICKOFF';
      if (now >= target) {
        target.setDate(target.getDate() + 1);
        label = 'TOMORROW · 7:00 PM KICKOFF';
      }
      const diff = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
      setParts({
        h: String(Math.floor(diff / 3600)).padStart(2, '0'),
        m: String(Math.floor((diff % 3600) / 60)).padStart(2, '0'),
        s: String(diff % 60).padStart(2, '0'),
        label,
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return parts;
}

/**
 * landonorris.com/on-track mirror for Playify Players (#111112 matte black end-to-end)
 * with auto-moving ambient contours, block/image reveals, and curtain-rise arena photo bridge.
 */
export function PlayersClient() {
  const prefersReduced = useReducedMotion();
  const countdown = usePrimeKickoffCountdown();
  const [openResult, setOpenResult] = useState<string | null>(null);

  const statZoomRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawStatP } = useScroll({
    target: statZoomRef,
    offset: ['start start', 'end end'],
  });
  const statP = useSpring(rawStatP, { stiffness: 100, damping: 24, restDelta: 0.001 });
  const bigNumScale = useTransform(statP, [0, 0.72], [2.4, 1]);
  const bigNumY = useTransform(statP, [0, 0.72], ['12vh', '0vh']);
  const statDetailsOpacity = useTransform(statP, [0.45, 0.78], [0, 1]);

  const trackRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawTrackP } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const trackP = useSpring(rawTrackP, { stiffness: 95, damping: 22, restDelta: 0.001 });
  const trackX = useTransform(trackP, [0, 1], ['2%', '-48%']);

  const bridgeRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawBridgeP } = useScroll({
    target: bridgeRef,
    offset: ['start end', 'end start'],
  });
  const bridgeP = useSpring(rawBridgeP, { stiffness: 100, damping: 24, restDelta: 0.001 });
  const bridgeImgY = useTransform(bridgeP, [0, 1], ['-8%', '8%']);
  const bridgeScale = useTransform(bridgeP, [0, 0.5, 1], [1.08, 1.02, 1.0]);

  return (
    <div className="bg-[#111112] text-[#F4F4ED]">
      {/* 1. HERO */}
      <section
        data-nav-theme="light"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#111112] px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10"
      >
        <LiveContourField mode="ambient" tone="dark" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-b border-[#F4F4ED]/12 pb-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B4B8A5] sm:text-[11px]">
          <BlockReveal color="green" inline>PLAYIFY APP</BlockReveal>
          <BlockReveal color="soft" delay={0.08} inline>8+ SPORTS &middot; NIGHT TURFS</BlockReveal>
          <BlockReveal color="green" delay={0.14} inline>
            <span className="text-[#1DB954]">ANDROID &amp; IOS</span>
          </BlockReveal>
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] py-10">
          <div className="relative">
            <BrushAccentWord
              word="PLAY"
              color="#1DB954"
              className="absolute -left-2 -top-12 sm:-left-4 sm:-top-16 lg:-top-20"
            />
            <SplitLineReveal immediate delay={0.08}>
              <h1 className="relative font-ln-display text-[17.5vw] font-black leading-[0.8] tracking-[-0.045em] text-[#F4F4ED] sm:text-[13.5vw] lg:text-[12.5rem]">
                PLAYERS
              </h1>
            </SplitLineReveal>
          </div>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="relative flex justify-start lg:col-span-4">
              <img
                src={withBasePath('/images/footer-helmet-dark.webp')}
                alt="Carbon cricket helmet"
                className="w-48 object-contain brightness-95 contrast-110 select-none sm:w-64 lg:w-72"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 46% 52% at 50% 48%, black 58%, transparent 86%)',
                  maskImage:
                    'radial-gradient(ellipse 46% 52% at 50% 48%, black 58%, transparent 86%)',
                }}
              />
            </div>

            <div className="space-y-8 lg:col-span-8">
              <p className="max-w-2xl font-ln-serif text-[2rem] italic leading-[1.06] text-[#DDE1D2] sm:text-[2.7rem]">
                <BlockReveal color="green" inline>
                  Instant slots, floodlit nights, and{' '}
                  <span className="text-[#5EC97D]">every ball permanently recorded</span>
                </BlockReveal>{' '}
                — built strictly for players who live for matchday.
              </p>

              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'ellipse(100% 0% at 50% 0%)', opacity: 0.2 }
                }
                animate={{ clipPath: 'ellipse(120% 140% at 50% 0%)', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.65, 0.05, 0, 1] }}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="chamfer-pill-clip bg-[#2B2F26] p-[1px] transition-colors hover:bg-[#1DB954]">
                  <div className="chamfer-pill-clip flex items-center justify-between gap-4 bg-[#181A16] px-6 py-5">
                    <div>
                      <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#B4B8A5]">
                        LAST MATCH
                      </span>
                      <span className="mt-1 block font-ln-display text-2xl font-extrabold text-[#F4F4ED]">
                        BOX CRICKET
                      </span>
                    </div>
                    <span className="shrink-0 font-ln-serif text-2xl italic text-[#1DB954]">
                      107/1
                    </span>
                  </div>
                </div>

                <div className="chamfer-pill-clip bg-[#2B2F26] p-[1px] transition-colors hover:bg-[#1DB954]">
                  <div className="chamfer-pill-clip flex items-center justify-between gap-4 bg-[#181A16] px-6 py-5">
                    <div>
                      <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#B4B8A5]">
                        NEXT SLOT
                      </span>
                      <span className="mt-1 block font-ln-display text-2xl font-extrabold text-[#F4F4ED]">
                        5V5 FOOTBALL
                      </span>
                    </div>
                    <span className="shrink-0 font-ln-serif text-2xl italic text-[#1DB954]">
                      07:00 PM
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT STATEMENT */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-[#111112] px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-12"
      >
        <LiveContourField mode="ambient" tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1220px]">
          <Reveal>
            <LaurelCrest subtitle="MATCHDAY OS" className="text-[#DDE1D2]" />
          </Reveal>
          <h2 className="mx-auto mt-10 font-ln-display text-[2.4rem] font-extrabold leading-[0.94] tracking-[-0.025em] text-[#DDE1D2] sm:text-[4.5rem] lg:text-[5.6rem]">
            <BlockReveal color="green" inline>
              ZERO{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#5EC97D]">
                calls,
              </span>{' '}
              INSTANT{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#5EC97D]">
                kickoffs.
              </span>
            </BlockReveal>{' '}
            <BlockReveal color="soft" delay={0.14} inline>
              EVERY OVER, GOAL, AND{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#5EC97D]">
                trophy
              </span>{' '}
              ON RECORD.
            </BlockReveal>
          </h2>
        </div>
      </section>

      {/* 3. PINNED MONUMENTAL "08" STAT ZOOM */}
      <section
        ref={statZoomRef}
        data-nav-theme="light"
        className={`relative bg-[#111112] ${prefersReduced ? 'py-24' : 'hidden md:block md:h-[190vh]'}`}
      >
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden bg-[#111112] px-8">
          <LiveContourField mode="ambient" tone="dark" />
          <motion.div
            style={prefersReduced ? undefined : { scale: bigNumScale, y: bigNumY }}
            className="relative z-10 text-center"
          >
            <span className="block font-ln-display text-[13rem] font-black leading-[0.8] tabular-nums tracking-[-0.05em] text-[#DDE1D2] lg:text-[18rem]">
              08
            </span>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { opacity: statDetailsOpacity }}
            className="relative z-10 mt-8 w-full max-w-[1160px]"
          >
            <div className="text-center">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1DB954]">
                SPORTS LIVE ACROSS ARENAS
              </span>
            </div>

            <div className="mt-10 grid grid-cols-3 divide-x divide-[#3B3C38] border-y border-[#3B3C38] py-8 text-center">
              <div>
                <span className="block font-ln-display text-5xl font-black tabular-nums text-[#F4F4ED]">
                  01
                </span>
                <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4B8A5]">
                  TAP BOOKING
                </span>
              </div>
              <div>
                <span className="block font-ln-display text-5xl font-black tabular-nums text-[#1DB954]">
                  24/7
                </span>
                <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4B8A5]">
                  LIVE SLOTS
                </span>
              </div>
              <div>
                <span className="block font-ln-display text-5xl font-black tabular-nums text-[#F4F4ED]">
                  100<sup className="text-2xl text-[#5EC97D]">%</sup>
                </span>
                <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4B8A5]">
                  SCORES ON RECORD
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section data-nav-theme="light" className="border-y border-[#3B3C38] px-5 py-16 text-center md:hidden">
        <span className="block font-ln-display text-[6rem] font-black leading-none text-[#DDE1D2]">
          08
        </span>
        <span className="mt-2 block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1DB954]">
          SPORTS LIVE ACROSS ARENAS
        </span>
      </section>

      {/* 4. FULL-BLEED INTERACTIVE RESULTS TABLE */}
      <section data-nav-theme="light" className="relative overflow-hidden bg-[#111112] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 pb-8 sm:px-8 lg:px-10">
          <SplitLineReveal>
            <h2 className="font-ln-display text-[2.8rem] font-extrabold leading-[0.86] sm:text-[4.2rem]">
              RECENT
            </h2>
          </SplitLineReveal>
          <SplitLineReveal delay={0.08}>
            <span className="block font-ln-serif text-[3.1rem] italic leading-[0.9] text-[#5EC97D] sm:text-[4.6rem]">
              results
            </span>
          </SplitLineReveal>
        </div>

        <div className="w-full border-t border-[#3B3C38]">
          {MATCH_RESULTS.map((row) => {
            const isOpen = openResult === row.id;
            return (
              <div
                key={row.id}
                className={`border-b transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#1DB954] bg-[#1DB954] text-[#111112]'
                    : 'border-[#3B3C38] text-[#F4F4ED] hover:border-[#1DB954] hover:bg-[#1DB954] hover:text-[#111112]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenResult(isOpen ? null : row.id)}
                  className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-5 py-6 text-left sm:px-8 lg:px-10"
                >
                  <span className="col-span-4 text-[10px] font-extrabold uppercase tracking-[0.12em] opacity-70 sm:col-span-2 sm:tracking-[0.14em]">
                    {row.series}
                  </span>
                  <span className="col-span-5 font-ln-display text-lg font-extrabold uppercase sm:col-span-4 sm:text-2xl">
                    <RollText>{row.arena}</RollText>
                  </span>
                  <span className="hidden text-[11px] font-bold uppercase tracking-[0.1em] opacity-70 sm:col-span-2 sm:block">
                    {row.when}
                  </span>
                  <span className="hidden items-center gap-2 font-ln-display text-lg font-extrabold sm:col-span-2 sm:inline-flex">
                    <Trophy
                      className={`h-4 w-4 transition-colors ${
                        isOpen
                          ? 'text-[#111112]'
                          : 'text-[#1DB954] group-hover:text-[#111112]'
                      }`}
                    />
                    <span>{row.place}</span>
                  </span>
                  <span className="col-span-3 flex items-center justify-end gap-1.5 font-ln-serif text-base italic sm:col-span-2 sm:gap-2 sm:text-xl">
                    <span>{row.score}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.65, 0.05, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-sm font-semibold text-[#111112]/85 sm:px-8 lg:px-10">
                        {row.note}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TIGHT DARK HORIZONTAL GALLERY (auto-moving non-interactive contours + text/image reveals) */}
      <section ref={trackRef} data-nav-theme="light" className="relative hidden md:block md:h-[150vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-[#111112]">
          <LiveContourField mode="ambient" tone="dark" />
          <motion.div
            style={prefersReduced ? undefined : { x: trackX }}
            className="relative z-10 flex items-center gap-12 px-[8vw]"
          >
            <div className="w-[340px] shrink-0">
              <p className="font-ln-serif text-[2.4rem] italic leading-[1.06] text-[#F4F4ED]">
                <BlockReveal color="green">
                  Every late-night chase, captured under the trusses.
                </BlockReveal>
              </p>
              <PlayifySignature color="#1DB954" className="mt-6 w-32" />
            </div>
            {GALLERY_STRIP.map((item, idx) => {
              const imgEl = (
                <img
                  src={withBasePath(item.image)}
                  alt={item.label}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.mono ? 'grayscale contrast-115 group-hover:grayscale-0' : ''
                  }`}
                />
              );
              return (
                <figure key={item.id} className="group w-[360px] shrink-0">
                  <figcaption className="mb-2.5 flex justify-between text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#B4B8A5]">
                    <BlockReveal color="green" delay={idx * 0.05} inline>{item.label}</BlockReveal>
                    <BlockReveal color="soft" delay={idx * 0.05 + 0.06} inline>
                      <span className="text-[#1DB954]">{item.meta}</span>
                    </BlockReveal>
                  </figcaption>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#181A16]">
                    {idx === 0 || idx === 3 ? (
                      <ImageReveal color="green" className="h-full w-full">
                        {imgEl}
                      </ImageReveal>
                    ) : (
                      imgEl
                    )}
                    {item.trophy && (
                      <span className="absolute bottom-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-[6px] border border-[#F4F4ED]/35 bg-black/75 px-2.5 py-1 text-xs font-extrabold text-[#F4F4ED]">
                        <span>1</span>
                        <Trophy className="h-3.5 w-3.5 text-[#1DB954]" />
                      </span>
                    )}
                  </div>
                </figure>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 6. ASYMMETRIC SPLIT MILESTONE GRID */}
      <section data-nav-theme="light" className="relative overflow-hidden bg-[#111112] px-5 py-24 sm:px-8 lg:px-10">
        <LiveContourField mode="ambient" tone="dark" />
        <div className="relative z-10 mx-auto grid max-w-[1400px] items-start gap-12 lg:grid-cols-12">
          <ImageReveal
            color="green"
            direction="vertical"
            className="aspect-[3/4] bg-[#181A16] lg:col-span-4"
          >
            <img
              src={withBasePath('/images/football-action.webp')}
              alt="Night match milestone action"
              className="h-full w-full object-cover object-top"
            />
          </ImageReveal>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:col-span-8">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <Reveal key={m.label} delay={(idx % 4) * 0.06} className="border-t border-[#3B3C38] pt-6">
                <LaurelCrest
                  subtitle={m.meta}
                  className={m.champ ? 'text-[#1DB954]' : 'text-[#73766B]'}
                />
                <h3 className="mt-4 font-ln-display text-xl font-extrabold text-[#F4F4ED] sm:text-2xl">
                  <BlockReveal color={m.champ ? 'green' : 'dark'} delay={idx * 0.04}>
                    {m.label}
                  </BlockReveal>
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 + 8 CURTAIN STACK: Countdown banner stays pinned while arena photo rises smoothly UP over it */}
      <div className="relative">
        <section
          data-nav-theme="light"
          className="sticky top-0 z-0 flex min-h-[78svh] flex-col justify-center overflow-hidden border-y border-[#3B3C38] bg-[#111112] px-5 py-28 text-center sm:px-8"
        >
          <LiveContourField mode="ambient" tone="dark" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 select-none font-ln-serif text-[16vw] italic leading-none text-[#1DB954]/22 sm:text-[11rem]"
          >
            Match Day
          </span>
          <div className="relative z-10">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#B4B8A5]">
              <BlockReveal color="green" inline>
                {countdown.label}
              </BlockReveal>
            </span>
            <div className="mx-auto mt-8 flex max-w-4xl items-baseline justify-center gap-4 sm:gap-10">
              {[
                { v: countdown.h, u: 'H' },
                { v: countdown.m, u: 'M' },
                { v: countdown.s, u: 'S' },
              ].map((item, i) => (
                <React.Fragment key={item.u}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-ln-display text-[4.5rem] font-black leading-none tabular-nums tracking-[-0.04em] text-[#DDE1D2] sm:text-[9rem]">
                      {item.v}
                    </span>
                    <span className="font-ln-display text-2xl font-bold text-[#535450] sm:text-4xl">
                      {item.u}
                    </span>
                  </div>
                  {i < 2 && <span className="text-3xl text-[#3B3C38] sm:text-5xl">/</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* FULL-BLEED ARENA PHOTO BRIDGE — rises smoothly UP over pinned countdown banner */}
        <section
          ref={bridgeRef}
          data-nav-theme="light"
          className="relative z-10 h-[76vh] min-h-[440px] overflow-hidden bg-[#111112] shadow-[0_-24px_60px_rgba(0,0,0,0.5)] sm:h-[82vh]"
        >
          <motion.img
            src={withBasePath('/images/turf-arena.webp')}
            alt="Playify partner floodlit rooftop turf arena"
            style={prefersReduced ? undefined : { y: bridgeImgY, scale: bridgeScale }}
            className="h-[118%] w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-[#111112]"
          />
          <div className="absolute bottom-8 left-5 z-10 sm:left-10">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1DB954]">
              <BlockReveal color="green" inline>
                NIGHT ARENA
              </BlockReveal>
            </span>
            <SplitLineReveal delay={0.08}>
              <p className="mt-1 font-ln-serif text-3xl italic text-[#F4F4ED] sm:text-4xl">
                Under the midnight floodlights.
              </p>
            </SplitLineReveal>
          </div>
        </section>
      </div>

      {/* 9. SPORTS HALL OF PLAY (matched B&W cutouts -> full-color arenas) -> DARK SOCIALS */}
      <SportsHallOfPlay
        showArcToCream={false}
        showCta
        ctaText="Run a turf or multi-sport arena? Switch to the venue side."
        ctaLabel="EXPLORE PARTNERS"
        ctaHref="/partners/"
      />

      <SocialsFanDeck tone="dark" />
    </div>
  );
}
