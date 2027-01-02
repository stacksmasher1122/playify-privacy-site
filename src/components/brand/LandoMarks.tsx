'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle organic topographic contour lines mirroring landonorris.com background texture.
 */
export function TopographicBackdrop({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark' | 'black';
  className?: string;
}) {
  const stroke =
    tone === 'light'
      ? 'rgba(40, 44, 32, 0.085)'
      : tone === 'dark'
      ? 'rgba(221, 225, 210, 0.08)'
      : 'rgba(244, 244, 237, 0.055)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <path
          d="M-120 180 C160 40, 380 340, 680 220 C980 100, 1180 360, 1560 200"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-120 260 C190 120, 410 420, 720 290 C1020 165, 1210 440, 1560 280"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M-120 350 C220 205, 450 490, 760 360 C1060 235, 1240 520, 1560 365"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M-120 520 C240 380, 500 680, 820 530 C1140 380, 1290 660, 1560 510"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-120 620 C210 480, 520 770, 860 610 C1180 465, 1320 740, 1560 610"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M-120 740 C260 600, 560 880, 920 710 C1220 570, 1360 830, 1560 720"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <ellipse
          cx="220"
          cy="710"
          rx="260"
          ry="110"
          transform="rotate(-14 220 710)"
          stroke={stroke}
          strokeWidth="1"
        />
        <ellipse
          cx="1210"
          cy="190"
          rx="280"
          ry="120"
          transform="rotate(11 1210 190)"
          stroke={stroke}
          strokeWidth="1"
        />
        <ellipse
          cx="1210"
          cy="190"
          rx="200"
          ry="82"
          transform="rotate(11 1210 190)"
          stroke={stroke}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/**
 * Compact geometric centered navbar monogram (mirrors LN4 center icon).
 */
export function PlayifyMonogram({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 8H24.5C29.5 8 33 11.2 33 16C33 20.8 29.5 24 24.5 24H17L12.5 32H7L11 8Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="16" r="3" fill="#1DB954" />
    </svg>
  );
}

/**
 * Laurel wreath crest emblem paired with helmet/pitch icon (mirrors McLaren since 2019 badge).
 */
export function LaurelCrest({
  className = '',
  subtitle = 'CORE2WEB × YUGORA',
}: {
  className?: string;
  subtitle?: string;
}) {
  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 64 40"
        fill="none"
        className="h-9 w-14 text-current"
        aria-hidden="true"
      >
        {/* Left & right stylized laurel arcs */}
        <path
          d="M17 31C11 26 9 18 13 11M14 27L9 25M12 21L7 19M13 15L9 12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M47 31C53 26 55 18 51 11M50 27L55 25M52 21L57 19M51 15L55 12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Center pitch/cricket-ball crest */}
        <circle cx="32" cy="19" r="9.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M27.5 11.2C30.5 15.5 30.5 22.5 27.5 26.8M36.5 11.2C33.5 15.5 33.5 22.5 36.5 26.8"
          stroke="#1DB954"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-75">
        {subtitle}
      </span>
    </div>
  );
}

/**
 * Animated stylized Playify handwritten mark drawn smoothly on scroll.
 */
export function PlayifySignature({
  color = '#1DB954',
  className = 'w-44 h-auto',
  animate = true,
}: {
  color?: string;
  className?: string;
  animate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animate && !prefersReduced;

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldAnimate ? { opacity: 0, y: 12, rotate: -6 } : false}
      whileInView={{ opacity: 1, y: 0, rotate: -6 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.65, 0.05, 0, 1] }}
      className={`inline-flex flex-col items-center select-none ${className}`}
    >
      <span
        style={{ color }}
        className="font-ln-serif text-[3.4rem] italic leading-none tracking-[-0.04em] sm:text-[4.6rem] lg:text-[5.8rem]"
      >
        Play.
      </span>
      <svg viewBox="0 0 240 24" fill="none" className="-mt-2 w-[92%]">
        <motion.path
          d="M6 16 C68 6, 154 4, 234 11"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={shouldAnimate ? { pathLength: 0 } : false}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.65, 0.05, 0, 1] }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Giant monumental italic accent word (mirrors Rive "ON" and "Collabs" canvases).
 */
export function BrushAccentWord({
  word,
  color = '#1DB954',
  className = '',
}: {
  word: 'PLAY' | 'COLLABS';
  color?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (word === 'PLAY') {
    return (
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { opacity: 0, y: 14, rotate: -8 }}
        whileInView={{ opacity: 1, y: 0, rotate: -8 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.65, 0.05, 0, 1] }}
        style={{ color }}
        className={`pointer-events-none block select-none font-ln-serif text-[4.6rem] italic leading-none tracking-[-0.04em] sm:text-[6.8rem] lg:text-[8.2rem] ${className}`}
      >
        play
      </motion.span>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.96, rotate: -7 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -7 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.65, 0.05, 0, 1] }}
      className={`pointer-events-none select-none text-center ${className}`}
    >
      <span
        style={{ color }}
        className="block whitespace-nowrap font-ln-serif text-[26vw] italic leading-[0.82] tracking-[-0.04em] sm:text-[18rem] lg:text-[22rem]"
      >
        Collabs
      </span>
    </motion.div>
  );
}

/**
 * Wavy #1DB954 strike-through SVG for active fullscreen menu link (mirrors .nav-menu-link-current-svg).
 */
export function ActiveMenuScribble({ className = 'w-full h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 412 26"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 16 C64 4, 128 24, 198 11 C264 -1, 336 22, 408 9"
        stroke="#1DB954"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimalist turf pitch outline SVG for the Hero "NEXT SLOT" floating card.
 */
export function MiniPitchOutline({ className = 'w-14 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="58" height="34" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <line x1="32" y1="3" x2="32" y2="37" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="32" cy="20" r="6" stroke="#1DB954" strokeWidth="1.6" />
      <rect x="3" y="12" width="8" height="16" stroke="currentColor" strokeWidth="1.4" />
      <rect x="53" y="12" width="8" height="16" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Crisp return/bent arrow icon matching landonorris.com CTA buttons.
 */
export function ReturnArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 15L15 5M15 5H7.5M15 5V12.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
