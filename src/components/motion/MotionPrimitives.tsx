'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Universal rolling-text primitive: on hover of the element (or parent `.group`),
 * the text slides crisply upward while a duplicate rolls in from below.
 */
export function RollText({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`ln-text-roll ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/**
 * Playify green (#1DB954) knockout splash & route transition:
 * punches the word "playify" as a true transparent SVG <mask> window over the live page,
 * shows "LOADING PLAYIFY" beneath, then zooms massively through the hollow letters into the site.
 */
export function PageTransitionCurtain() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'solid' | 'reveal' | 'zoom' | 'done'>(
    prefersReduced ? 'done' : 'solid'
  );
  const [runKey, setRunKey] = useState(0);
  const firstRender = useRef(true);

  useEffect(() => {
    if (prefersReduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase('done');
      return;
    }

    const isInitial = firstRender.current;
    firstRender.current = false;

    setRunKey((k) => k + 1);
    setPhase('solid');

    const revealMs = isInitial ? 520 : 200;
    const zoomMs = isInitial ? 1050 : 560;
    const doneMs = isInitial ? 2150 : 1550;

    const revealTimer = window.setTimeout(() => setPhase('reveal'), revealMs);
    const zoomTimer = window.setTimeout(() => setPhase('zoom'), zoomMs);
    const doneTimer = window.setTimeout(() => setPhase('done'), doneMs);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(zoomTimer);
      window.clearTimeout(doneTimer);
    };
  }, [pathname, prefersReduced]);

  if (prefersReduced || phase === 'done') return null;

  const isTransparent = phase === 'reveal' || phase === 'zoom';
  const isZooming = phase === 'zoom';

  return (
    <motion.div
      key={runKey}
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={{
        duration: isZooming ? 0.35 : 0.01,
        delay: isZooming ? 0.72 : 0,
        ease: [0.65, 0.05, 0, 1],
      }}
      className="pointer-events-none fixed inset-0 z-[320] overflow-hidden"
    >
      {/* Full-viewport Playify green overlay: solid #111112 text -> fades transparent -> zooms through */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <mask id={`playify-knockout-${runKey}`} maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1440" height="900" fill="#ffffff" />
            <motion.g
              initial={{ scale: 1 }}
              animate={{ scale: isZooming ? 46 : 1 }}
              transition={{
                duration: isZooming ? 1.0 : 0.01,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{ transformOrigin: '720px 450px' }}
            >
              <text
                x="720"
                y="450"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#000000"
                style={{
                  fontFamily: 'var(--font-poppins), ui-sans-serif, sans-serif',
                  fontSize: '74px',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                }}
              >
                playify
              </text>
            </motion.g>
          </mask>
        </defs>

        {/* Green curtain with cutout hole */}
        <rect
          x="0"
          y="0"
          width="1440"
          height="900"
          fill="#1DB954"
          mask={`url(#playify-knockout-${runKey})`}
        />

        {/* Identically aligned solid dark text that shows first, then dissolves away to expose the hole */}
        <motion.text
          x="720"
          y="450"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#111112"
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransparent ? 0 : 1 }}
          transition={{ duration: 0.42, ease: [0.65, 0.05, 0, 1] }}
          style={{
            fontFamily: 'var(--font-poppins), ui-sans-serif, sans-serif',
            fontSize: '74px',
            fontWeight: 800,
            letterSpacing: '-0.04em',
          }}
        >
          playify
        </motion.text>
      </svg>

      {/* Bottom centered loader caption */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: isZooming ? 0 : 1, y: isZooming ? 12 : 0 }}
        transition={{ duration: 0.35, ease: [0.65, 0.05, 0, 1] }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 text-center"
      >
        <span className="font-ln-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#111112]">
          LOAD PLAYIFY
        </span>
      </motion.div>
    </motion.div>
  );
}

/**
 * Right-edge micro scroll progress rail that softly fades in while scrolling.
 */
