import type { Metadata } from 'next';
import { PlayersClient } from '@/components/pages/PlayersClient';

export const metadata: Metadata = {
  title: 'Playify for Players | Playify',
  description:
    'Book turfs fast, track every ball live, build squads, and play knockout tournaments with the Playify app.',
};

export default function PlayersPage() {
  return <PlayersClient />;
}
