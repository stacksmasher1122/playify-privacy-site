import { ArrowLeft } from 'lucide-react';
import { TopographicBackdrop } from '@/components/brand/LandoMarks';
import { LnButton } from '@/components/motion/MotionPrimitives';

export default function NotFound() {
  return (
    <section
      data-nav-theme="light"
      className="relative flex min-h-[78vh] flex-col items-center justify-center bg-[#111112] px-5 pt-24 text-center text-[#F4F4ED]"
    >
      <TopographicBackdrop tone="black" />
      <div className="relative z-10 flex flex-col items-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1DB954]">
          404 &middot; Out of Bounds
        </p>
        <h1 className="mt-4 font-ln-display text-5xl font-extrabold leading-[0.88] sm:text-7xl">
          NO VENUE
          <br />
          <span className="font-ln-serif font-normal italic text-[#5EC97D]">found here.</span>
        </h1>
        <p className="mt-4 max-w-md text-sm text-[#DDE1D2]/75">
          This path does not exist. Head back to the Playify homepage below.
        </p>
        <div className="mt-8">
          <LnButton
            label="BACK HOME"
            href="/"
            variant="green"
            icon={<ArrowLeft className="h-4 w-4" />}
          />
        </div>
      </div>
    </section>
  );
}
