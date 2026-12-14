import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PlayifyOnlyMark } from '@/components/brand/PlayifyLogo';
import {
  ColoredInstagramIcon,
  ColoredLinkedInIcon,
  ColoredYouTubeIcon,
} from '@/components/brand/SocialIcons';
import { withBasePath } from '@/lib/paths';

export function SiteFooter() {
  const socialChannels = [
    {
      brand: 'playify',
      isPlayify: true,
      dotColor: 'bg-[#1DB954]',
      instagramUrl: 'https://www.instagram.com/playify.in',
      youtubeUrl: 'https://youtube.com/@playify-official?si=V410zxejjGRt6DRp',
      linkedinUrl: 'https://www.linkedin.com/company/yugora-ventures-technologies',
      linkedinLabel: 'Yugora LinkedIn',
    },
    {
      brand: 'Core2Web',
      isPlayify: false,
      dotColor: 'bg-[#3BA8FF]',
      instagramUrl: 'https://www.instagram.com/core2web',
      youtubeUrl: 'https://youtube.com/@core2web?si=JaPdrMBmeYBTY8z-',
      linkedinUrl: 'https://www.linkedin.com/company/core2webpune',
      linkedinLabel: 'Core2Web LinkedIn',
    },
  ];

  return (
    <footer className="border-t-2 border-white/10 bg-[#050705]">
      <div className="mx-auto max-w-[920px] px-5 pt-12 pb-8 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <PlayifyOnlyMark />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Built for grassroots players and sports venue operators.
            </p>
          </div>

          {/* Structured 2-Row Connect Panel for Playify & Core2Web */}
          <div className="md:col-span-7">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
              Connect
            </h3>

            <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E0C]">
              {socialChannels.map((channel) => (
                <div
                  key={channel.brand}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 rounded-full ${channel.dotColor}`} aria-hidden="true" />
                    {channel.isPlayify ? (
                      <span className="font-spotify text-[15px] font-extrabold lowercase tracking-tight">
                        <span className="text-white">play</span>
                        <span className="text-[#1DB954]">ify</span>
                      </span>
                    ) : (
                      <span className="text-sm font-bold tracking-tight text-white">
                        {channel.brand}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <a
                      href={channel.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${channel.brand} Instagram`}
                      title={`${channel.brand} Instagram`}
                      className="group inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
                    >
                      <ColoredInstagramIcon className="h-[22px] w-[22px]" greyUntilHover />
                    </a>
                    <a
                      href={channel.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${channel.brand} YouTube`}
                      title={`${channel.brand} YouTube`}
                      className="group inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
                    >
                      <ColoredYouTubeIcon className="h-[22px] w-[22px]" greyUntilHover />
                    </a>
                    <a
                      href={channel.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={channel.linkedinLabel}
                      title={channel.linkedinLabel}
                      className="group inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
                    >
                      <ColoredLinkedInIcon className="h-[22px] w-[22px]" greyUntilHover />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Privacy Policy Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 <span className="font-semibold text-white">play</span>
            <span className="font-semibold text-[#1DB954]">ify</span> by Core2Web. All rights
            reserved.
          </p>
          <nav aria-label="Privacy policy">
            <a
              href={withBasePath('/privacypolicy.html')}
              className="inline-flex items-center gap-1 font-semibold text-zinc-300 transition hover:text-[#1DB954]"
            >
              <span>Privacy Policy</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
