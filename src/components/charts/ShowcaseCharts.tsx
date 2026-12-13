'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

/**
 * Live vertical bar histogram for "This Over" run distribution.
 */
export function OverHistogramChart({ balls }: { balls: number[] }) {
  const maxVal = 6;
  const total = balls.reduce((sum, r) => sum + r, 0);

  return (
    <div className="rounded-2xl border border-white/10 bg-black/50 p-3.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
        <span>This Over</span>
        <span className="tabular-nums text-[#1DB954]">{total} runs</span>
      </div>
      <div className="mt-3 flex h-16 items-end gap-2">
        {balls.map((runs, idx) => {
          const pct = Math.max(16, Math.round((runs / maxVal) * 100));
          const isBoundary = runs >= 4;
          return (
            <div key={idx} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[11px] font-bold tabular-nums text-zinc-300">{runs}</span>
              <div
                className={`w-full rounded-t-md transition-all duration-300 ${
                  isBoundary ? 'bg-[#1DB954]' : 'bg-white/25'
                }`}
                style={{ height: `${pct * 0.45}px` }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Donut / Pie progress chart for XP, Occupancy, or Helpers Attendance.
 */
export function DonutPieChart({
  value,
  max = 100,
  centerText,
  subText,
  darkTrack = false,
}: {
  value: number;
  max?: number;
  centerText: string;
  subText: string;
  darkTrack?: boolean;
}) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.max(0, Math.min(1, value / max));
  const offset = circumference * (1 - ratio);

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
      <svg className="-rotate-90 h-24 w-24" viewBox="0 0 96 96" aria-hidden="true">
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke={darkTrack ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.12)'}
          strokeWidth="9"
          fill="none"
        />
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke={darkTrack ? '#000000' : '#1DB954'}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute text-center leading-none">
        <span className="block text-sm font-extrabold tabular-nums">{centerText}</span>
        <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-wider opacity-75">
          {subText}
        </span>
      </div>
    </div>
  );
}

export interface RadarAxis {
  label: string;
  value: number;
}

/**
 * 5-axis Pentagon ("penta") Radar Chart with cohesive Space Grotesk labels.
 */
export function PentagonRadarChart({
  title,
  subtitle,
  presets,
}: {
  title: string;
  subtitle: string;
  presets: { id: string; label: string; axes: RadarAxis[] }[];
}) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(presets[0].id);
  const current = presets.find((p) => p.id === activeId) ?? presets[0];

  const cx = 115;
  const cy = 104;
  const maxR = 66;

  const pointAt = (index: number, scale: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 5;
    return {
      x: cx + Math.cos(angle) * maxR * scale,
      y: cy + Math.sin(angle) * maxR * scale,
    };
  };

  const ringPoints = (scale: number) =>
    Array.from({ length: 5 })
      .map((_, i) => {
        const pt = pointAt(i, scale);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  const dataPoints = current.axes
    .map((axis, i) => {
      const pt = pointAt(i, axis.value / 100);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="flex flex-col justify-between gap-4 rounded-[26px] bg-[#181818] p-6 text-white sm:flex-row sm:items-center">
      <div className="max-w-xs space-y-3">
        <span className="font-poster text-3xl text-white sm:text-4xl">{title}</span>
        <p className="text-sm text-zinc-300">{subtitle}</p>

        {presets.length > 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {presets.map((p) => {
              const active = p.id === current.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#1DB954] bg-[#1DB954] text-black'
                      : 'border-white/15 bg-black/40 text-zinc-300 hover:border-white/40'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1 text-xs font-medium text-zinc-400">
          {current.axes.map((a) => (
            <div key={a.label} className="flex justify-between">
              <span>{a.label}</span>
              <span className="font-bold tabular-nums text-[#1DB954]">{a.value}/100</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto shrink-0 sm:mx-0">
        <svg viewBox="0 0 230 205" className="h-48 w-56" role="img" aria-label={title}>
          {[0.33, 0.66, 1].map((scale) => (
            <polygon
              key={scale}
              points={ringPoints(scale)}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 5 }).map((_, i) => {
            const pt = pointAt(i, 1);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={pt.x}
                y2={pt.y}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            );
          })}

          <motion.polygon
            points={dataPoints}
            initial={false}
            animate={{ points: dataPoints }}
            transition={{ duration: prefersReduced ? 0 : 0.35 }}
            fill="rgba(29, 185, 84, 0.28)"
            stroke="#1DB954"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {current.axes.map((axis, i) => {
            const pt = pointAt(i, axis.value / 100);
            const lblPt = pointAt(i, 1.25);
            return (
              <g key={axis.label}>
                <circle cx={pt.x} cy={pt.y} r="3.5" fill="#1DB954" />
                <text
                  x={lblPt.x}
                  y={lblPt.y + 3}
                  textAnchor="middle"
                  className="fill-zinc-300 font-sans text-[8.5px] font-bold uppercase"
                >
                  {axis.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

const WEEKLY_REVENUE_POINTS = [
  { id: 'w1', label: 'Wk 1', amount: '₹61,200', x: 24, y: 84 },
  { id: 'w2', label: 'Wk 2', amount: '₹68,400', x: 112, y: 66 },
  { id: 'w3', label: 'Wk 3', amount: '₹74,600', x: 204, y: 48 },
  { id: 'w4', label: 'Wk 4', amount: '₹82,200', x: 296, y: 20 },
];

/**
 * Polished Monthly Revenue summary & interactive weekly revenue graph.
 * Weekly values (₹61,200 + ₹68,400 + ₹74,600 + ₹82,200) sum cleanly to ₹2,86,400.
 */
export function RevenueCurveChart() {
  const [activeWeek, setActiveWeek] = useState(WEEKLY_REVENUE_POINTS[3]);

  return (
    <div className="rounded-2xl border border-[#1DB954]/30 bg-[#0C100D] p-5 shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
      {/* Header Metrics */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Monthly Revenue
          </span>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-3xl font-extrabold tracking-tight tabular-nums text-white sm:text-4xl">
              ₹2,86,400
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            Selected {activeWeek.label}:{' '}
            <span className="font-bold tabular-nums text-[#1DB954]">{activeWeek.amount}</span>
          </p>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-[#1DB954]/40 bg-[#1DB954]/15 px-3 py-1 text-xs font-bold tabular-nums text-[#1DB954]">
          <TrendingUp className="h-3.5 w-3.5" /> +18%
        </span>
      </div>

      {/* Interactive SVG Area Line Chart */}
      <div className="mt-4 rounded-xl border border-white/8 bg-black/55 px-3 pt-3 pb-2">
        <svg viewBox="0 0 320 104" className="h-28 w-full overflow-visible" aria-label="Monthly revenue growth curve">
          <defs>
            <linearGradient id="revChartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1DB954" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#1DB954" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Gridlines */}
          {[22, 52, 82].map((gy) => (
            <line
              key={gy}
              x1="12"
              y1={gy}
              x2="308"
              y2={gy}
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Area & Stroke */}
          <path
            d="M 24 84 C 60 76, 80 72, 112 66 C 148 59, 170 55, 204 48 C 242 40, 268 30, 296 20 L 296 94 L 24 94 Z"
            fill="url(#revChartGrad)"
          />
          <path
            d="M 24 84 C 60 76, 80 72, 112 66 C 148 59, 170 55, 204 48 C 242 40, 268 30, 296 20"
            fill="none"
            stroke="#1DB954"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Interactive Weekly Data Nodes */}
          {WEEKLY_REVENUE_POINTS.map((pt) => {
            const isSelected = pt.id === activeWeek.id;
            return (
              <g
                key={pt.id}
                onMouseEnter={() => setActiveWeek(pt)}
                onClick={() => setActiveWeek(pt)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle cx={pt.x} cy={pt.y} r="10" fill="rgba(29, 185, 84, 0.25)" />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 5 : 3.5}
                  fill={isSelected ? '#1DB954' : '#ffffff'}
                  stroke="#0C100D"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>

        {/* Week Pill Buttons matching Space Grotesk */}
        <div className="mt-1 grid grid-cols-4 gap-1.5 text-center">
          {WEEKLY_REVENUE_POINTS.map((pt) => {
            const isSelected = pt.id === activeWeek.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setActiveWeek(pt)}
                className={`rounded-lg py-1.5 text-[11px] transition ${
                  isSelected
                    ? 'bg-[#1DB954]/20 font-bold text-[#1DB954]'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                }`}
              >
                <span className="block">{pt.label}</span>
                <span className="block font-bold tabular-nums">{pt.amount}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Vertical Bar Histogram for Occupancy / Communities.
 */
export function VerticalBarHistogram({
  bars,
  darkOnLight = false,
}: {
  bars: { label: string; value: number; display: string }[];
  darkOnLight?: boolean;
}) {
  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  return (
    <div className="flex h-24 items-end gap-3 pt-2">
      {bars.map((bar) => {
        const pct = Math.max(20, Math.round((bar.value / maxVal) * 100));
        return (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[11px] font-bold tabular-nums opacity-90">{bar.display}</span>
            <div
              className={`w-full rounded-t-lg ${darkOnLight ? 'bg-black' : 'bg-[#1DB954]'}`}
              style={{ height: `${pct * 0.56}px` }}
            />
            <span className="text-[10px] font-bold uppercase opacity-75">{bar.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Horizontal comparison bars for nearby venue ratings or time-based pricing.
 */
export function HorizontalBarsChart({
  rows,
  darkOnGreen = false,
}: {
  rows: { label: string; pct: number; display: string }[];
  darkOnGreen?: boolean;
}) {
  return (
    <div className="space-y-2">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex justify-between text-xs font-bold tabular-nums">
            <span>{row.label}</span>
            <span>{row.display}</span>
          </div>
          <div
            className={`mt-1 h-2 w-full overflow-hidden rounded-full ${
              darkOnGreen ? 'bg-black/20' : 'bg-white/10'
            }`}
          >
            <div
              className={`h-full rounded-full ${darkOnGreen ? 'bg-black' : 'bg-[#1DB954]'}`}
              style={{ width: `${row.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
