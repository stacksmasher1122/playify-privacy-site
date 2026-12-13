import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PlayifyOnlyMark } from '@/components/brand/PlayifyLogo';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <PlayifyOnlyMark />
      <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
        404 · Out of Bounds
      </p>
      <h1 className="mt-2 font-poster text-5xl text-white sm:text-6xl">
        No venue found here.
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-400">
        This path does not exist. Head back to the Playify showcase below.
      </p>
      <Link
        href="/"
        prefetch={false}
        className="poster-btn mt-6 inline-flex items-center gap-2 rounded-[14px] bg-[#1DB954] px-6 py-3 text-sm font-extrabold text-black"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Game on hai!
      </Link>
    </div>
  );
}
