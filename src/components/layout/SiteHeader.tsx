'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Smartphone, X } from 'lucide-react';
import {
  ActiveMenuScribble,
  LaurelCrest,
} from '@/components/brand/LandoMarks';
import { LiveContourField } from '@/components/home/LiveContourField';
import { LnButton, RollText } from '@/components/motion/MotionPrimitives';
import { SOCIAL_LINKS } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

type NavTheme = 'dark-ink' | 'light-ink';

const MENU_LINKS = [
  { href: '/', label: 'HOME', image: '/images/hero-player-cream.webp', alt: 'Playify athlete with cricket helmet' },
  { href: '/players/', label: 'PLAYERS', image: '/images/batter-night.webp', alt: 'Night cricket batter under floodlights' },
  { href: '/partners/', label: 'PARTNERS', image: '/images/qr-gate.webp', alt: 'QR code turf gate check-in' },
  { href: '/#download', label: 'DOWNLOAD', image: '/images/squad-celebration.webp', alt: 'Squad celebrating on rooftop turf' },
] as const;

const COLLAGE_LEFT = [
  { href: '/', image: '/images/hero-base.webp', aspect: 'aspect-[3/4]', isMascot: true },
  { href: '/partners/', image: '/images/turf-arena.webp', aspect: 'aspect-[4/3]', isMascot: false },
  { href: '/players/', image: '/images/sports-hall/football-reveal.webp', aspect: 'aspect-[4/3]', isMascot: false },
];

