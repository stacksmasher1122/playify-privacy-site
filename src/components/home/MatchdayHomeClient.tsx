'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  Flame,
  Footprints,
  Hand,
  MapPin,
  QrCode,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { BrandLockup, CollabWordmark } from '@/components/brand/PlayifyLogo';
import {
  ColoredInstagramIcon,
  ColoredLinkedInIcon,
  ColoredYouTubeIcon,
} from '@/components/brand/SocialIcons';
import { HeroDotMatrix } from '@/components/home/HeroDotMatrix';
import { Reveal, SportsTicker } from '@/components/motion/MotionPrimitives';
import { SAMPLE_SLOTS_INITIAL } from '@/data/playifyData';
import { StoreDownloadSection } from '@/components/store/StoreDownloadSection';
import { SkeletonBox } from '@/components/ui/Skeletons';

const OverHistogramChart = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.OverHistogramChart),
  { loading: () => <SkeletonBox className="h-[108px] w-full rounded-2xl" /> }
);
const DonutPieChart = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.DonutPieChart),
  { loading: () => <SkeletonBox className="h-24 w-24 rounded-full" /> }
);
const PentagonRadarChart = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.PentagonRadarChart),
  { loading: () => <SkeletonBox className="h-[248px] w-full rounded-[26px]" /> }
);
const RevenueCurveChart = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.RevenueCurveChart),
  { loading: () => <SkeletonBox className="h-[235px] w-full rounded-2xl" /> }
);
const VerticalBarHistogram = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.VerticalBarHistogram),
  { loading: () => <SkeletonBox className="h-24 w-full rounded-xl" /> }
);
const HorizontalBarsChart = dynamic(
  () => import('@/components/charts/ShowcaseCharts').then((m) => m.HorizontalBarsChart),
  { loading: () => <SkeletonBox className="h-24 w-full rounded-xl" /> }
);

type Side = 'p' | 'o';
type HelperStatus = 'Present' | 'Late' | 'Absent';

interface HelperItem {
  id: string;
  name: string;
  role: string;
  status: HelperStatus;
}

const INITIAL_HELPERS: HelperItem[] = [
  { id: 'h1', name: 'Anand', role: 'Groundskeeper', status: 'Present' },
  { id: 'h2', name: 'Mohan', role: 'Manager', status: 'Present' },
  { id: 'h3', name: 'Asha', role: 'Receptionist', status: 'Late' },
];

interface ScoreOutcome {
  runs: number;
  msg: string;
  icon: 'run' | 'two' | 'four' | 'six';
}

const OUTCOMES: ScoreOutcome[] = [
  { runs: 1, msg: 'Quick single', icon: 'run' },
  { runs: 2, msg: 'Two more', icon: 'two' },
  { runs: 4, msg: 'FOUR! Cracking drive', icon: 'four' },
  { runs: 6, msg: 'SIX! Gayi ball', icon: 'six' },
];

const PLAYER_RADAR_PRESETS = [
  {
    id: 'allrounder',
    label: 'All-Rounder',
    axes: [
      { label: 'Power', value: 84 },
      { label: 'Strike', value: 92 },
      { label: 'Squad', value: 78 },
      { label: 'Fair Play', value: 95 },
      { label: 'XP Climb', value: 81 },
    ],
  },
  {
    id: 'hitter',
    label: 'Power Hitter',
    axes: [
      { label: 'Power', value: 96 },
      { label: 'Strike', value: 94 },
      { label: 'Squad', value: 72 },
      { label: 'Fair Play', value: 88 },
      { label: 'XP Climb', value: 90 },
    ],
  },
];

const VENUE_RADAR_PRESETS = [
  {
    id: 'peak',
    label: 'Weekend Peak',
    axes: [
      { label: 'Occupancy', value: 91 },
      { label: 'Peak Yield', value: 94 },
      { label: 'QR Speed', value: 96 },
      { label: 'Staff Sync', value: 85 },
      { label: 'Rating', value: 92 },
    ],
  },
  {
    id: 'weekday',
    label: 'Weekday Flow',
    axes: [
      { label: 'Occupancy', value: 72 },
      { label: 'Peak Yield', value: 82 },
      { label: 'QR Speed', value: 95 },
      { label: 'Staff Sync', value: 89 },
      { label: 'Rating', value: 92 },
    ],
  },
];

