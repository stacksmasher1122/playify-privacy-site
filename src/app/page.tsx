import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: 'Playify',
  description:
    'Book turfs instantly, score every ball live, rally your squad, and run venues effortlessly with Playify and Playify Partner.',
};

export default function HomePage() {
  return <HomeClient />;
}
