'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Smartphone } from 'lucide-react';
import QRCode from 'qrcode';
import {
  BlockReveal,
  ImageReveal,
  RollText,
  SplitLineReveal,
} from '@/components/motion/MotionPrimitives';
import { LiveContourField } from '@/components/home/LiveContourField';
import { ReturnArrowIcon } from '@/components/brand/LandoMarks';
import { PLAY_STORE_URLS } from '@/data/playifyData';
import { withBasePath } from '@/lib/paths';

function buildQrSvgPath(url: string) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const { size } = qr.modules;
  const segments: string[] = [];

  for (let row = 0; row < size; row++) {
    let col = 0;
    while (col < size) {
      if (!qr.modules.get(row, col)) {
        col++;
        continue;
      }
      const startCol = col;
      while (col < size && qr.modules.get(row, col)) {
        col++;
      }
      segments.push(`M${startCol} ${row}h${col - startCol}v1h-${col - startCol}z`);
    }
  }

  return { size, pathData: segments.join('') };
}

function ScannableQr({ url, label }: { url: string; label: string }) {
  const { size, pathData } = useMemo(() => buildQrSvgPath(url), [url]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="h-32 w-32 text-[#F4F4ED] sm:h-36 sm:w-36"
      role="img"
      aria-label={`${label} Google Play QR code`}
      data-qr-url={url}
    >
      <path d={pathData} fill="currentColor" />
    </svg>
  );
}

/**
 * Store / Download spread mirroring landonorris.com "LANDO STORE / WORLD DRIVERS' CHAMPION":
 * warm cream canvas, asymmetric editorial photo collage, dark olive floating scannable QR card.
 */
