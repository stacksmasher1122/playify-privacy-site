'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlayifySignature, ReturnArrowIcon } from '@/components/brand/LandoMarks';
import { BlockReveal, LnButton, RollText } from '@/components/motion/MotionPrimitives';
import { ECOSYSTEM_PARTNERS, SOCIAL_LINKS } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

export function SiteFooter() {
  const pathname = usePathname();
  const normalized = pathname?.endsWith('/') ? pathname : `${pathname ?? ''}/`;
  const darkOuter =
    normalized.startsWith('/players') ||
    normalized.startsWith('/terms') ||
    normalized.startsWith('/privacy');

  return (
    <footer
      data-nav-theme="light"
      className={`relative overflow-hidden pt-20 sm:pt-28 ${
        darkOuter ? 'ln-footer-bloom-dark' : 'ln-footer-bloom-light'
      }`}
    >
      {/* Outer #1DB954 frame wrapping cockpit-masked #282C20 olive card */}
      <div className="relative mx-auto max-w-[1440px] px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative text-[#F4F4ED]">
          <div className="relative overflow-hidden rounded-t-[28px] bg-[#282C20] sm:rounded-t-[40px]">
          {/* Raised center top ear/notch tab in #1DB954 mirroring landonorris.com footer mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto hidden h-7 w-52 rounded-b-[22px] bg-[#1DB954] sm:block"
          />

          {/* Center statement + handwritten green signature */}
          <div className="relative z-20 px-6 pt-12 text-center sm:pt-10">
            <div className="relative mx-auto inline-block">
              <div className="pointer-events-none mb-1 flex justify-center sm:mb-2">
                <PlayifySignature color="#1DB954" className="w-32 sm:w-40" />
              </div>
              <h2 className="font-ln-display text-[2.4rem] font-extrabold leading-[0.88] text-[#F4F4ED] sm:text-[4.2rem] lg:text-[5rem]">
                <BlockReveal color="green">ALWAYS BRINGING</BlockReveal>
                <br />
                <BlockReveal color="green" delay={0.12}>
                  THE{' '}
                  <span className="font-ln-serif text-[1.12em] font-normal italic text-[#5EC97D] lowercase sm:uppercase">
                    game.
                  </span>
                </BlockReveal>
              </h2>
            </div>
          </div>

          {/* Symmetric columns: PAGES (left) | Rising Helmet Hero (center) | FOLLOW ON (right) */}
          <div className="relative z-10 mt-6 grid min-h-[380px] grid-cols-1 items-center gap-10 px-6 pb-28 sm:mt-4 sm:min-h-[440px] sm:grid-cols-12 sm:px-12 sm:pb-24 lg:px-16">
            {/* Left nav column */}
            <div className="order-2 flex flex-col items-center gap-3 text-center sm:order-1 sm:col-span-3 sm:items-start sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B4B8A5]">
                Pages
              </span>
              <nav aria-label="Footer navigation" className="flex flex-col gap-2 text-sm font-extrabold uppercase tracking-[0.04em]">
                <BlockReveal color="green" delay={0.05}>
                  <Link href="/" prefetch={false} className="transition-colors hover:text-[#1DB954]">
                    <RollText>HOME</RollText>
                  </Link>
                </BlockReveal>
                <BlockReveal color="green" delay={0.1}>
                  <Link
                    href="/players/"
                    prefetch={false}
                    className="transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>PLAYERS</RollText>
                  </Link>
                </BlockReveal>
                <BlockReveal color="green" delay={0.15}>
                  <Link
                    href="/partners/"
                    prefetch={false}
                    className="transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>PARTNERS</RollText>
                  </Link>
                </BlockReveal>
                <BlockReveal color="green" delay={0.2}>
                  <Link
                    href="/#download"
                    prefetch={false}
                    className="text-[#1DB954] transition-opacity hover:opacity-80"
                  >
                    <RollText>GET THE APP</RollText>
                  </Link>
                </BlockReveal>
              </nav>
            </div>

            {/* Center rising matte-black carbon helmet */}
            <div className="order-1 flex justify-center sm:order-2 sm:col-span-6">
              <div className="relative w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[430px]">
                <img
                  src={withBasePath('/images/footer-helmet-dark.webp')}
                  alt="Matte carbon cricket helmet with Playify emerald stripe"
                  className="h-auto w-full object-contain select-none"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 74% at 50% 48%, black 52%, transparent 94%)',
                    maskImage:
                      'radial-gradient(ellipse 68% 74% at 50% 48%, black 52%, transparent 94%)',
                  }}
                />
              </div>
            </div>

            {/* Right socials column */}
            <div className="order-3 flex flex-col items-center gap-3 text-center sm:col-span-3 sm:items-end sm:text-right">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B4B8A5]">
                Follow On
              </span>
              <div className="flex flex-col gap-2 text-sm font-extrabold uppercase tracking-[0.04em]">
                <BlockReveal color="green" delay={0.05}>
                  <a
                    href={SOCIAL_LINKS.playify.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>INSTAGRAM</RollText>
                  </a>
                </BlockReveal>
                <BlockReveal color="green" delay={0.1}>
                  <a
                    href={SOCIAL_LINKS.playify.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>YOUTUBE</RollText>
                  </a>
                </BlockReveal>
                <BlockReveal color="green" delay={0.15}>
                  <a
                    href={SOCIAL_LINKS.playify.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>LINKEDIN</RollText>
                  </a>
                </BlockReveal>
                <BlockReveal color="green" delay={0.2}>
                  <a
                    href={SOCIAL_LINKS.core2web.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B4B8A5] transition-colors hover:text-[#1DB954]"
                  >
                    <RollText>CORE2WEB</RollText>
                  </a>
                </BlockReveal>
              </div>
            </div>
          </div>

          {/* Running #1DB954 ecosystem marquee bar behind bottom edge */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[76px] z-0 overflow-hidden bg-[#1DB954] py-2.5 text-[#111112] sm:bottom-[86px]"
          >
            <div className="ln-marquee-left ln-marquee-fast items-center gap-10">
              {[...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS].map(
                (label, idx) => (
                  <span
                    key={`${label}-${idx}`}
                    className="inline-flex items-center gap-10 whitespace-nowrap font-ln-display text-sm font-extrabold tracking-[0.06em]"
                  >
                    <span>{label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111112]" />
                  </span>
                )
              )}
            </div>
          </div>

          {/* Centered flat CTA overlapping bottom strip (no glow) */}
          <div className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2 sm:bottom-6">
            <LnButton
              label="GET THE APP"
              href="/#download"
              variant="green"
              size="md"
              icon={<ReturnArrowIcon className="h-4 w-4" />}
              className="whitespace-nowrap"
            />
          </div>

          {/* Flush bottom-left & bottom-right chamfered #1DB954 corner tabs (zero fractional-DPI gap) */}
          <div className="relative z-20 -mb-[2px] hidden items-end justify-between bg-[#282C20] pb-[2px] sm:flex">
            <div
              className="bg-[#1DB954] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#111112]"
              style={{ clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 100%, 0 100%)' }}
            >
              © 2026 Playify by Core2Web
            </div>
            <div
              className="flex items-center gap-5 bg-[#1DB954] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#111112]"
              style={{ clipPath: 'polygon(22px 0, 100% 0, 100% 100%, 0 100%)' }}
            >
              <a
                href={withBasePath('/privacypolicy.html')}
                className="transition-opacity hover:opacity-70"
              >
                <RollText>Privacy Policy</RollText>
              </a>
              <Link
                href="/terms/"
                prefetch={false}
                className="transition-opacity hover:opacity-70"
              >
                <RollText>Terms</RollText>
              </Link>
            </div>
          </div>

          {/* Mobile legal bar */}
          <div className="relative z-20 -mb-[2px] mt-10 flex flex-col items-center gap-2 bg-[#1DB954] px-4 py-3 text-[11px] font-extrabold uppercase tracking-[0.05em] text-[#111112] sm:hidden">
            <span>© 2026 Playify by Core2Web</span>
            <div className="flex gap-5">
              <a href={withBasePath('/privacypolicy.html')}><RollText>Privacy Policy</RollText></a>
              <Link href="/terms/" prefetch={false}>
                <RollText>Terms</RollText>
              </Link>
            </div>
          </div>
          </div>
          {/* Solid #1DB954 seam-killer bridging fractional-DPI subpixel gap below olive card */}
          <div aria-hidden="true" className="pointer-events-none relative z-30 -mt-[2px] h-[4px] w-full bg-[#1DB954]" />
        </div>
      </div>
    </footer>
  );
}
