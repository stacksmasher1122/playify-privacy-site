import type { Metadata } from 'next';
import { MatchdayHomeClient } from '@/components/home/MatchdayHomeClient';

export const metadata: Metadata = {
  title: 'Playify by Core2Web — Game on hai!',
  description:
    'Venue book karo, squad bulao, khel shuru. Showcase of Playify for players and Playify Partner for venue owners.',
};

export default function HomePage() {
  return <MatchdayHomeClient />;
}