const COLLAGE_RIGHT = [
  { href: '/players/', image: '/images/sports-hall/box-cricket-reveal.webp', aspect: 'aspect-[4/3]', isMascot: false },
  { href: '/#download', image: '/images/squad-celebration.webp', aspect: 'aspect-[4/3]', isMascot: false },
  { href: '/partners/', image: '/images/qr-gate.webp', aspect: 'aspect-[3/4]', isMascot: false },
];

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const normalizedPath = pathname?.endsWith('/') ? pathname : `${pathname ?? ''}/`;
  const defaultInk: NavTheme =
    normalizedPath.startsWith('/players') ||
    normalizedPath.startsWith('/terms') ||
    normalizedPath.startsWith('/privacy')
      ? 'light-ink'
      : 'dark-ink';

  const [navTheme, setNavTheme] = useState<NavTheme>(defaultInk);

  // Sync ink color when switching sections with [data-nav-theme="light" | "dark"]
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNavTheme(defaultInk);
    setMenuOpen(false);
    setHoveredHref(null);

    const evaluate = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 60);

      const probeY = 42; // navbar centerline
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let matched: NavTheme | null = null;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = sec.dataset.navTheme === 'light' ? 'light-ink' : 'dark-ink';
        }
      });
      if (matched) setNavTheme(matched);
    };

    evaluate();
    window.addEventListener('scroll', evaluate, { passive: true });
    window.addEventListener('resize', evaluate, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, [defaultInk, normalizedPath]);

  // Lock body scroll & Escape key when overlay is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isLightInk = navTheme === 'light-ink';
  const activePreview = hoveredHref ?? normalizedPath;

  const isLinkActive = (href: string) => {
    if (href === '/') return normalizedPath === '/';
    if (href === '/#download') return false;
    if (href === '/partners/') return normalizedPath.startsWith('/partner');
    return normalizedPath.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] transition-colors duration-500 ${
          isLightInk ? 'text-[#F4F4ED]' : 'text-[#282C20]'
        }`}
      >
        <div className="flex h-[78px] w-full items-center justify-between px-4 sm:h-[88px] sm:px-8 lg:px-10">
          {/* Left: Clean Playify wordmark only (home tap target) */}
          <Link
            href="/"
            prefetch={false}
            aria-label="Playify Home"
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <span className="font-spotify text-[1.4rem] font-extrabold lowercase sm:text-[1.6rem]">
              <span className={isLightInk ? 'text-[#F4F4ED]' : 'text-[#282C20]'}>play</span>
              <span className="text-[#1DB954]">ify</span>
            </span>
          </Link>

          {/* Right: GET APP green CTA + adaptive two-line hamburger button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <LnButton
              label="GET APP"
              href="/#download"
              variant="green"
              size="sm"
              icon={<Smartphone className="h-4 w-4" />}
              className="h-11 px-3.5 text-[11px] sm:h-[50px] sm:px-5 sm:text-xs"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-menu"
              className={`group flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[6px] rounded-[10px] border transition-all duration-300 sm:h-[50px] sm:w-[50px] ${
                scrolledPastHero
                  ? isLightInk
                    ? 'border-[#F4F4ED] bg-[#F4F4ED] text-[#111112] hover:bg-[#1DB954] hover:border-[#1DB954]'
                    : 'border-[#1DB954] bg-[#1DB954] text-[#111112] hover:bg-[#282C20] hover:border-[#282C20] hover:text-[#F4F4ED]'
                  : isLightInk
                  ? 'border-[#F4F4ED]/40 bg-transparent text-[#F4F4ED] hover:bg-[#F4F4ED] hover:text-[#111112]'
                  : 'border-[#282C20]/35 bg-transparent text-[#282C20] hover:bg-[#282C20] hover:text-[#F4F4ED]'
              }`}
            >
              <span className="block h-[2px] w-5 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
              <span className="block h-[2px] w-3.5 -translate-x-[3px] bg-current transition-all duration-300 group-hover:w-5 group-hover:translate-x-0" />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN EDITORIAL MENU OVERLAY (mirrors landonorris.com .nav-menu-w) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.65, ease: [0.65, 0.05, 0, 1] }}
            className="fixed inset-0 z-[200] flex flex-col bg-[#282C20] text-[#F4F4ED]"
          >
            <LiveContourField mode="ambient" tone="dark" />

            {/* Overlay top bar */}
            <div className="relative z-10 flex h-[78px] shrink-0 items-center justify-between px-4 sm:h-[88px] sm:px-8 lg:px-10">
              <Link
                href="/"
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center"
              >
                <span className="font-spotify text-[1.4rem] font-extrabold lowercase sm:text-[1.6rem]">
                  <span className="text-[#F4F4ED]">play</span>
                  <span className="text-[#1DB954]">ify</span>
                </span>
              </Link>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <LnButton
                  label="GET APP"
                  href="/#download"
                  onClick={() => setMenuOpen(false)}
                  variant="green"
                  size="sm"
                  icon={<Smartphone className="h-4 w-4" />}
                  className="h-11 px-3.5 text-[11px] sm:h-[50px] sm:px-5 sm:text-xs"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] bg-[#F4F4ED] text-[#111112] transition-colors hover:bg-[#1DB954] sm:h-[50px] sm:w-[50px]"
                >
                  <X className="h-5 w-5 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Overlay body: 50% staggered vertical photo collage | 50% colossal uppercase nav */}
            <div className="relative z-10 grid flex-1 items-center gap-8 overflow-y-auto px-5 pb-8 pt-2 sm:px-8 lg:grid-cols-12 lg:px-10">
              {/* Left 50%: Staggered 2-col photo collage with hover counter-parallax */}
              <div className="hidden h-full max-h-[76vh] grid-cols-2 gap-4 overflow-hidden lg:col-span-6 lg:grid">
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          y:
                            hoveredHref === '/players/'
                              ? -16
                              : hoveredHref === '/partners/'
                              ? 14
                              : hoveredHref === '/#download'
                              ? -10
                              : 0,
                        }
                  }
                  transition={{ duration: 0.7, ease: [0.65, 0.05, 0, 1] }}
                  className="flex flex-col gap-4 pt-0"
                >
                  {COLLAGE_LEFT.map((item) => {
                    const active =
                      activePreview === item.href ||
                      (item.href === '/' && activePreview === '/');
                    return (
                      <div
                        key={item.image}
                        className={`relative overflow-hidden ${item.aspect} ${
                          item.isMascot
                            ? 'bg-[radial-gradient(circle_at_50%_40%,#2F3C29_0%,#1D231A_60%,#141712_100%)]'
                            : 'bg-[#1E2118]'
                        } transition-all duration-500 ${
                          active
                            ? 'scale-[1.01] opacity-100'
                            : 'opacity-40 grayscale contrast-110'
                        }`}
                      >
                        <img
                          src={withBasePath(item.image)}
                          alt=""
                          className={`h-full w-full ${
                            item.isMascot
                              ? 'object-contain object-bottom pt-4'
                              : 'object-cover object-top'
                          }`}
                        />
                      </div>
                    );
                  })}
                </motion.div>
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          y:
                            hoveredHref === '/players/'
                              ? 16
                              : hoveredHref === '/partners/'
                              ? -14
                              : hoveredHref === '/#download'
                              ? 10
                              : 0,
                        }
                  }
                  transition={{ duration: 0.7, ease: [0.65, 0.05, 0, 1] }}
                  className="flex flex-col gap-4 pt-12"
                >
                  {COLLAGE_RIGHT.map((item) => {
                    const active = activePreview === item.href;
                    return (
                      <div
                        key={item.image}
                        className={`relative overflow-hidden ${item.aspect} bg-[#1E2118] transition-all duration-500 ${
                          active
                            ? 'scale-[1.01] opacity-100'
                            : 'opacity-40 grayscale contrast-110'
                        }`}
                      >
                        <img
                          src={withBasePath(item.image)}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Right 50%: Giant uppercase Mona Sans links + sibling dimming + wavy active scribble */}
              <div className="flex flex-col items-start justify-between gap-10 lg:col-span-6 lg:pl-10">
                <nav aria-label="Main menu" className="flex w-full flex-col items-start gap-2 sm:gap-3">
                  {MENU_LINKS.map((link, idx) => {
                    const current = isLinkActive(link.href);
                    const dimmedBySibling = hoveredHref !== null && hoveredHref !== link.href;
                    return (
                      <motion.div
                        key={link.href}
                        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: dimmedBySibling ? 0.35 : 1, y: 0 }}
                        transition={{ duration: 0.35, delay: dimmedBySibling ? 0 : 0.06 + idx * 0.04, ease: [0.65, 0.05, 0, 1] }}
                        onMouseEnter={() => setHoveredHref(link.href)}
                        onMouseLeave={() => setHoveredHref(null)}
                        className="relative"
                      >
                        <Link
                          href={link.href}
                          prefetch={false}
                          onClick={() => setMenuOpen(false)}
                          className={`group relative inline-block font-ln-display text-[3rem] font-extrabold leading-[0.94] transition-colors duration-300 sm:text-[4.25rem] xl:text-[5rem] ${
                            current
                              ? 'text-[#B4B8A5]'
                              : 'text-[#F4F4ED] hover:text-[#1DB954]'
                          }`}
                        >
                          <RollText>{link.label}</RollText>
                          {current && (
                            <span className="pointer-events-none absolute inset-x-[-6%] top-1/2 -translate-y-1/2">
                              <ActiveMenuScribble className="h-5 w-full sm:h-7" />
                            </span>
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="flex w-full flex-col items-start gap-6 border-t border-[#DDE1D2]/15 pt-6">
                  <LaurelCrest subtitle="PLAYIFY BY CORE2WEB" className="text-[#DDE1D2]" />

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.12em] text-[#DDE1D2]/85">
                    <a
                      href={SOCIAL_LINKS.playify.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1DB954]"
                    >
                      <RollText>INSTAGRAM</RollText>
                    </a>
                    <a
                      href={SOCIAL_LINKS.playify.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1DB954]"
                    >
                      <RollText>YOUTUBE</RollText>
                    </a>
                    <a
                      href={SOCIAL_LINKS.playify.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1DB954]"
                    >
                      <RollText>LINKEDIN</RollText>
                    </a>
                    <a
                      href={withBasePath('/privacypolicy.html')}
                      className="transition-colors hover:text-[#1DB954]"
                    >
                      <RollText>PRIVACY</RollText>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
