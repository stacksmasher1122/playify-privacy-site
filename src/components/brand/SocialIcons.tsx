import React, { useId } from 'react';

const YOUTUBE_OUTER_PATH =
  'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z';
const YOUTUBE_PLAY_PATH = 'M9.6 15.6V8.4l6.2 3.6-6.2 3.6z';

function InstagramGlyph({ fill = '#FFFFFF' }: { fill?: string }) {
  return (
    <>
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4"
        fill="none"
        stroke={fill}
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke={fill} strokeWidth="1.7" />
      <circle cx="16.4" cy="7.6" r="1.1" fill={fill} />
    </>
  );
}

export function ColoredInstagramIcon({
  className = 'h-4 w-4',
  greyUntilHover = false,
}: {
  className?: string;
  greyUntilHover?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ig-grad-${uid}`;

  const colorSvg = (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA77" />
          <stop offset="25%" stopColor="#F58529" />
          <stop offset="55%" stopColor="#DD2A7B" />
          <stop offset="80%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
      <InstagramGlyph fill="#FFFFFF" />
    </svg>
  );

  if (!greyUntilHover) {
    return <span className={`inline-block ${className}`}>{colorSvg}</span>;
  }

  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        className="h-full w-full text-zinc-400 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0"
      >
        <rect
          x="2.2"
          y="2.2"
          width="19.6"
          height="19.6"
          rx="5.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.65"
        />
        <InstagramGlyph fill="currentColor" />
      </svg>
      <span className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {colorSvg}
      </span>
    </span>
  );
}

export function ColoredYouTubeIcon({
  className = 'h-4 w-4',
  greyUntilHover = false,
}: {
  className?: string;
  greyUntilHover?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const maskId = `yt-cutout-${uid}`;

  const colorSvg = (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path d={YOUTUBE_OUTER_PATH} fill="#FF0000" />
      <path d={YOUTUBE_PLAY_PATH} fill="#FFFFFF" />
    </svg>
  );

  if (!greyUntilHover) {
    return <span className={`inline-block ${className}`}>{colorSvg}</span>;
  }

  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        className="h-full w-full text-zinc-400 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0"
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="24" height="24" fill="#FFFFFF" />
            <path d={YOUTUBE_PLAY_PATH} fill="#000000" />
          </mask>
        </defs>
        <path d={YOUTUBE_OUTER_PATH} fill="currentColor" mask={`url(#${maskId})`} />
      </svg>
      <span className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {colorSvg}
      </span>
    </span>
  );
}
