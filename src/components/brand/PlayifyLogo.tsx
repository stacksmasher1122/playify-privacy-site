'use client';

import React from 'react';
import Image from 'next/image';
import { withBasePath } from '@/lib/paths';

interface PlayifyMarkProps {
  className?: string;
}

/**
 * Playify emblem using the attached clean transparent Playify logo.
 */
export function PlayifyMark({ className = 'w-11 h-11' }: PlayifyMarkProps) {
  return (
    <Image
      src={withBasePath('/playify-logo.png')}
      alt=""
      width={64}
      height={64}
      unoptimized
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  );
}

/**
 * Left-aligned Spotify-style geometric "playify" ("ify" green) brand mark.
 */
export function BrandLockup({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none sm:gap-2.5 ${className}`}>
      <PlayifyMark className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
      <span className="font-spotify text-[1.1rem] font-extrabold lowercase leading-none sm:text-[1.45rem]">
        <span className="text-white">play</span>
        <span className="text-[#1DB954]">ify</span>
      </span>
    </span>
  );
}

/**
 * Centered mid-focus white "Core2Web x Yugora" text label for the top bar.
 */
export function CollabWordmark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`whitespace-nowrap text-[11px] font-semibold tracking-tight text-white/85 select-none sm:text-[13px] ${className}`}
    >
      Core2Web <span className="mx-0.5 text-white/60">&times;</span> Yugora
    </span>
  );
}

/**
 * Footer-only Playify lockup.
 */
export function PlayifyOnlyMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <PlayifyMark className="h-8 w-8 shrink-0" />
      <span className="font-spotify text-2xl font-extrabold lowercase">
        <span className="text-white">play</span>
        <span className="text-[#1DB954]">ify</span>
      </span>
    </span>
  );
}
