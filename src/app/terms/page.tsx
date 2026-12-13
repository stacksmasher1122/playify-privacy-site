import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PlayifyOnlyMark } from '@/components/brand/PlayifyLogo';

export const metadata: Metadata = {
  title: 'Terms of Service | Playify',
  description: 'Terms of Service for Playify and Playify Partner.',
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1DB954] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Link>

        <div className="mt-6">
          <PlayifyOnlyMark />
        </div>
        <h1 className="mt-5 font-poster text-4xl text-white sm:text-5xl">Terms of Service</h1>
        <p className="mt-2 text-xs font-semibold text-zinc-400">Updated November 2026</p>

        <div className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-[#121212] p-6 text-sm leading-relaxed text-zinc-300 sm:p-8">
          <section>
            <h2 className="text-lg font-bold text-white">1. Playify &amp; Playify Partner Apps</h2>
            <p className="mt-2">
              Players and venue partners agree to follow local venue rules, valid QR gate entry
              passes, and fair-play scoring standards inside the mobile applications.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">2. Showcase Website</h2>
            <p className="mt-2">
              Metrics, scores, and interactive cards shown on this site are static demonstrations of
              Playify mobile features.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
