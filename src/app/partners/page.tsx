import type { Metadata } from 'next';
import { PartnersClient } from '@/components/pages/PartnersClient';

export const metadata: Metadata = {
  title: 'Playify Partner | Playify',
  description:
    'Run your turf or multi-sport arena effortlessly with unified bookings, peak pricing, 1-scan QR gate passes, and staff shifts.',
};

export default function PartnersPage() {
  return <PartnersClient />;
}
