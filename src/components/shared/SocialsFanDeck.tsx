'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BlockReveal, RollText, SplitLineReveal } from '@/components/motion/MotionPrimitives';
import { LiveContourField } from '@/components/home/LiveContourField';
import { SOCIAL_DECK_CARDS, SOCIAL_LINKS } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

const FAN_LAYOUT = [
  { x: -390, y: 98, rot: -21, scale: 0.76, z: 1 },
  { x: -275, y: 54, rot: -14, scale: 0.85, z: 2 },
  { x: -142, y: 18, rot: -6.5, scale: 0.93, z: 3 },
  { x: 0, y: 0, rot: 0, scale: 1, z: 10 },
  { x: 142, y: 18, rot: 6.5, scale: 0.93, z: 3 },
  { x: 275, y: 54, rot: 14, scale: 0.85, z: 2 },
  { x: 390, y: 98, rot: 21, scale: 0.76, z: 1 },
];

/**
 * 7-card fanned vertical portrait deck mirroring landonorris.com "What's Up On Socials".
 */
export function SocialsFanDeck({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const prefersReduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isDark = tone === 'dark';

  return (
    <section
      data-nav-theme={isDark ? 'light' : 'dark'}
      className={`relative overflow-hidden py-24 sm:py-32 ${
        isDark ? 'bg-[#111112] text-[#F4F4ED]' : 'bg-[#F4F4ED] text-[#282C20]'
      }`}
    >
      <LiveContourField mode="ambient" tone={isDark ? 'dark' : 'light'} />
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 text-center sm:px-8">
        {/* Minimalist line-art ball icon */}
        <div className="mb-5 flex justify-center">
          <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
            <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M15 11.5C20 18.5 20 29.5 15 36.5M33 11.5C28 18.5 28 29.5 33 36.5"
              stroke="#1DB954"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <SplitLineReveal>
          <h2 className="font-ln-display text-[3.1rem] font-extrabold leading-[0.86] sm:text-[4.6rem]">
            WHAT&apos;S UP
          </h2>
        </SplitLineReveal>
        <SplitLineReveal delay={0.08}>
          <span
            className={`block font-ln-serif text-[3.4rem] font-normal italic lowercase leading-[0.9] sm:text-[5rem] sm:uppercase ${
              isDark ? 'text-[#5EC97D]' : 'text-[#282C20]'
            }`}
          >
            on socials
          </span>
        </SplitLineReveal>

        {/* Desktop 7-card symmetrical fanned deck */}
        <div className="relative mx-auto mt-14 hidden h-[520px] max-w-[1160px] items-center justify-center md:flex">
          {SOCIAL_DECK_CARDS.map((card, i) => {
            const pose = FAN_LAYOUT[i];
            const isHovered = hoveredIdx === i;
            return (
              <motion.a
                key={card.id}
                href={SOCIAL_LINKS.playify.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${card.label} on Playify Instagram`}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                initial={
                  prefersReduced
                    ? { x: pose.x, y: pose.y, rotate: pose.rot, scale: pose.scale }
                    : { x: 0, y: 0, rotate: 0, scale: i === 3 ? 1 : 0.88, opacity: i === 3 ? 1 : 0 }
                }
                whileInView={{
                  x: pose.x,
                  y: isHovered ? pose.y - 26 : pose.y,
                  rotate: isHovered ? pose.rot * 0.4 : pose.rot,
                  scale: isHovered ? Math.min(1.06, pose.scale + 0.08) : pose.scale,
                  opacity: 1,
                }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.72,
                  delay: isHovered ? 0 : Math.abs(i - 3) * 0.06,
                  ease: [0.65, 0.05, 0, 1],
                }}
                style={{ zIndex: isHovered ? 30 : pose.z }}
                className="group absolute aspect-[3/5] w-[265px] overflow-hidden rounded-[44px] border border-white/10 bg-[#1B1E17] shadow-[0_28px_60px_rgba(0,0,0,0.28)]"
              >
                <img
                  src={withBasePath(card.image)}
                  alt={card.label}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent p-5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1DB954]">
                    @playify.in
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-[#F4F4ED]">{card.label}</p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Mobile horizontal swipe strip */}
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden">
          {SOCIAL_DECK_CARDS.slice(0, 5).map((card) => (
            <a
              key={card.id}
              href={SOCIAL_LINKS.playify.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-[3/4.6] w-[68vw] shrink-0 snap-center overflow-hidden rounded-[34px] bg-[#1B1E17] shadow-lg"
            >
              <img
                src={withBasePath(card.image)}
                alt={card.label}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-left">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1DB954]">
                  @playify.in
                </span>
                <p className="text-sm font-bold text-[#F4F4ED]">{card.label}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-10 font-ln-serif text-[1.75rem] italic sm:mt-8 sm:text-[2.1rem]">
          <BlockReveal color={isDark ? 'green' : 'dark'}>Follow Playify on social media</BlockReveal>
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-extrabold uppercase tracking-[0.14em]">
          <BlockReveal color={isDark ? 'green' : 'dark'} delay={0.08}>
            <a
              href={SOCIAL_LINKS.playify.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1DB954]"
            >
              <RollText>INSTAGRAM</RollText>
            </a>
          </BlockReveal>
          <BlockReveal color={isDark ? 'green' : 'dark'} delay={0.14}>
            <a
              href={SOCIAL_LINKS.playify.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1DB954]"
            >
              <RollText>YOUTUBE</RollText>
            </a>
          </BlockReveal>
          <BlockReveal color={isDark ? 'green' : 'dark'} delay={0.2}>
            <a
              href={SOCIAL_LINKS.playify.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#1DB954]"
            >
              <RollText>LINKEDIN</RollText>
            </a>
          </BlockReveal>
        </div>
      </div>
    </section>
  );
}