export function ScrollProgressRail() {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    let hideTimer: number | undefined;
    const unsub = scrollY.on('change', (latest) => {
      if (latest > 40) {
        setActive(true);
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => setActive(false), 1100);
      } else {
        setActive(false);
      }
    });
    return () => {
      unsub();
      window.clearTimeout(hideTimer);
    };
  }, [scrollY]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-2.5 top-1/2 z-[110] hidden h-[32vh] w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-[#282C20]/20 transition-opacity duration-500 sm:block ${
        active ? 'opacity-100' : 'opacity-20'
      }`}
    >
      <motion.div
        style={{ scaleY, transformOrigin: '0% 0%' }}
        className="h-full w-full rounded-full bg-[#1DB954]"
      />
    </div>
  );
}

/**
 * Signature landonorris.com `data-anim-high` block highlight wipe reveal:
 * a solid colored rectangular bar sweeps left-to-right over the text (scaleX 0 -> 1),
 * snaps the text visible beneath at peak coverage, and retracts to the right (scaleX 1 -> 0).
 */
export function BlockReveal({
  children,
  color = 'green',
  delay = 0,
  className = '',
  inline = false,
}: {
  children: React.ReactNode;
  color?: 'green' | 'soft' | 'dark' | 'cream';
  delay?: number;
  className?: string;
  inline?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const bgColor = {
    green: '#1DB954',
    soft: '#5EC97D',
    dark: '#282C20',
    cream: '#F4F4ED',
  }[color];

  if (prefersReduced) {
    return inline ? (
      <span className={className}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  return (
    <span
      ref={ref}
      className={`relative overflow-hidden ${inline ? 'inline-block align-baseline' : 'inline-block'} ${className}`}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.01, delay: delay + 0.28 }}
        className={inline ? 'inline' : 'block'}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, originX: 0 }}
        animate={
          inView
            ? {
                scaleX: [0, 1, 1, 0],
                originX: [0, 0, 1, 1],
              }
            : { scaleX: 0, originX: 0 }
        }
        transition={{
          duration: 0.68,
          delay,
          times: [0, 0.42, 0.56, 1],
          ease: [0.65, 0.05, 0, 1],
        }}
        style={{ backgroundColor: bgColor }}
        className="pointer-events-none absolute inset-0 z-10"
      />
    </span>
  );
}

/**
 * Masked block-wipe reveal for featured photography (mirrors BlockReveal text wipes).
 */
export function ImageReveal({
  children,
  color = 'green',
  delay = 0,
  direction = 'horizontal',
  className = '',
}: {
  children: React.ReactNode;
  color?: 'green' | 'soft' | 'dark' | 'cream';
  delay?: number;
  direction?: 'horizontal' | 'vertical';
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.14 });

  const bgColor = {
    green: '#1DB954',
    soft: '#5EC97D',
    dark: '#282C20',
    cream: '#F4F4ED',
  }[color];

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const isVert = direction === 'vertical';

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
        transition={{
          opacity: { duration: 0.01, delay: delay + 0.3 },
          scale: { duration: 0.9, delay: delay + 0.25, ease: [0.65, 0.05, 0, 1] },
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={isVert ? { scaleY: 0, originY: 1 } : { scaleX: 0, originX: 0 }}
        animate={
          inView
            ? isVert
              ? { scaleY: [0, 1, 1, 0], originY: [1, 1, 0, 0] }
              : { scaleX: [0, 1, 1, 0], originX: [0, 0, 1, 1] }
            : isVert
            ? { scaleY: 0, originY: 1 }
            : { scaleX: 0, originX: 0 }
        }
        transition={{
          duration: 0.78,
          delay,
          times: [0, 0.42, 0.56, 1],
          ease: [0.65, 0.05, 0, 1],
        }}
        style={{ backgroundColor: bgColor }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </div>
  );
}

/**
 * Masked line-reveal typographic entrance (observes stationary outer box).
 */
export function SplitLineReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const show = immediate || inView;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '108%', opacity: 0.25 }}
        animate={show ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.25 }}
        transition={{ duration: 0.78, delay, ease: [0.65, 0.05, 0, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle editorial reveal respecting reduced motion.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.65, 0.05, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-velocity skew wrapper adding subtle motorsport momentum to marquees.
 */
export function VelocityTrack({
  children,
  className = '',
  maxSkew = 3.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxSkew?: number;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-maxSkew, maxSkew]);

  return (
    <motion.div style={prefersReduced ? undefined : { skewX }} className={className}>
      {children}
    </motion.div>
  );
}

interface LnButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'green' | 'dark' | 'light' | 'outline-light' | 'outline-dark';
  size?: 'sm' | 'md' | 'icon';
  icon?: React.ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

const BTN_VARIANTS = {
  green: 'bg-[#1DB954] text-[#111112] border border-[#1DB954] hover:bg-[#17a348]',
  dark: 'bg-[#282C20] text-[#F4F4ED] border border-[#282C20] hover:bg-[#111112]',
  light: 'bg-[#F4F4ED] text-[#111112] border border-[#F4F4ED] hover:bg-[#1DB954] hover:border-[#1DB954]',
  'outline-light':
    'bg-transparent text-[#F4F4ED] border border-[#F4F4ED]/35 hover:border-[#1DB954] hover:text-[#1DB954]',
  'outline-dark':
    'bg-transparent text-[#282C20] border border-[#282C20]/30 hover:border-[#282C20] hover:bg-[#282C20] hover:text-[#F4F4ED]',
} as const;

/**
 * Tactile text-roll CTA button mirroring landonorris.com `.btn-w`.
 */
export function LnButton({
  label,
  href,
  onClick,
  variant = 'green',
  size = 'md',
  icon,
  className = '',
  external = false,
  ariaLabel,
}: LnButtonProps) {
  const sizeClass =
    size === 'icon'
      ? 'h-12 w-12 p-0 sm:h-[52px] sm:w-[52px]'
      : size === 'sm'
      ? 'h-11 px-4 text-xs sm:h-[46px] sm:px-4'
      : 'h-12 px-5 text-xs sm:h-[52px] sm:px-6 sm:text-[13px]';

  const inner = (
    <>
      {size !== 'icon' && <RollText>{label}</RollText>}
      {icon && (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  );

  const classes = `ln-btn group ${BTN_VARIANTS[variant]} ${sizeClass} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel ?? label}
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        prefetch={false}
        aria-label={ariaLabel ?? label}
        className={classes}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className={classes}
    >
      {inner}
    </button>
  );
}