export function MatchdayHomeClient() {
  const prefersReduced = useReducedMotion();
  const [side, setSide] = useState<Side>('p');

  // Interactive Smash Scoreboard State
  const [runs, setRuns] = useState(42);
  const [lastOutcome, setLastOutcome] = useState<ScoreOutcome | null>(null);
  const [balls, setBalls] = useState<number[]>([4, 2, 2, 6, 6, 2]);
  const [popKey, setPopKey] = useState(0);

  // Interactive Venue Sample Slot & Helper State
  const [slots, setSlots] = useState(SAMPLE_SLOTS_INITIAL);
  const [helpers, setHelpers] = useState<HelperItem[]>(INITIAL_HELPERS);

  const handleSmash = () => {
    const pick = OUTCOMES[Math.floor(Math.random() * OUTCOMES.length)];
    setRuns((r) => r + pick.runs);
    setLastOutcome(pick);
    setPopKey((k) => k + 1);
    setBalls((prev) => [...prev, pick.runs].slice(-6));
  };

  const toggleSampleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, booked: !s.booked } : s))
    );
  };

  const setHelperStatus = (id: string, status: HelperStatus) => {
    setHelpers((prev) => prev.map((h) => (h.id === id ? { ...h, status } : h)));
  };

  const bookedCount = slots.filter((s) => s.booked).length;
  const presentHelpersCount = helpers.filter((h) => h.status === 'Present').length;
  const lateHelpersCount = helpers.filter((h) => h.status === 'Late').length;

  return (
    <>
      {/* TOP BAR — Non-sticky: seen ONLY at the very top, vanishes naturally on scroll down */}
      <div className="border-b border-white/10 bg-black">
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
          <div className="justify-self-start">
            <BrandLockup />
          </div>

          <div className="justify-self-center text-center">
            <CollabWordmark />
          </div>

          <div className="flex items-center justify-self-end gap-1.5 sm:gap-3">
            <a
              href="https://www.instagram.com/playify.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Playify Instagram"
              title="Playify Instagram"
              className="group inline-flex h-7 w-7 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110 sm:h-8 sm:w-8"
            >
              <ColoredInstagramIcon className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" greyUntilHover />
            </a>
            <a
              href="https://youtube.com/@playify-official?si=V410zxejjGRt6DRp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Playify YouTube"
              title="Playify YouTube"
              className="group inline-flex h-7 w-7 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110 sm:h-8 sm:w-8"
            >
              <ColoredYouTubeIcon className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" greyUntilHover />
            </a>
            <a
              href="https://www.linkedin.com/company/yugora-ventures-technologies"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yugora LinkedIn"
              title="Yugora LinkedIn"
              className="group inline-flex h-7 w-7 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110 sm:h-8 sm:w-8"
            >
              <ColoredLinkedInIcon className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" greyUntilHover />
            </a>
          </div>
        </div>
      </div>

      {/* HERO — Electric Green Matchday Poster with Live Variable White Dot Matrix */}
      <header className="relative overflow-hidden bg-[#1DB954] text-black">
        <HeroDotMatrix />
        <div className="relative z-10 mx-auto max-w-[920px] px-5 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-14">
          <Reveal delay={0.06} y={18}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={side}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="my-4 -rotate-3 font-poster text-[4.4rem] leading-[0.94] text-black sm:my-6 sm:text-[7.4rem] md:text-[9.2rem]"
              >
                {side === 'p' ? (
                  <>
                    Game
                    <br />
                    on hai!
                  </>
                ) : (
                  <>
                    Venue
                    <br />
                    set hai!
                  </>
                )}
              </motion.h1>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.12} y={14}>
            <p className="text-lg font-bold tracking-tight text-black sm:text-2xl">
              Venue book karo, squad bulao, khel shuru.
            </p>
          </Reveal>

          {/* I play / I own a venue Tactile Toggle Buttons */}
          <Reveal delay={0.18} y={12}>
            <div
              role="group"
              aria-label="Choose Player or Venue Owner view"
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                aria-pressed={side === 'p'}
                onClick={() => setSide('p')}
                className={`poster-btn rounded-[14px] px-5 py-3 text-base font-bold ${
                  side === 'p' ? 'bg-black text-[#1DB954]' : 'bg-white text-black'
                }`}
              >
                I play
              </button>
              <button
                type="button"
                aria-pressed={side === 'o'}
                onClick={() => setSide('o')}
                className={`poster-btn rounded-[14px] px-5 py-3 text-base font-bold ${
                  side === 'o' ? 'bg-black text-[#1DB954]' : 'bg-white text-black'
                }`}
              >
                I own a venue
              </button>
            </div>
          </Reveal>
        </div>
      </header>

      {/* DIAGONAL SPORTS TICKER */}
      <SportsTicker
        items={
          side === 'p'
            ? ['BOOK', 'PLAY', 'FLEX', 'REPEAT']
            : ['MORE BOOKINGS', 'LESS CALLS']
        }
        variant="white"
        tilted
      />

      {/* DYNAMIC BOTTOM CONTENT DRIVEN BY "I play" / "I own a venue" */}
      <div className="mx-auto max-w-[920px] px-5 pt-10 pb-16 sm:px-6">
        <AnimatePresence mode="wait">
          {side === 'p' ? (
            <motion.section
              key="player-view"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              aria-label="Playify for Players"
            >
              {/* Signature Interactive Card: Tilted Phone Scoreboard + Live Over Histogram */}
              <div className="my-10 grid items-center gap-8 md:grid-cols-12">
                <div className="flex justify-center md:col-span-6">
                  <div className="relative w-[275px] rotate-[5deg] rounded-[40px] border-[8px] border-[#222222] bg-[#121212] px-4 py-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                    <span className="absolute -right-7 -top-5 inline-flex rotate-[14deg] items-center gap-1.5 rounded-full border-2 border-black bg-white px-3.5 py-1.5 text-xs font-extrabold text-black shadow-[3px_3px_0_#000]">
                      tap it
                      <Hand className="h-3.5 w-3.5 text-[#1DB954]" />
                    </span>

                    <p className="flex min-h-[24px] items-center justify-center gap-1.5 text-sm font-medium text-zinc-300">
                      {lastOutcome ? (
                        <>
                          {lastOutcome.icon === 'run' && (
                            <Footprints className="h-4 w-4 text-[#1DB954]" />
                          )}
                          {lastOutcome.icon === 'two' && (
                            <Zap className="h-4 w-4 text-[#1DB954]" />
                          )}
                          {lastOutcome.icon === 'four' && (
                            <Flame className="h-4 w-4 text-[#1DB954]" />
                          )}
                          {lastOutcome.icon === 'six' && (
                            <Rocket className="h-4 w-4 text-[#1DB954]" />
                          )}
                          <span>{lastOutcome.msg}</span>
                        </>
                      ) : (
                        <span>Gully Kings need runs</span>
                      )}
                    </p>

                    <motion.div
                      key={popKey}
                      initial={prefersReduced ? false : { scale: 1.25 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                      className="mt-1 font-poster text-[5rem] leading-none tabular-nums text-[#1DB954]"
                    >
                      {runs}/1
                    </motion.div>

                    <div className="my-4 flex min-h-[36px] justify-center gap-1.5">
                      {balls.map((b, i) => (
                        <span
                          key={i}
                          className={`grid h-[34px] w-[34px] place-items-center rounded-full text-sm font-bold tabular-nums ${
                            b > 3 ? 'bg-[#1DB954] text-black' : 'bg-[#2a2a2a] text-white'
                          }`}
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleSmash}
                      className="poster-btn inline-flex items-center justify-center gap-2 rounded-[14px] bg-white px-5 py-2.5 text-sm font-extrabold text-black"
                    >
                      <Flame className="h-4 w-4 text-[#1DB954]" />
                      Smash it
                    </button>
                  </div>
                </div>

                {/* Companion Live Over Histogram */}
                <div className="space-y-4 md:col-span-6">
                  <div className="rounded-[26px] border-2 border-white/10 bg-[#141414] p-5">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#1DB954]">
                      Live Match Telemetry
                    </span>
                    <h3 className="mt-1.5 font-poster text-3xl text-white">
                      Every delivery tracked.
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400">
                      Tap Smash it to watch runs update live.
                    </p>
                    <div className="mt-4">
                      <OverHistogramChart balls={balls} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Heading */}
              <Reveal>
                <h2 className="mt-8 mb-5 font-poster text-5xl text-white sm:text-7xl">
                  Your game.
                  <br />
                  <span className="text-[#1DB954]">Your stats.</span>
                </h2>
              </Reveal>

              {/* Bento Grid with Short Explanations + Cohesive Data Visualizations */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* 1. Book a venue + Nearby Venues Rating */}
                <Reveal className="sm:col-span-2">
                  <div className="grid items-center gap-6 rounded-[26px] bg-[#1DB954] p-6 text-black md:grid-cols-12">
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[#1DB954]">
                          <MapPin className="h-5 w-5" />
                        </span>
                        <span className="font-poster text-3xl sm:text-4xl">Book a venue</span>
                      </div>
                      <p className="mt-3 text-base font-bold text-black/85">
                        No more &ldquo;bhai slot hai kya?&rdquo; calls. Instant pitches &amp;
                        courts nearby.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-black/10 p-4 md:col-span-5">
                      <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider">
                        Nearby Venues Rating
                      </span>
                      <HorizontalBarsChart
                        darkOnGreen
                        rows={[
                          { label: 'Forza Arena 3.0', pct: 96, display: '4.8 / 5' },
                          { label: 'Conquer Courts', pct: 94, display: '4.7 / 5' },
                          { label: 'Elite Complex', pct: 98, display: '4.9 / 5' },
                        ]}
                      />
                    </div>
                  </div>
                </Reveal>

                {/* 2. Live score */}
                <Reveal delay={0.04}>
                  <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[#181818] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="font-poster text-3xl">Live score</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1DB954]/15 text-[#1DB954]">
                        <Flame className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300">
                      Every ball, win prob &amp; run rate on record.
                    </p>
                    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-black/45 p-3 text-center">
                      <div>
                        <span className="block text-[10px] font-semibold text-zinc-400">
                          WIN PROB
                        </span>
                        <span className="text-sm font-bold tabular-nums text-[#1DB954]">54%</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold text-zinc-400">
                          PARTNER
                        </span>
                        <span className="text-sm font-bold tabular-nums text-white">27 (10)</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold text-zinc-400">CRR</span>
                        <span className="text-sm font-bold tabular-nums text-[#1DB954]">
                          16.20
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* 3. Squad chat + Community Histogram Bars */}
                <Reveal delay={0.08}>
                  <div className="flex h-full rotate-[1.2deg] flex-col justify-between gap-4 rounded-[26px] bg-white p-6 text-black">
                    <div className="flex items-center justify-between">
                      <span className="font-poster text-3xl">Squad chat</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#1DB954]">
                        <Users className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-black/85">
                      Plans, polls &amp; banter across sport clubs.
                    </p>
                    <div className="rounded-2xl bg-black/5 px-3 py-2">
                      <VerticalBarHistogram
                        darkOnLight
                        bars={[
                          { label: 'Badmin', value: 38, display: '38' },
                          { label: 'Volley', value: 52, display: '52' },
                          { label: 'Footy', value: 96, display: '96' },
                          { label: 'Cricket', value: 148, display: '148' },
                        ]}
                      />
                    </div>
                  </div>
                </Reveal>

                {/* 4. Tourneys */}
                <Reveal delay={0.1}>
                  <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[#181818] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="font-poster text-3xl">Tourneys</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1DB954]/15 text-[#1DB954]">
                        <Trophy className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300">
                      Knockout cups &amp; brackets for your crew.
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
                      <div className="rounded-xl border border-white/10 bg-black/40 p-2">
                        <span className="block text-[10px] font-semibold text-zinc-400">FRI</span>
                        <span className="font-bold">20 NOV</span>
                      </div>
                      <div className="rounded-xl bg-[#1DB954] p-2 text-black">
                        <span className="block text-[10px] font-bold">SAT</span>
                        <span className="font-extrabold">21 NOV</span>
                      </div>
                      <div className="rounded-xl bg-[#1DB954] p-2 text-black">
                        <span className="block text-[10px] font-bold">SUN</span>
                        <span className="font-extrabold">22 NOV</span>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* 5. Flex stats + XP Donut Pie Chart */}
                <Reveal delay={0.14}>
                  <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[#1DB954] p-6 text-black">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="font-poster text-3xl">Flex stats</span>
                        <p className="mt-1.5 text-sm font-bold text-black/85">
                          Proof you carried. Earn XP &amp; rise.
                        </p>
                      </div>
                      <DonutPieChart
                        value={406}
                        max={500}
                        centerText="406"
                        subText="OF 500 XP"
                        darkTrack
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-black/15 pt-3 text-xs font-extrabold tabular-nums">
                      <span>GLOBAL RANK #6</span>
                      <span>94 XP TO RISING</span>
                    </div>
                  </div>
                </Reveal>

                {/* 6. Player DNA Pentagon Radar Chart */}
                <Reveal delay={0.16} className="sm:col-span-2">
                  <PentagonRadarChart
                    title="Player DNA radar"
                    subtitle="Five-axis match impact snapshot."
                    presets={PLAYER_RADAR_PRESETS}
                  />
                </Reveal>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="owner-view"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              aria-label="Playify Partner for Venue Owners"
            >
              <Reveal>
                <h2 className="mt-4 font-poster text-5xl text-white sm:text-7xl">
                  Fill every <span className="text-[#1DB954]">slot.</span>
                </h2>
                <p className="mt-2 text-base text-zinc-300">
                  Playify Partner keeps your venue sorted. Tap any slot to toggle status.
                </p>
              </Reveal>

              {/* Signature Owner Interaction Card: 6-Slot Toggle + Rate Bars */}
              <div className="my-7 grid gap-5 rounded-[26px] bg-[#1DB954] p-6 text-black md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="grid grid-cols-3 gap-2.5">
                    {slots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={slot.booked}
                        onClick={() => toggleSampleSlot(slot.id)}
                        className={`poster-btn rounded-[14px] px-2 py-3 text-center font-bold ${
                          slot.booked ? 'bg-black text-[#1DB954]' : 'bg-white text-black'
                        }`}
                      >
                        <span className="block text-sm sm:text-base">{slot.label}</span>
                        <span className="block text-xs font-semibold tabular-nums opacity-85">
                          {slot.rate}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 font-poster text-3xl tabular-nums">
                    {bookedCount}/6 booked
                  </div>
                </div>

                <div className="flex flex-col justify-center rounded-2xl bg-black/10 p-4 md:col-span-5">
                  <span className="mb-2.5 block text-[11px] font-extrabold uppercase tracking-wider">
                    Price by Time of Day
                  </span>
                  <HorizontalBarsChart
                    darkOnGreen
                    rows={[
                      { label: 'Morning', pct: 50, display: '₹600/hr' },
                      { label: 'Afternoon', pct: 68, display: '₹800/hr' },
                      { label: 'Evening Peak', pct: 100, display: '₹1,200/hr' },
                    ]}
                  />
                </div>
              </div>

              {/* Partner Bento Grid with Improved Monthly Revenue & Manage Helpers */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* 1. Improved "Your whole venue" Monthly Revenue Card + Interactive Graph */}
                <Reveal className="sm:col-span-2">
                  <div className="grid items-center gap-6 rounded-[26px] border border-white/10 bg-[#181818] p-6 text-white md:grid-cols-12">
                    <div className="space-y-4 md:col-span-5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1DB954]/15 text-[#1DB954]">
                          <TrendingUp className="h-5 w-5" />
                        </span>
                        <span className="font-poster text-3xl sm:text-4xl">Your whole venue</span>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        Revenue &amp; bookings at a glance. Tap any week to inspect payouts.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-xl border border-white/10 bg-black/45 px-3 py-1.5 text-xs font-bold tabular-nums text-white">
                          12 bookings today
                        </span>
                        <span className="rounded-xl border border-[#1DB954]/30 bg-[#1DB954]/10 px-3 py-1.5 text-xs font-bold tabular-nums text-[#1DB954]">
                          Weekly avg ₹71,600
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-7">
                      <RevenueCurveChart />
                    </div>
                  </div>
                </Reveal>

                {/* 2. Peak Hours Occupancy Donut + Daypart Histogram */}
                <Reveal delay={0.05}>
                  <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[#1DB954] p-6 text-black">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="font-poster text-3xl">Peak hours</span>
                        <p className="mt-1 text-sm font-bold text-black/85">
                          Spot rush hours &amp; price prime slots.
                        </p>
                      </div>
                      <DonutPieChart
                        value={72}
                        max={100}
                        centerText="72%"
                        subText="BOOKED"
                        darkTrack
                      />
                    </div>
                    <div className="rounded-2xl bg-black/10 px-3 py-2">
                      <VerticalBarHistogram
                        darkOnLight
                        bars={[
                          { label: 'Morn', value: 68, display: '68%' },
                          { label: 'Aft', value: 74, display: '74%' },
                          { label: 'Eve', value: 91, display: '91%' },
                          { label: 'Night', value: 52, display: '52%' },
                        ]}
                      />
                    </div>
                  </div>
                </Reveal>

                {/* 3. Walk-ins + online + QR Scan */}
                <Reveal delay={0.09}>
                  <div className="flex h-full rotate-[1.2deg] flex-col justify-between gap-4 rounded-[26px] bg-white p-6 text-black">
                    <div className="flex items-center justify-between">
                      <span className="font-poster text-3xl">Walk-ins + online</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#1DB954]">
                        <CalendarCheck className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-black/85">
                      One calendar. Single-scan QR gate entry.
                    </p>
                    <div className="flex items-center justify-between gap-2 rounded-2xl bg-black p-3.5 text-xs font-bold text-white">
                      <span className="inline-flex items-center gap-1.5 text-[#1DB954]">
                        <QrCode className="h-4 w-4" />
                        1. Scan
                      </span>
                      <span className="text-zinc-500">/</span>
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#1DB954]" />
                        2. Verify
                      </span>
                      <span className="text-zinc-500">/</span>
                      <span>3. Play</span>
                    </div>
                  </div>
                </Reveal>

                {/* 4. Manage helpers (workers on the venue) */}
                <Reveal delay={0.12}>
                  <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[#181818] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="font-poster text-3xl">Manage helpers</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1DB954]/15 text-[#1DB954]">
                        <UserCheck className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      Worker attendance &amp; role-based gate access.
                    </p>
                    <div className="space-y-2">
                      {helpers.map((helper) => (
                        <div
                          key={helper.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/45 px-3 py-2 text-xs"
                        >
                          <div>
                            <span className="font-bold text-white">{helper.name}</span>
                            <span className="ml-1.5 text-zinc-400">· {helper.role}</span>
                          </div>
                          <div className="flex gap-1">
                            {(['Present', 'Late', 'Absent'] as const).map((st) => {
                              const active = helper.status === st;
                              const activeStyle =
                                st === 'Present'
                                  ? 'bg-[#1DB954] text-black'
                                  : st === 'Late'
                                  ? 'bg-amber-400 text-black'
                                  : 'bg-rose-400 text-black';
                              return (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => setHelperStatus(helper.id, st)}
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold transition ${
                                    active ? activeStyle : 'bg-white/10 text-zinc-400 hover:text-white'
                                  }`}
                                >
                                  {st}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* 5. Live Team Sync Donut linked to Manage Helpers */}
                <Reveal delay={0.14}>
                  <div className="flex h-full items-center justify-between gap-4 rounded-[26px] bg-[#181818] p-6 text-white">
                    <div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-[#1DB954]" />
                        <span className="font-poster text-3xl">Team sync</span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-300">
                        Live groundskeeper &amp; desk headcount.
                      </p>
                      <p className="mt-3 text-xs font-bold tabular-nums text-[#1DB954]">
                        {presentHelpersCount} present · {lateHelpersCount} late
                      </p>
                    </div>
                    <DonutPieChart
                      value={presentHelpersCount}
                      max={helpers.length}
                      centerText={`${presentHelpersCount}/${helpers.length}`}
                      subText="PRESENT"
                    />
                  </div>
                </Reveal>

                {/* 6. Venue Health Pentagon Radar Chart */}
                <Reveal delay={0.16} className="sm:col-span-2">
                  <PentagonRadarChart
                    title="Venue health radar"
                    subtitle="Five-axis venue performance snapshot."
                    presets={VENUE_RADAR_PRESETS}
                  />
                </Reveal>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Bottom Impressive Google Play & App Store Section */}
        <StoreDownloadSection activeSide={side} />
      </div>
    </>
  );
}
