'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Architectural editorial cricket telemetry around the mascot helmet:
 * - Hairline wagon-wheel pitch reticle with degree ticks & zone labels
 * - Delicate masked dotted shot trajectory ending in a minimal seam-ball marker
 * - Italic Instrument Serif boundary callouts ("6 / MAX 88M" & "4 / COVER 134 KM/H")
 * No heavy cartoon outlines or sticker shadows — matches landonorris.com restraint.
 */
export function CricketRevealHUD({
  strength,
  variant = 'both',
}: {
  strength: number;
  variant?: 'six' | 'four' | 'both';
}) {
  const active = Math.max(0, Math.min(1, strength));
  const showSix = active > 0.1 && (variant === 'six' || variant === 'both');
  const showFour = active > 0.1 && (variant === 'four' || variant === 'both');

  const degreeTicks = Array.from({ length: 12 }, (_, i) => (i * 30 * Math.PI) / 180);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none"
    >
      {/* Hairline wagon-wheel pitch reticle + masked trajectory arc */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        style={{ opacity: 0.22 + active * 0.68 }}
        className="absolute inset-0 h-full w-full transition-opacity duration-300"
      >
        {/* Outer & inner concentric pitch rings */}
        <circle cx="300" cy="272" r="236" stroke="#282C20" strokeWidth="0.9" opacity="0.22" />
        <circle
          cx="300"
          cy="272"
          r="222"
          stroke="#1DB954"
          strokeWidth="0.95"
          strokeDasharray="2 6"
          opacity="0.58"
        />
        <circle cx="300" cy="272" r="154" stroke="#282C20" strokeWidth="0.75" opacity="0.16" />

        {/* Radial degree ticks around outer perimeter */}
        {degreeTicks.map((rad, idx) => {
          const r1 = 232;
          const r2 = idx % 3 === 0 ? 243 : 239;
          return (
            <line
              key={idx}
              x1={300 + Math.cos(rad) * r1}
              y1={272 + Math.sin(rad) * r1}
              x2={300 + Math.cos(rad) * r2}
              y2={272 + Math.sin(rad) * r2}
              stroke={idx % 3 === 0 ? '#1DB954' : '#282C20'}
              strokeWidth={idx % 3 === 0 ? '1.3' : '0.8'}
              opacity={idx % 3 === 0 ? 0.65 : 0.28}
            />
          );
        })}

        {/* Axis hairlines */}
        <line x1="300" y1="22" x2="300" y2="522" stroke="#282C20" strokeWidth="0.7" opacity="0.16" />
        <line x1="50" y1="272" x2="550" y2="272" stroke="#282C20" strokeWidth="0.7" opacity="0.16" />

        {/* Delicate wagon-wheel shot vectors with hollow ring endpoints */}
        {[
          { x: 174, y: 122, color: '#282C20', w: 1.2 },
          { x: 118, y: 214, color: '#1DB954', w: 1.3 },
          { x: 472, y: 162, color: '#1DB954', w: 1.4 },
          { x: 454, y: 356, color: '#282C20', w: 1.2 },
          { x: 168, y: 374, color: '#1DB954', w: 1.1 },
          { x: 486, y: 296, color: '#1DB954', w: 1.2 },
        ].map((ray, i) => (
          <g key={i}>
            <motion.line
              x1="300"
              y1="272"
              x2={ray.x}
              y2={ray.y}
              stroke={ray.color}
              strokeWidth={ray.w}
              strokeLinecap="round"
              opacity={0.72}
              initial={false}
              animate={{ pathLength: 0.22 + active * 0.78 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
            />
            <circle
              cx={ray.x}
              cy={ray.y}
              r="3"
              fill="#F6F6F1"
              stroke={ray.color}
              strokeWidth="1.2"
              opacity={0.2 + active * 0.75}
            />
          </g>
        ))}

        {/* Micro zone labels positioned delicately on outer arc (hidden on narrow phones) */}
        <g
          className="hidden sm:block"
          fill="#282C20"
          opacity={0.42}
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          <text x="122" y="108" textAnchor="end">
            MID-OFF
          </text>
          <text x="480" y="156" textAnchor="start">
            COVER
          </text>
          <text x="136" y="346" textAnchor="end">
            DEEP SQ
          </text>
          <text x="488" y="370" textAnchor="start">
            FINE LEG
          </text>
        </g>

        {/* True-dashed trajectory arc revealed cleanly via mask */}
        <defs>
          <mask id="traj-reveal-mask">
            <motion.path
              d="M 56 446 Q 252 68 514 114"
              stroke="#ffffff"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              initial={false}
              animate={{ pathLength: 0.14 + active * 0.86 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </mask>
        </defs>
        <path
          d="M 56 446 Q 252 68 514 114"
          stroke="#282C20"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          strokeLinecap="round"
          mask="url(#traj-reveal-mask)"
          opacity={active > 0.08 ? 0.65 : 0.16}
        />

        {/* Minimal geometric seam-ball marker (replaces thick cartoon ball) */}
        <motion.g
          initial={false}
          animate={{
            scale: active > 0.16 ? 1 : 0.72,
            opacity: active > 0.16 ? 1 : 0.25,
            x: (active - 0.5) * 10,
            y: -(active - 0.5) * 8,
          }}
          style={{ transformOrigin: '520px 116px' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle
            cx="520"
            cy="116"
            r="16"
            stroke="#1DB954"
            strokeWidth="0.9"
            opacity="0.55"
          />
          <circle cx="520" cy="116" r="10.5" fill="#9E2D26" />
          <path
            d="M 513 109 Q 520 116 514 124"
            stroke="#F6F6F1"
            strokeWidth="1"
            strokeDasharray="1.8 1.8"
            fill="none"
          />
        </motion.g>
      </svg>

      {/* Editorial Left Boundary Readout: italic serif "6" + hairline metric */}
      <motion.div
        initial={false}
        animate={{
          opacity: showSix ? Math.min(1, 0.25 + active * 0.8) : 0.2,
          y: showSix ? 0 : 8,
        }}
        transition={{ duration: 0.35, ease: [0.65, 0.05, 0, 1] }}
        className="absolute left-[1%] top-[12%] flex flex-col items-end sm:left-[-7%] sm:top-[13%]"
      >
        <div className="flex items-start gap-1.5">
          <span className="mt-3 h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
          <span className="font-ln-serif text-[4.4rem] italic leading-[0.82] tracking-[-0.04em] text-[#282C20] sm:text-[6.2rem]">
            6
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2 border-t border-[#282C20]/20 pt-1">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#282C20]/60 sm:text-[9px]">
            MAX &middot; 88M
          </span>
        </div>
      </motion.div>

      {/* Editorial Right Boundary Readout: italic serif "4" + hairline metric */}
      <motion.div
        initial={false}
        animate={{
          opacity: showFour ? Math.min(1, 0.25 + active * 0.8) : 0.2,
          y: showFour ? 0 : 10,
        }}
        transition={{ duration: 0.35, ease: [0.65, 0.05, 0, 1] }}
        className="absolute right-[1%] top-[43%] flex flex-col items-start sm:right-[-8%] sm:top-[42%]"
      >
        <div className="flex items-start gap-1.5">
          <span className="font-ln-serif text-[4.2rem] italic leading-[0.82] tracking-[-0.04em] text-[#282C20] sm:text-[5.8rem]">
            4
          </span>
          <span className="mt-3 h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
        </div>
        <div className="mt-1 flex items-center gap-2 border-t border-[#282C20]/20 pt-1">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#282C20]/60 sm:text-[9px]">
            COVER &middot; 134 KM/H
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Viewport-edge hairline architectural cricket cards (THIS OVER + innings summary card).
 * Clear of mascot sleeves on laptop & desktop viewports.
 */
export function CricketScoreCards({ strength }: { strength: number }) {
  const active = Math.max(0, Math.min(1, strength));

  return (
    <>
      {/* Bottom-left: refined hairline THIS OVER readout */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: 0.52 + active * 0.48,
          y: active > 0.12 ? 0 : 4,
        }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute bottom-6 left-6 z-20 hidden select-none flex-col gap-2 border border-[#282C20]/15 bg-[#F6F6F1]/75 px-3.5 py-2.5 backdrop-blur-[2px] lg:flex xl:bottom-8 xl:left-10"
      >
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#282C20]/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
            THIS OVER
          </span>
          <span className="font-ln-display text-[9px] font-bold tabular-nums tracking-[0.12em] text-[#282C20]/50">
            18.4
          </span>
        </div>
        <div className="flex items-center">
          {['1', '•', '4', '•', '6', '•'].map((val, idx) => {
            const isBoundary = val === '4' || val === '6';
            const isDot = val === '•';
            return (
              <React.Fragment key={idx}>
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold tabular-nums ${
                    isBoundary
                      ? 'border border-[#1DB954] bg-[#1DB954] text-[#111112]'
                      : isDot
                      ? 'border border-[#282C20]/20 bg-transparent text-[#282C20]/45'
                      : 'border border-[#282C20]/25 bg-[#F6F6F1] text-[#282C20]'
                  }`}
                >
                  {val}
                </span>
                {idx < 5 && <span className="h-px w-2 bg-[#282C20]/20" />}
              </React.Fragment>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom-right: refined architectural match card symmetrically aligned with THIS OVER */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: 0.55 + active * 0.45,
          y: active > 0.12 ? 0 : 4,
        }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute bottom-6 right-6 z-20 hidden w-[166px] select-none flex-col border border-[#282C20]/15 bg-[#F6F6F1]/75 px-3.5 py-2.5 backdrop-blur-[2px] lg:flex xl:bottom-8 xl:right-10"
      >
        {/* Tiny architectural emerald corner ticks */}
        <span className="absolute -left-px -top-px h-2 w-2 border-l-2 border-t-2 border-[#1DB954]" />
        <span className="absolute -bottom-px -right-px h-2 w-2 border-b-2 border-r-2 border-[#1DB954]" />

        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1 leading-none">
            <span className="font-ln-serif text-[2.15rem] italic leading-none tracking-[-0.03em] text-[#282C20]">
              54
            </span>
            <span className="font-ln-display text-sm font-bold text-[#1DB954]">*</span>
            <span className="ml-0.5 text-[11px] font-semibold tabular-nums text-[#282C20]/55">
              (32)
            </span>
          </div>
          <span className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#282C20]/45">
            RUNS
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-[#282C20]/12 pt-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#282C20]/50">
              SR
            </span>
            <span className="rounded-sm bg-[#1DB954] px-1.5 py-0.5 font-ln-display text-[9.5px] font-extrabold tabular-nums text-[#111112]">
              168.8
            </span>
          </div>
          <span className="text-[9px] font-bold tabular-nums text-[#282C20]/60">
            RR 9.42
          </span>
        </div>
      </motion.div>
    </>
  );
}
