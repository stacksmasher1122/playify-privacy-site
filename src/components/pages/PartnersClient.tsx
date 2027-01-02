'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronDown, QrCode } from 'lucide-react';
import {
  PlayifySignature,
  ReturnArrowIcon,
} from '@/components/brand/LandoMarks';
import { LiveContourField } from '@/components/home/LiveContourField';
import {
  BlockReveal,
  ImageReveal,
  LnButton,
  Reveal,
  RollText,
  SplitLineReveal,
} from '@/components/motion/MotionPrimitives';
import { StoreDownloadSection } from '@/components/store/StoreDownloadSection';
import { SocialsFanDeck } from '@/components/shared/SocialsFanDeck';
import { withBasePath } from '@/lib/paths';

const VENUE_TRACK_ITEMS = [
  {
    id: 'calendar',
    label: 'UNIFIED CALENDAR',
    meta: '01',
    image: '/images/rooftop-turf.webp',
    offset: 'self-end mb-10',
  },
  {
    id: 'qr',
    label: 'QR GATE ENTRY',
    meta: '02',
    image: '/images/qr-gate.webp',
    offset: 'self-start mt-16',
  },
  {
    id: 'courts',
    label: 'GLASS COURTS',
    meta: '03',
    image: '/images/multisport-courts.webp',
    offset: 'self-center',
  },
  {
    id: 'arena',
    label: 'NIGHT TURF ARENA',
    meta: '04',
    image: '/images/turf-arena.webp',
    offset: 'self-end mb-14',
  },
  {
    id: 'aerial',
    label: 'PRIME 7 PM RUSH',
    meta: '05',
    image: '/images/stadium-aerial.jpg',
    offset: 'self-start mt-12',
  },
];

const VENUE_DAY_FLOW = [
  {
    id: 'd1',
    time: '06:00 AM',
    phase: 'DAWN DRILLS',
    mode: 'COACHING & ACADEMIES',
    detail: 'Recurring early-morning slots auto-reserved with zero WhatsApp chasing.',
  },
  {
    id: 'd2',
    time: '12:00 PM',
    phase: 'WALK-IN DESK',
    mode: 'OFF-PEAK FLOW',
    detail: 'Front desk logs walk-ins and phone calls straight onto the live online grid.',
  },
  {
    id: 'd3',
    time: '07:00 PM',
    phase: 'PRIME FLOODLIGHTS',
    mode: 'DYNAMIC PEAK RATE',
    detail: 'Peak-hour pricing locks automatically as teams verify entry via 1-scan QR passes.',
  },
  {
    id: 'd4',
    time: '11:00 PM',
    phase: 'MIDNIGHT WRAP',
    mode: 'PAYOUT SUMMARY',
    detail: 'Clean end-of-night tally across cash walk-ins, online passes, and staff shifts.',
  },
];

const EDITORIAL_ESSAYS = [
  {
    kicker: 'QR ACCESS',
    title: 'Zero gate confusion.',
    quote:
      'Players walk in with a crisp booking pass. Staff scan once, verify the slot in a blink, and keep every pitch running right on schedule.',
    image: '/images/qr-gate.webp',
    reverse: false,
  },
  {
    kicker: 'FLOODLIGHT YIELD',
    title: 'Every hour priced cleanly.',
    quote:
      'Mornings, afternoons, and prime 7 PM floodlight slots stay synced across walk-ins and online players without manual spreadsheets.',
    image: '/images/stadium-aerial.jpg',
    reverse: true,
  },
  {
    kicker: 'MULTI-SPORT FLOW',
    title: 'Built for modern arenas.',
    quote:
      'Whether you manage a single rooftop cricket cage or glass-walled badminton and pickleball courts, one calm workspace runs it all.',
    image: '/images/multisport-courts.webp',
    reverse: false,
  },
];

/**
 * Pure landonorris.com/off-track mirror for Playify Partner (#F4F4ED warm cream throughout)
 * with BlockReveal wipe bars and hairline snap-hover day-flow table.
 */
