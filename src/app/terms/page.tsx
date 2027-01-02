import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { TopographicBackdrop } from '@/components/brand/LandoMarks';
import { RollText } from '@/components/motion/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Terms of Service | Playify',
  description: 'Terms of Service for Playify and Playify Partner.',
};

export default function TermsPage() {
  return (
    <div
      data-nav-theme="light"
      className="relative min-h-[76vh] bg-[#111112] px-5 pb-20 pt-32 text-[#F4F4ED] sm:px-8"
    >
      <TopographicBackdrop tone="black" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1DB954]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> <RollText>Back to Home</RollText>
        </Link>

        <h1 className="mt-6 font-ln-display text-5xl font-extrabold sm:text-6xl">
          Terms of{' '}
          <span className="font-ln-serif font-normal italic text-[#5EC97D]">Service</span>
        </h1>
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-[#B4B8A5]">
          Updated November 2026
        </p>

        <div className="mt-10 space-y-6 rounded-[22px] border border-[#F4F4ED]/12 bg-[#181A16] p-7 text-sm leading-relaxed text-[#DDE1D2]/85 sm:p-9">
          <section>
            <h2 className="font-ln-display text-xl font-extrabold text-[#F4F4ED]">
              1. Playify &amp; Playify Partner Apps
            </h2>
            <p className="mt-2">
              Players and venue partners agree to follow local venue rules, valid QR gate entry
              passes, and fair-play scoring standards inside the mobile applications.
            </p>
          </section>
          <section>
            <h2 className="font-ln-display text-xl font-extrabold text-[#F4F4ED]">
              2. Showcase Website
            </h2>
            <p className="mt-2">
              Sample slots, scores, and interactive widgets shown on this site are static
              demonstrations of Playify mobile features.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
