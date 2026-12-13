'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import QRCode from 'qrcode';

const PLAY_STORE_URLS = {
  player:
    'https://play.google.com/store/apps/details?id=com.incubators.playifyapp&pcampaignid=web_share',
  partner:
    'https://play.google.com/store/apps/details?id=com.incubators.playifyowner&pcampaignid=web_share',
} as const;

function GooglePlayBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.61-1.34z"
        fill="#00D2FF"
      />
      <path
        d="M17.207 8.586L13.793 12l3.414 3.414 3.854-2.192c.832-.473.832-1.971 0-2.444l-3.854-2.192z"
        fill="#FFBE00"
      />
      <path
        d="M17.207 15.414L13.793 12 3.61 22.186c.418.36 1.032.45 1.663.09l11.934-6.862z"
        fill="#FF3A44"
      />
      <path
        d="M3.61 1.814L13.793 12l3.414-3.414L5.273 1.724c-.63-.36-1.245-.27-1.663.09z"
        fill="#00E676"
      />
    </svg>
  );
}

function AppleStoreBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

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

/**
 * Crisp borderless pure-white scannable QR SVG directly on the dark card surface.
 */
function CrispQrMatrix({ url, label }: { url: string; label: string }) {
  const { size, pathData } = useMemo(() => buildQrSvgPath(url), [url]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="h-44 w-44 text-white sm:h-48 sm:w-48"
      role="img"
      aria-label={`${label} Google Play QR code`}
      data-qr-url={url}
    >
      <path d={pathData} fill="currentColor" />
    </svg>
  );
}

export function StoreDownloadSection({ activeSide }: { activeSide: 'p' | 'o' }) {
  const prefersReduced = useReducedMotion();
  const derivedApp: 'player' | 'partner' = activeSide === 'o' ? 'partner' : 'player';
  const [prevActiveSide, setPrevActiveSide] = useState<'p' | 'o'>(activeSide);
  const [selectedApp, setSelectedApp] = useState<'player' | 'partner'>(derivedApp);
  const [storeNotice, setStoreNotice] = useState<string>('');

  if (activeSide !== prevActiveSide) {
    setPrevActiveSide(activeSide);
    setSelectedApp(derivedApp);
    setStoreNotice('');
  }

  const appLabel = selectedApp === 'player' ? 'Playify App' : 'Playify Partner';
  const activePlayUrl = PLAY_STORE_URLS[selectedApp];
  const appDesc =
    selectedApp === 'player'
      ? 'Book venues, score live, join squads & earn XP.'
      : 'Slots, peak pricing, QR gate & helpers.';

  return (
    <section className="mt-16 rounded-[30px] border-2 border-[#1DB954]/50 bg-gradient-to-br from-[#0f2918] via-[#0b120d] to-[#000000] p-6 shadow-[0_24px_80px_rgba(29,185,84,0.16)] sm:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center text-center lg:col-span-8 lg:items-start lg:text-left">
          {/* Clean text-only App Selector Pills */}
          <div className="inline-flex w-fit rounded-2xl border-2 border-white/15 bg-black/70 p-1">
            <button
              type="button"
              onClick={() => {
                setSelectedApp('player');
                setStoreNotice('');
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                selectedApp === 'player'
                  ? 'bg-[#1DB954] text-black'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Playify App
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedApp('partner');
                setStoreNotice('');
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                selectedApp === 'partner'
                  ? 'bg-[#1DB954] text-black'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Playify Partner
            </button>
          </div>

          <h2 className="mt-5 font-poster text-5xl text-white sm:text-6xl">
            Aaja <span className="text-[#1DB954]">khelne.</span>
          </h2>
          <p className="mt-2.5 max-w-xl text-base text-zinc-300">
            <span className="font-bold text-white">{appLabel}</span> — {appDesc}
          </p>

          {/* Google Play & App Store Badges centered on mobile, left-aligned on desktop */}
          <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-4 lg:justify-start">
            <motion.a
              href={activePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="flex min-w-[205px] items-center gap-3.5 rounded-2xl bg-black px-5 py-3 text-left text-white shadow-[4px_4px_0_#1DB954] transition hover:bg-zinc-950"
            >
              <GooglePlayBadgeIcon />
              <span className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  Get it on
                </span>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  Google Play
                </span>
              </span>
            </motion.a>

            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              onClick={() =>
                setStoreNotice(`${appLabel} is available on the App Store for iPhone & iPad.`)
              }
              className="flex min-w-[205px] items-center gap-3.5 rounded-2xl border-2 border-black bg-white px-5 py-3 text-left text-black shadow-[4px_4px_0_#1DB954] transition hover:bg-zinc-100"
            >
              <AppleStoreBadgeIcon />
              <span className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                  Download on the
                </span>
                <span className="block text-lg font-extrabold tracking-tight text-black">
                  App Store
                </span>
              </span>
            </motion.button>
          </div>

          {storeNotice && (
            <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl border border-[#1DB954]/45 bg-[#1DB954]/15 px-4 py-2 text-xs font-semibold text-[#24F078]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{storeNotice}</span>
            </div>
          )}
        </div>

        {/* QR Code directly on card background — no grey border or container box */}
        <div className="flex items-center justify-center lg:col-span-4">
          <CrispQrMatrix url={activePlayUrl} label={appLabel} />
        </div>
      </div>
    </section>
  );
}