export function PartnersClient() {
  const prefersReduced = useReducedMotion();
  const [openDayId, setOpenDayId] = useState<string | null>(null);

  const trackRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawTrackProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const trackProgress = useSpring(rawTrackProgress, { stiffness: 95, damping: 22, restDelta: 0.001 });
  const trackX = useTransform(trackProgress, [0, 1], ['2%', '-52%']);

  return (
    <div className="bg-[#F4F4ED] text-[#282C20]">
      {/* 1. OFF-TRACK STYLE HERO */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F4F4ED] px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:px-10"
      >
        <LiveContourField mode="ambient" tone="light" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-b border-[#282C20]/15 pb-5 font-ln-serif text-base italic text-[#282C20]/80 sm:text-lg">
          <span>Playify Partner</span>
          <span className="inline-flex items-center gap-2 font-sans text-[10px] font-extrabold not-italic uppercase tracking-[0.18em] text-[#282C20]/65">
            <QrCode className="h-3.5 w-3.5 text-[#1DB954]" />
            Venue Operating System
          </span>
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] py-10">
          <SplitLineReveal immediate>
            <h1 className="font-ln-display text-[14.5vw] font-black leading-[0.8] tracking-[-0.045em] text-[#282C20] sm:text-[11.5vw] lg:text-[10.8rem]">
              <span className="pr-3 font-ln-serif font-normal italic sm:pr-5">OFF</span>
              THE
            </h1>
          </SplitLineReveal>
          <SplitLineReveal immediate delay={0.1}>
            <span className="block font-ln-display text-[14.5vw] font-black leading-[0.8] tracking-[-0.045em] text-[#282C20] sm:text-[11.5vw] lg:text-[10.8rem]">
              PHONES.
            </span>
          </SplitLineReveal>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="max-w-lg font-ln-serif text-[2rem] italic leading-[1.08] text-[#282C20]/85 sm:text-[2.6rem]">
                <BlockReveal color="dark" inline>
                  Calm operations for arenas that never stop
                </BlockReveal>{' '}
                — from{' '}
                <span className="text-[#158F40]">dawn drills</span> to midnight floodlights.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <PlayifySignature color="#282C20" className="w-28" />
                <LnButton
                  label="GET PARTNER APP"
                  href="#download"
                  variant="green"
                  icon={<ReturnArrowIcon className="h-4 w-4" />}
                />
              </div>
            </div>

            <div className="group relative lg:col-span-6">
              <ImageReveal color="dark" className="aspect-[16/10] bg-[#1D2018]">
                <img
                  src={withBasePath('/images/rooftop-turf.webp')}
                  alt="Aerial view of floodlit rooftop turf arena"
                  className="h-full w-full object-cover grayscale-[0.25] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MONUMENTAL WALL-OF-TYPE WITH BLOCK REVEAL */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#F4F4ED] px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-12"
      >
        <LiveContourField mode="ambient" tone="light" />
        <Reveal className="relative z-10 mx-auto max-w-[1220px]">
          <h2 className="font-ln-display text-[2.4rem] font-extrabold leading-[0.94] tracking-[-0.025em] text-[#282C20] sm:text-[4.4rem] lg:text-[5.8rem]">
            <BlockReveal color="dark" inline>
              ONE{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#158F40]">
                calendar,
              </span>{' '}
              EVERY{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#158F40]">
                walk-in,
              </span>
            </BlockReveal>{' '}
            <BlockReveal color="green" delay={0.14} inline>
              ZERO DOUBLE-BOOKINGS. BUILT TO KEEP YOUR ARENA{' '}
              <span className="font-ln-serif font-normal italic lowercase text-[#282C20]">
                full.
              </span>
            </BlockReveal>
          </h2>
        </Reveal>
      </section>

      {/* 3. HAIRLINE SNAP-HOVER DAY FLOW TABLE (off-track light-mode counterpart to /on-track results) */}
      <section data-nav-theme="dark" className="bg-[#F4F4ED] pb-24 pt-6">
        <div className="mx-auto max-w-[1400px] px-5 pb-8 sm:px-8 lg:px-10">
          <SplitLineReveal>
            <h2 className="font-ln-display text-[2.8rem] font-extrabold leading-[0.86] text-[#282C20] sm:text-[4rem]">
              MATCHDAY
            </h2>
          </SplitLineReveal>
          <SplitLineReveal delay={0.08}>
            <span className="block font-ln-serif text-[3.1rem] italic leading-[0.9] text-[#158F40] sm:text-[4.4rem]">
              rhythm
            </span>
          </SplitLineReveal>
        </div>

        <div className="w-full border-t border-[#282C20]/20">
          {VENUE_DAY_FLOW.map((row) => {
            const isOpen = openDayId === row.id;
            return (
              <div
                key={row.id}
                className={`border-b transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#1DB954] bg-[#1DB954] text-[#111112]'
                    : 'border-[#282C20]/20 text-[#282C20] hover:border-[#1DB954] hover:bg-[#1DB954] hover:text-[#111112]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDayId(isOpen ? null : row.id)}
                  className="grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-5 py-6 text-left sm:px-8 lg:px-10"
                >
                  <span className="col-span-4 font-ln-display text-lg font-extrabold tabular-nums sm:col-span-2 sm:text-xl">
                    {row.time}
                  </span>
                  <span className="col-span-8 font-ln-display text-xl font-extrabold sm:col-span-5 sm:text-2xl">
                    <RollText>{row.phase}</RollText>
                  </span>
                  <span className="hidden text-[11px] font-extrabold uppercase tracking-[0.12em] opacity-70 sm:col-span-4 sm:block">
                    {row.mode}
                  </span>
                  <span className="hidden justify-end sm:col-span-1 sm:flex">
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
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
                        {row.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. PINNED HORIZONTAL VENUE GALLERY TRACK */}
      <section ref={trackRef} data-nav-theme="dark" className="relative hidden md:block md:h-[220vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-[#EAECE2]">
          <LiveContourField mode="ambient" tone="light" />
          <motion.div
            style={prefersReduced ? undefined : { x: trackX }}
            className="relative z-10 flex h-[76vh] items-center gap-14 px-[8vw]"
          >
            <div className="w-[320px] shrink-0">
              <p className="font-ln-serif text-[2.3rem] italic leading-[1.06] text-[#282C20]">
                <BlockReveal color="dark">
                  Designed quietly around how real turf owners run the ground.
                </BlockReveal>
              </p>
              <PlayifySignature color="#1DB954" className="mt-5 w-32" />
            </div>

            {VENUE_TRACK_ITEMS.map((item, idx) => (
              <figure
                key={item.id}
                className={`group w-[360px] shrink-0 lg:w-[420px] ${item.offset}`}
              >
                <figcaption className="mb-2.5 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#282C20]/75">
                  <BlockReveal color="dark" delay={idx * 0.05} inline>{item.label}</BlockReveal>
                  <BlockReveal color="green" delay={idx * 0.05 + 0.06} inline>
                    <span className="text-[#158F40]">{item.meta}</span>
                  </BlockReveal>
                </figcaption>
                <div className="aspect-[4/3] overflow-hidden bg-[#1D2018]">
                  <img
                    src={withBasePath(item.image)}
                    alt={item.label}
                    className="h-full w-full object-cover grayscale contrast-[1.12] transition-all duration-700 ease-[cubic-bezier(0.65,0.05,0,1)] group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
              </figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mobile horizontal swipe track */}
      <section data-nav-theme="dark" className="bg-[#EAECE2] py-16 md:hidden">
        <div className="px-5">
          <p className="font-ln-serif text-[1.9rem] italic text-[#282C20]">
            Designed quietly around how real turf owners run the ground.
          </p>
        </div>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
          {VENUE_TRACK_ITEMS.map((item) => (
            <figure key={item.id} className="w-[76vw] shrink-0 snap-center">
              <figcaption className="mb-2 flex justify-between text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#282C20]/75">
                <span>{item.label}</span>
                <span className="text-[#158F40]">{item.meta}</span>
              </figcaption>
              <div className="aspect-[4/3] overflow-hidden bg-[#1D2018]">
                <img
                  src={withBasePath(item.image)}
                  alt={item.label}
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. ALTERNATING EDITORIAL SPLIT ESSAYS */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#F4F4ED] px-5 py-24 sm:px-8 sm:py-32 lg:px-10"
      >
        <LiveContourField mode="ambient" tone="light" />
        <div className="relative z-10 mx-auto max-w-[1360px] space-y-24 sm:space-y-32">
          {EDITORIAL_ESSAYS.map((essay) => (
            <Reveal
              key={essay.kicker}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`group lg:col-span-7 ${essay.reverse ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <ImageReveal
                  color={essay.reverse ? 'green' : 'dark'}
                  direction={essay.reverse ? 'vertical' : 'horizontal'}
                  className="aspect-[16/10] bg-[#1D2018]"
                >
                  <img
                    src={withBasePath(essay.image)}
                    alt={essay.title}
                    className="h-full w-full object-cover grayscale-[0.8] contrast-[1.1] transition-all duration-700 ease-[cubic-bezier(0.65,0.05,0,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </ImageReveal>
              </div>

              <div
                className={`lg:col-span-5 ${essay.reverse ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#158F40]">
                  <BlockReveal color="dark">{essay.kicker}</BlockReveal>
                </span>
                <h3 className="mt-3 font-ln-display text-[2.6rem] font-extrabold leading-[0.88] text-[#282C20] sm:text-[3.6rem]">
                  <BlockReveal color="green" delay={0.08}>{essay.title}</BlockReveal>
                </h3>
                <p className="mt-5 font-ln-serif text-[1.45rem] italic leading-[1.3] text-[#282C20]/80 sm:text-[1.65rem]">
                  <BlockReveal color="dark" delay={0.14} inline>{essay.quote}</BlockReveal>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <StoreDownloadSection defaultApp="partner" tone="light" />
      <SocialsFanDeck tone="light" />
    </div>
  );
}