export function StoreDownloadSection({
  defaultApp = 'player',
  tone = 'light',
}: {
  defaultApp?: 'player' | 'partner';
  tone?: 'light' | 'dark';
}) {
  const prefersReduced = useReducedMotion();
  const [selectedApp, setSelectedApp] = useState<'player' | 'partner'>(defaultApp);
  const [iosNotice, setIosNotice] = useState('');

  const isDark = tone === 'dark';
  const appLabel = selectedApp === 'player' ? 'Playify App' : 'Playify Partner';
  const activeUrl = PLAY_STORE_URLS[selectedApp];
  const appDesc =
    selectedApp === 'player'
      ? 'Instant turf discovery, live ball-by-ball scoring, squad brackets, and flex stats.'
      : 'Single-calendar booking sync, dynamic peak rates, QR gate check-in, and staff shifts.';

  return (
    <section
      id="download"
      data-nav-theme={isDark ? 'light' : 'dark'}
      className={`relative overflow-hidden py-24 sm:py-32 ${
        isDark ? 'bg-[#111112] text-[#F4F4ED]' : 'bg-[#F4F4ED] text-[#282C20]'
      }`}
    >
      <LiveContourField mode="ambient" tone={isDark ? 'dark' : 'light'} />
      <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* Left editorial typography + real store CTAs */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] opacity-75">
            <Smartphone className="h-3.5 w-3.5 text-[#1DB954]" />
            <span>PLAYIFY APPS</span>
          </div>

          <SplitLineReveal>
            <h2 className="mt-4 font-ln-display text-[3.4rem] font-extrabold leading-[0.86] sm:text-[4.6rem]">
              AAJA
            </h2>
          </SplitLineReveal>
          <SplitLineReveal delay={0.08}>
            <span
              className={`block font-ln-serif text-[3.8rem] font-normal italic lowercase leading-[0.9] sm:text-[5rem] sm:uppercase ${
                isDark ? 'text-[#5EC97D]' : 'text-[#282C20]'
              }`}
            >
              khelne.
            </span>
          </SplitLineReveal>

          {/* Minimal Player / Partner toggle */}
          <div
            role="group"
            aria-label="Choose app to download"
            className={`mt-7 inline-flex rounded-[8px] border p-1 ${
              isDark
                ? 'border-[#F4F4ED]/20 bg-[#1B1E17]'
                : 'border-[#282C20]/20 bg-[#EFEFE5]'
            }`}
          >
            {(['player', 'partner'] as const).map((key) => {
              const active = selectedApp === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedApp(key);
                    setIosNotice('');
                  }}
                  className={`cursor-pointer rounded-[6px] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? 'bg-[#1DB954] text-[#111112]'
                      : isDark
                      ? 'text-[#DDE1D2]/75 hover:text-[#F4F4ED]'
                      : 'text-[#282C20]/70 hover:text-[#282C20]'
                  }`}
                >
                  <RollText>{key === 'player' ? 'Player App' : 'Partner App'}</RollText>
                </button>
              );
            })}
          </div>

          <p
            className={`mt-5 max-w-md text-base leading-relaxed sm:text-[1.05rem] ${
              isDark ? 'text-[#DDE1D2]/80' : 'text-[#282C20]/80'
            }`}
          >
            <BlockReveal color={isDark ? 'green' : 'dark'} delay={0.12} inline>
              <strong className={isDark ? 'text-[#F4F4ED]' : 'text-[#282C20]'}>{appLabel}.</strong>{' '}
              {appDesc}
            </BlockReveal>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ln-btn group h-[52px] bg-[#1DB954] px-6 text-xs text-[#111112] hover:bg-[#17a348]"
            >
              <span className="ln-btn-roll">
                <span>GOOGLE PLAY</span>
                <span aria-hidden="true">GOOGLE PLAY</span>
              </span>
              <ReturnArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() =>
                setIosNotice(`${appLabel} is available on the App Store for iPhone & iPad.`)
              }
              className={`ln-btn group h-[52px] px-6 text-xs ${
                isDark
                  ? 'border border-[#F4F4ED]/30 bg-transparent text-[#F4F4ED] hover:border-[#1DB954] hover:text-[#1DB954]'
                  : 'border border-[#282C20] bg-[#282C20] text-[#F4F4ED] hover:bg-[#111112]'
              }`}
            >
              <span className="ln-btn-roll">
                <span>APP STORE</span>
                <span aria-hidden="true">APP STORE</span>
              </span>
              <ReturnArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {iosNotice && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#1DB954]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{iosNotice}</span>
            </p>
          )}
        </div>

        {/* Right asymmetric overlapping photo collage + floating scannable QR card */}
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:col-span-7">
          {/* Main editorial photo with block-wipe reveal */}
          <ImageReveal
            color={isDark ? 'green' : 'dark'}
            className="ml-auto aspect-[4/3] w-[86%] bg-[#1E2118] sm:w-[74%]"
          >
            <img
              src={withBasePath(
                selectedApp === 'player'
                  ? '/images/squad-celebration.webp'
                  : '/images/qr-gate.webp'
              )}
              alt={
                selectedApp === 'player'
                  ? 'Squad celebrating on rooftop turf'
                  : 'Scanning QR booking pass at venue turnstile'
              }
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </ImageReveal>

          {/* Overlapping trophy / arena sharp-edge crop bottom-left */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.65, 0.05, 0, 1] }}
            className="absolute bottom-2 left-0 aspect-[4/3] w-[46%] overflow-hidden bg-[#111112] sm:bottom-0 sm:w-[40%]"
          >
            <img
              src={withBasePath(
                selectedApp === 'player'
                  ? '/images/trophy-turf.webp'
                  : '/images/rooftop-turf.webp'
              )}
              alt={
                selectedApp === 'player'
                  ? 'Championship trophy on turf'
                  : 'Aerial rooftop turf arena at night'
              }
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Floating scannable QR card (replaces gold foil card in Lando Store spread) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.65, 0.05, 0, 1] }}
            className="absolute bottom-0 right-2 flex flex-col items-center gap-3 rounded-[16px] border border-[#1DB954]/50 bg-[#282C20] p-4 text-center text-[#F4F4ED] shadow-[0_28px_60px_rgba(0,0,0,0.38)] sm:right-6 sm:p-5"
          >
            <ScannableQr url={activeUrl} label={appLabel} />
            <div>
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1DB954]">
                SCAN FOR ANDROID
              </span>
              <span className="mt-0.5 block text-xs font-semibold text-[#DDE1D2]/85">
                {appLabel}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
