'use client';

import React, { useMemo } from 'react';

interface ComicDot {
  cx: number;
  cy: number;
  r: number;
}

/**
 * Classic comic-book Ben-Day halftone full pure-white dot matrix sweeping cleanly
 * from clear green behind the headline to bold pure-white dots toward bottom-right.
 */
export function HeroDotMatrix() {
  const dots = useMemo<ComicDot[]>(() => {
    const width = 1200;
    const height = 460;
    const pitch = 20;
    const angle = (-20 * Math.PI) / 180;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const originX = width * 0.2;
    const originY = height * 0.14;
    const maxDist = Math.hypot(width - originX, height - originY);

    const items: ComicDot[] = [];

    for (let gy = -400; gy <= height + 400; gy += pitch) {
      for (let gx = -300; gx <= width + 400; gx += pitch) {
        const cx = gx * cosA - gy * sinA;
        const cy = gx * sinA + gy * cosA;

        if (cx < -16 || cx > width + 16 || cy < -16 || cy > height + 16) continue;

        const dist = Math.hypot(Math.max(0, cx - originX), Math.max(0, cy - originY));
        const rawT = Math.max(0, Math.min(1, (dist / maxDist - 0.2) / 0.8));
        if (rawT <= 0.03) continue;

        const r = Number((Math.pow(rawT, 1.45) * 8.6).toFixed(2));
        if (r < 0.55) continue;

        items.push({
          cx: Number(cx.toFixed(1)),
          cy: Number(cy.toFixed(1)),
          r,
        });
      }
    }
    return items;
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 1200 460"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <g fill="#FFFFFF">
          {dots.map((d, idx) => (
            <circle key={idx} cx={d.cx} cy={d.cy} r={d.r} />
          ))}
        </g>
      </svg>
    </div>
  );
}
