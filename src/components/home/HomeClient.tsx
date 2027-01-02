'use client';

import React, { useCallback, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Trophy } from 'lucide-react';
import {
  BrushAccentWord,
  LaurelCrest,
  PlayifySignature,
} from '@/components/brand/LandoMarks';
import {
  BlockReveal,
  ImageReveal,
  LnButton,
  Reveal,
  SplitLineReveal,
  VelocityTrack,
} from '@/components/motion/MotionPrimitives';
import { HeroMorphStage } from '@/components/home/HeroMorphStage';
import { LiveContourField } from '@/components/home/LiveContourField';
import { StoreDownloadSection } from '@/components/store/StoreDownloadSection';
import { SocialsFanDeck } from '@/components/shared/SocialsFanDeck';
import { SportsHallOfPlay } from '@/components/shared/SportsHallOfPlay';
import { ECOSYSTEM_PARTNERS, HORIZONTAL_GALLERY_ITEMS } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

export function HomeClient() {
  const prefersReduced = useReducedMotion();

  const [heroLightInk, setHeroLightInk] = useState(false);
  const handleHeroTheme = useCallback((isLight: boolean) => {
    setHeroLightInk(isLight);
    const el = document.getElementById('hero-morph-theme-marker');
    if (el) {
      el.dataset.navTheme = isLight ? 'light' : 'dark';
      window.dispatchEvent(new Event('scroll'));
    }
  }, []);

  // Pinned horizontal photography track (#282C20 -> sage -> #F4F4ED scroll morph)
  const trackRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawTrackProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const trackProgress = useSpring(rawTrackProgress, { stiffness: 90, damping: 22, restDelta: 0.001 });
  const trackX = useTransform(trackProgress, [0, 1], ['2%', '-62%']);
  const trackBg = useTransform(
    trackProgress,
    [0, 0.45, 0.85, 1],
    ['#282C20', '#5E6454', '#E3E5DA', '#F4F4ED']
  );
  const trackTextColor = useTransform(
    trackProgress,
    [0, 0.45, 0.72, 1],
    ['#DDE1D2', '#F4F4ED', '#282C20', '#282C20']
  );
  const [trackLight, setTrackLight] = useState(false);

  React.useEffect(() => {
    return trackProgress.on('change', (v) => {
      setTrackLight(v > 0.6);
    });
  }, [trackProgress]);

  // Full-bleed arena curtain parallax (rises UP smoothly over pinned Dual Split section)
  const bridgeRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: rawBridgeProgress } = useScroll({
    target: bridgeRef,
    offset: ['start end', 'end start'],
  });
  const bridgeProgress = useSpring(rawBridgeProgress, { stiffness: 100, damping: 24, restDelta: 0.001 });
  const bridgeImgY = useTransform(bridgeProgress, [0, 1], ['-8%', '8%']);
  const bridgeScale = useTransform(bridgeProgress, [0, 0.5, 1], [1.08, 1.02, 1.0]);

  return (
    <>
      {/* 1. UNIFIED HERO + AUTO MESH + METABALL TRAILS + "Play." SCROLL SIGNATURE */}
      <div
        id="hero-morph-theme-marker"
        data-nav-theme={heroLightInk ? 'light' : 'dark'}
      >
        <HeroMorphStage onThemeChange={handleHeroTheme} />
      </div>

      {/* 2. EDITORIAL IMPACT STATEMENT (#282C20) */}
      <section
        id="statement"
        data-nav-theme="light"
        className="relative overflow-hidden bg-[#282C20] px-5 pb-28 pt-16 text-center text-[#DDE1D2] sm:px-8 sm:pb-36 sm:pt-24 lg:px-12"
      >
        <LiveContourField mode="ambient" tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1260px]">
          <Reveal>
            <LaurelCrest subtitle="PLAYIFY &middot; CORE2WEB" className="text-[#DDE1D2]" />
          </Reveal>

          <Reveal delay={0.08} y={20}>
            <h2 className="mx-auto mt-10 max-w-[1180px] font-ln-display text-[2.45rem] font-bold leading-[0.94] tracking-[-0.025em] text-[#DDE1D2] sm:text-[4.6rem] lg:text-[6.2rem]">
              <BlockReveal color="green" delay={0.05} inline>
                BOOKING{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  fast,
                </span>
              </BlockReveal>{' '}
              <BlockReveal color="soft" delay={0.14} inline>
                SCORING{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  live,
                </span>
              </BlockReveal>{' '}
              <BlockReveal color="green" delay={0.22} inline>
                BRINGING EVERY{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  squad
                </span>
              </BlockReveal>{' '}
              <BlockReveal color="green" delay={0.3} inline>
                TOGETHER. BUILT FOR{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  players
                </span>
              </BlockReveal>{' '}
              <BlockReveal color="soft" delay={0.38} inline>
                AND{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  venues
                </span>{' '}
                ON AND OFF THE{' '}
                <span className="font-ln-serif text-[1.08em] font-normal italic lowercase text-[#5EC97D]">
                  turf.
                </span>
              </BlockReveal>
            </h2>
          </Reveal>
        </div>
      </section>

      {/* 3. PINNED HORIZONTAL PHOTOGRAPHY TRACK (auto-moving non-interactive contours + text/image reveals) */}
      <section
        ref={trackRef}
        data-nav-theme={trackLight ? 'dark' : 'light'}
        className="relative hidden md:block md:h-[300vh]"
      >
        <motion.div
          style={{ backgroundColor: trackBg, color: trackTextColor }}
          className="sticky top-0 flex h-screen items-center overflow-hidden"
        >
          {/* Auto-moving contour lines — ignores mouse hover */}
          <LiveContourField mode="ambient" tone={trackLight ? 'light' : 'dark'} />

          <motion.div
            style={prefersReduced ? undefined : { x: trackX }}
            className="relative z-10 flex h-[68vh] w-max items-center gap-12 px-[8vw] lg:gap-16"
          >
            <div className="flex w-[320px] shrink-0 flex-col items-start justify-center lg:w-[400px]">
              <p className="font-ln-serif text-[2.2rem] italic leading-[1.06] lg:text-[2.7rem]">
                <BlockReveal color={trackLight ? 'dark' : 'green'}>
                  &ldquo;It doesn&apos;t matter where you play, it&apos;s how the squad shows up.&rdquo;
                </BlockReveal>
              </p>
              <PlayifySignature
                color={trackLight ? '#282C20' : '#1DB954'}
                className="mt-5 w-32"
              />
            </div>

            {HORIZONTAL_GALLERY_ITEMS.slice(0, 4).map((item, idx) => {
              const imgInner = (
                <img
                  src={withBasePath(item.image)}
                  alt={item.label}
                  className={`h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04] ${
                    item.monochrome ? 'grayscale contrast-115' : ''
                  }`}
                />
              );
              return (
                <figure
                  key={item.id}
                  className={`relative shrink-0 ${item.widthClass} ${item.offsetClass}`}
                >
                  <figcaption className="mb-2.5 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-80">
                    <BlockReveal color={trackLight ? 'dark' : 'green'} delay={idx * 0.05} inline>
                      {item.label}
                    </BlockReveal>
                    <BlockReveal color={trackLight ? 'dark' : 'soft'} delay={idx * 0.05 + 0.06} inline>
                      {item.meta}
                    </BlockReveal>
                  </figcaption>
                  <div className={`relative overflow-hidden ${item.aspectClass} bg-[#181B14]`}>
                    {idx === 0 || idx === 3 ? (
                      <ImageReveal
                        color={trackLight ? 'dark' : 'green'}
                        delay={0.08}
                        className="h-full w-full"
                      >
                        {imgInner}
                      </ImageReveal>
                    ) : (
                      imgInner
                    )}
                    {item.trophyPill && (
                      <span className="absolute bottom-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-[6px] border border-[#F4F4ED]/35 bg-[#111112]/80 px-2.5 py-1 text-xs font-extrabold text-[#F4F4ED] backdrop-blur-sm">
                        <span>{item.trophyPill}</span>
                        <Trophy className="h-3.5 w-3.5 text-[#1DB954]" />
                      </span>
                    )}
                  </div>
                </figure>
              );
            })}

            <div className="flex w-[320px] shrink-0 flex-col items-start justify-center lg:w-[390px]">
              <p className="font-ln-serif text-[2.2rem] italic leading-[1.06] lg:text-[2.7rem]">
                <BlockReveal color={trackLight ? 'dark' : 'green'}>
                  From gully matches to midnight floodlight finals.
                </BlockReveal>
              </p>
              <PlayifySignature
                color={trackLight ? '#282C20' : '#1DB954'}
                className="mt-5 w-32"
              />
            </div>

            {HORIZONTAL_GALLERY_ITEMS.slice(4).map((item, idx) => {
              const imgInner = (
                <img
                  src={withBasePath(item.image)}
                  alt={item.label}
                  className={`h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04] ${
                    item.monochrome ? 'grayscale contrast-115' : ''
                  }`}
                />
              );
              return (
                <figure
                  key={item.id}
                  className={`relative shrink-0 ${item.widthClass} ${item.offsetClass}`}
                >
                  <figcaption className="mb-2.5 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-80">
                    <BlockReveal color={trackLight ? 'dark' : 'green'} delay={idx * 0.05} inline>
                      {item.label}
                    </BlockReveal>
                    <BlockReveal color={trackLight ? 'dark' : 'soft'} delay={idx * 0.05 + 0.06} inline>
                      {item.meta}
                    </BlockReveal>
                  </figcaption>
                  <div className={`relative overflow-hidden ${item.aspectClass} bg-[#181B14]`}>
                    {idx === 2 ? (
                      <ImageReveal
                        color="dark"
                        direction="vertical"
                        className="h-full w-full"
                      >
                        {imgInner}
                      </ImageReveal>
                    ) : (
                      imgInner
                    )}
                  </div>
                </figure>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Mobile horizontal swipe equivalent */}
      <section
        data-nav-theme="light"
        className="relative overflow-hidden bg-gradient-to-b from-[#282C20] via-[#4D5444] to-[#F4F4ED] py-16 md:hidden"
      >
        <LiveContourField mode="ambient" tone="dark" />
        <div className="relative z-10 px-5">
          <p className="font-ln-serif text-[1.9rem] italic leading-[1.08] text-[#F4F4ED]">
            <BlockReveal color="green" inline>
              &ldquo;It doesn&apos;t matter where you play, it&apos;s how the squad shows up.&rdquo;
            </BlockReveal>
          </p>
        </div>
        <div className="relative z-10 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
          {HORIZONTAL_GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className="w-[78vw] shrink-0 snap-center">
              <figcaption className="mb-2 flex justify-between text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#F4F4ED]/90">
                <span>{item.label}</span>
                <span>{item.meta}</span>
              </figcaption>
              <div className="aspect-[4/3] overflow-hidden bg-[#181B14]">
                <img
                  src={withBasePath(item.image)}
                  alt={item.label}
                  className={`h-full w-full object-cover ${item.monochrome ? 'grayscale' : ''}`}
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* 4 + 5 CURTAIN STACK: FOR PLAYERS/PARTNERS stays pinned while arena photo rises smoothly UP over it */}
      <div className="relative">
        {/* 4. DUAL MODE SPLIT — sticky base panel united seamlessly below gallery */}
        <section
          id="players-partners"
          data-nav-theme="dark"
          className="sticky top-0 z-0 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#F4F4ED] py-20 text-[#282C20] sm:py-24"
        >
          {/* Auto-moving ambient contour lines (softly edge-masked, zero hard seam!) */}
          <LiveContourField mode="ambient" tone="light" />

          {/* Subtle uniting bridge label anchored near upper edge so transition reads as one spread */}
          <div className="relative z-10 mb-14 flex flex-col items-center text-center sm:mb-16">
            <span className="h-10 w-px bg-[#282C20]/20" aria-hidden="true" />
            <span className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#282C20]/55">
              <BlockReveal color="green" inline>
                CHOOSE YOUR SIDE
              </BlockReveal>
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-36 bottom-0 z-0 hidden w-[340px] lg:block xl:-left-28 xl:w-[390px]"
          >
            <img
              src={withBasePath('/images/split-helmet-profile.webp')}
              alt=""
              className="h-auto w-full object-contain select-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to left, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to left, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
                maskComposite: 'intersect',
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 bottom-0 z-0 hidden w-[330px] lg:block xl:-right-28 xl:w-[380px]"
          >
            <img
              src={withBasePath('/images/split-athlete-profile.webp')}
              alt=""
              className="h-auto w-full object-contain select-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
                maskComposite: 'intersect',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[780px] grid-cols-1 gap-16 px-5 sm:px-8 md:grid-cols-2 md:gap-14">
            <Reveal className="flex flex-col items-center text-center md:items-end md:text-right">
              <div className="relative">
                <BrushAccentWord
                  word="PLAY"
                  color="#1DB954"
                  className="absolute -left-6 -top-11 sm:-left-10 sm:-top-14"
                />
                <SplitLineReveal>
                  <span className="relative block font-ln-serif text-[4.5rem] leading-[0.82] text-[#282C20] sm:text-[5.8rem]">
                    FOR
                  </span>
                </SplitLineReveal>
                <SplitLineReveal delay={0.08}>
                  <h2 className="relative font-ln-display text-[4.1rem] font-extrabold leading-[0.84] text-[#282C20] sm:text-[5.2rem]">
                    PLAYERS
                  </h2>
                </SplitLineReveal>
              </div>
              <p className="mt-4 max-w-[260px] text-sm font-medium leading-relaxed text-[#282C20]/75">
                <BlockReveal color="dark" delay={0.14} inline>
                  Instant turf slots, live ball-by-ball scorecards, squads, and weekend brackets.
                </BlockReveal>
              </p>
              <div className="mt-6">
                <LnButton
                  label="Explore Players"
                  href="/players/"
                  variant="green"
                  size="icon"
                  icon={
                    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M5 15L15 5M15 5H7.5M15 5V12.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                  ariaLabel="Explore Playify for Players"
                />
              </div>
            </Reveal>

            <Reveal
              delay={0.12}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div>
                <SplitLineReveal delay={0.06}>
                  <span className="block font-ln-serif text-[4.5rem] leading-[0.82] text-[#282C20] sm:text-[5.8rem]">
                    FOR
                  </span>
                </SplitLineReveal>
                <SplitLineReveal delay={0.14}>
                  <h2 className="font-ln-display text-[4.1rem] font-extrabold leading-[0.84] text-[#282C20] sm:text-[5.2rem]">
                    PARTNERS
                  </h2>
                </SplitLineReveal>
              </div>
              <p className="mt-4 max-w-[260px] text-sm font-medium leading-relaxed text-[#282C20]/75">
                <BlockReveal color="green" delay={0.2} inline>
                  One booking calendar, peak-hour pricing, 1-scan QR gate entry, and staff shifts.
                </BlockReveal>
              </p>
              <div className="mt-6">
                <LnButton
                  label="Explore Partners"
                  href="/partners/"
                  variant="green"
                  size="icon"
                  icon={
                    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M5 15L15 5M15 5H7.5M15 5V12.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                  ariaLabel="Explore Playify Partner for Venue Owners"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. FULL-BLEED ARENA PHOTO BRIDGE — glides UP over the pinned dual split */}
        <section
          ref={bridgeRef}
          data-nav-theme="light"
          className="relative z-10 h-[76vh] min-h-[460px] overflow-hidden bg-[#111112] shadow-[0_-24px_60px_rgba(0,0,0,0.45)] sm:h-[84vh]"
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
                FEATURED ARENA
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

      {/* 6. SPORTS HALL OF PLAY (matched B&W cutouts -> full-color arenas) */}
      <SportsHallOfPlay showArcToCream />

      {/* 7. DOWNLOAD THE APP */}
      <StoreDownloadSection defaultApp="player" tone="light" />

      {/* 8. ECOSYSTEM & COLLABS */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden border-t border-[#282C20]/10 bg-[#F4F4ED] py-24 text-[#282C20] sm:py-32"
      >
        <LiveContourField mode="ambient" tone="light" />
        <BrushAccentWord
          word="COLLABS"
          color="rgba(29, 185, 84, 0.14)"
          className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SplitLineReveal>
                <h2 className="font-ln-display text-[3.1rem] font-extrabold leading-[0.86] sm:text-[4.8rem]">
                  CORE2WEB
                </h2>
              </SplitLineReveal>
              <SplitLineReveal delay={0.08}>
                <span className="block font-ln-serif text-[3.4rem] italic leading-[0.9] sm:text-[5.2rem]">
                  &amp; Yugora
                </span>
              </SplitLineReveal>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#282C20]/80 sm:text-[15px]">
              <BlockReveal color="dark" delay={0.1}>
                Engineered in collaboration to unite grassroots players, live match data, and modern
                venue operators inside one fast ecosystem.
              </BlockReveal>
            </p>
          </div>
        </div>

        <VelocityTrack
          maxSkew={2.6}
          className="marquee-fade-edges ln-marquee-hover-pause relative z-10 mt-16 overflow-hidden border-y border-[#282C20]/12 py-7"
        >
          <div className="ln-marquee-left items-center gap-14">
            {[...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS].map(
              (name, idx) => (
                <span
                  key={`${name}-${idx}`}
                  className="inline-flex items-center gap-14 whitespace-nowrap font-ln-display text-2xl font-extrabold tracking-[-0.02em] text-[#111112] sm:text-3xl"
                >
                  <span>{name}</span>
                  <span className="h-2 w-2 rounded-full bg-[#1DB954]" aria-hidden="true" />
                </span>
              )
            )}
          </div>
        </VelocityTrack>
      </section>

      {/* 9. WHAT'S UP ON SOCIALS */}
      <SocialsFanDeck tone="light" />
    </>
  );
}
