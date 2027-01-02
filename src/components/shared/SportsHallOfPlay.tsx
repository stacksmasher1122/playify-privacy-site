'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ReturnArrowIcon } from '@/components/brand/LandoMarks';
import { LiveContourField } from '@/components/home/LiveContourField';
import { BlockReveal, LnButton, SplitLineReveal } from '@/components/motion/MotionPrimitives';
import { SPORTS_ARCHIVE, type SportArchiveItem } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

function SportArchiveCard({
  sport,
  yOffset,
  toggled,
  onToggle,
}: {
  sport: SportArchiveItem;
  yOffset?: ReturnType<typeof useTransform<number, number>>;
  toggled: boolean;
  onToggle: () => void;
}) {
  const [origin, setOrigin] = useState({ x: 50, y: 55 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const isRevealed = hovered || toggled;

  return (
    <motion.button
      type="button"
      aria-pressed={toggled}
      aria-label={`${sport.name} — tap to toggle color arena`}
      onClick={(e) => {
        handleMove(e);
        onToggle();
      }}
      onMouseEnter={(e) => {
        handleMove(e);
        setHovered(true);
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={yOffset ? { y: yOffset } : undefined}
      className="group relative flex cursor-pointer flex-col text-left focus-visible:outline-none"
    >
      {/* Chamfered frame glows #1DB954 when revealed */}
      <div
        className={`chamfer-card-clip relative aspect-[1/1.06] w-full p-[1px] transition-colors duration-300 ${
          isRevealed ? 'bg-[#1DB954]' : 'bg-[#242720]'
        }`}
      >
        <div className="chamfer-card-clip relative h-full w-full overflow-hidden bg-gradient-to-b from-[#1E211A] to-[#111310]">
          {/* Subtle radial pedestal glow behind resting B&W cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(221,225,210,0.08),transparent_70%)]"
          />

          {/* Base resting image: isolated athlete cutout in crisp monochrome B&W */}
          <img
            src={withBasePath(sport.baseImage)}
            alt={`${sport.name} athlete silhouette`}
            className={`relative z-0 h-full w-full object-cover object-center grayscale contrast-[1.18] brightness-[0.94] transition-transform duration-700 ease-[cubic-bezier(0.65,0.05,0,1)] ${
              isRevealed ? 'scale-[1.06]' : ''
            }`}
          />

          {/* Cursor-origin smooth elliptical full-color reveal (hover OR tap toggle, no modal) */}
          <div
            aria-hidden="true"
            style={{
              clipPath: isRevealed
                ? `ellipse(150% 160% at ${origin.x}% ${origin.y}%)`
                : `ellipse(0% 0% at ${origin.x}% ${origin.y}%)`,
            }}
            className="pointer-events-none absolute inset-0 z-10 transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0.05,0,1)]"
          >
            <img
              src={withBasePath(sport.revealImage)}
              alt=""
              className={`h-full w-full object-cover object-center saturate-[1.08] contrast-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.65,0.05,0,1)] ${
                isRevealed ? 'scale-[1.06]' : ''
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          </div>

          <span
            className={`pointer-events-none absolute bottom-4 left-4 z-20 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F4F4ED]/95 transition-all duration-300 ${
              isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            {sport.featuredArena}
          </span>
        </div>
      </div>

      {/* Bottom chamfer notch caption */}
      <div className="mt-2.5 flex items-baseline justify-between gap-2 px-1">
        <span
          className={`truncate text-xs font-bold transition-colors sm:text-[13px] ${
            isRevealed ? 'text-[#1DB954]' : 'text-[#F4F4ED]'
          }`}
        >
          {sport.name}
        </span>
        <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#1DB954]">
          {sport.format}
        </span>
      </div>
    </motion.button>
  );
}

/**
 * 4-column staggered chamfered Sports Hall of Play grid using matched B&W base cutouts
 * transitioning cleanly into full-color floodlit reveal scenes on hover or tap (no popup modal).
 */
export function SportsHallOfPlay({
  showArcToCream = true,
  ctaLabel = 'VIEW FOR PLAYERS',
  ctaHref = '/players/',
  ctaText = 'See live scoring & highlights for players on the turf',
  showCta = true,
}: {
  showArcToCream?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  ctaText?: string;
  showCta?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [toggledId, setToggledId] = useState<string | null>(null);
  const archiveRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: rawProgress } = useScroll({
    target: archiveRef,
    offset: ['start end', 'end start'],
  });
  const archiveProgress = useSpring(rawProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });
  const colOffset0 = useTransform(archiveProgress, [0, 1], [0, 0]);
  const colOffset1 = useTransform(archiveProgress, [0, 1], [30, -14]);
  const colOffset2 = useTransform(archiveProgress, [0, 1], [60, -28]);
  const colOffset3 = useTransform(archiveProgress, [0, 1], [90, -42]);
  const colOffsets = [colOffset0, colOffset1, colOffset2, colOffset3];

  return (
    <section
      ref={archiveRef}
      data-nav-theme="light"
      className={`relative z-20 overflow-hidden bg-[#111112] pt-24 text-[#F4F4ED] sm:pt-32 ${
        showArcToCream ? 'pb-28 sm:pb-36' : 'pb-24 sm:pb-28'
      }`}
    >
      <LiveContourField mode="ambient" tone="dark" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SplitLineReveal>
              <h2 className="font-ln-display text-[3.4rem] font-extrabold leading-[0.86] text-[#F4F4ED] sm:text-[5rem] lg:text-[5.8rem]">
                SPORTS
              </h2>
            </SplitLineReveal>
            <SplitLineReveal delay={0.08}>
              <span className="block font-ln-serif text-[3.7rem] italic leading-[0.88] text-[#5EC97D] sm:text-[5.4rem] lg:text-[6.2rem]">
                Hall of Play
              </span>
            </SplitLineReveal>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#DDE1D2]/75 sm:text-[15px]">
            <BlockReveal color="green" delay={0.14} inline>
              Eight flagship sports captured under floodlights — hover or tap any card to bring the
              arena to life.
            </BlockReveal>
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-5">
          {SPORTS_ARCHIVE.map((sport, idx) => (
            <SportArchiveCard
              key={sport.id}
              sport={sport}
              yOffset={prefersReduced ? undefined : colOffsets[idx % 4]}
              toggled={toggledId === sport.id}
              onToggle={() =>
                setToggledId((prev) => (prev === sport.id ? null : sport.id))
              }
            />
          ))}
        </div>

        {showCta && (
          <div className="mt-24 flex flex-col items-center text-center sm:mt-28">
            <p className="max-w-lg font-ln-serif text-[2rem] italic leading-[1.08] text-[#F4F4ED] sm:text-[2.6rem]">
              <BlockReveal color="green" inline>
                {ctaText}
              </BlockReveal>
            </p>
            <div className="mt-7">
              <LnButton
                label={ctaLabel}
                href={ctaHref}
                variant="green"
                size="md"
                icon={<ReturnArrowIcon className="h-4 w-4" />}
              />
            </div>
          </div>
        )}
      </div>

      {showArcToCream && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden sm:h-20"
        >
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0 80 Q720 0 1440 80 L1440 80 L0 80 Z" fill="#F4F4ED" />
          </svg>
        </div>
      )}
    </section>
  );
}
