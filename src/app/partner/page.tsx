import type { Metadata } from 'next';
import { PartnersClient } from '@/components/pages/PartnersClient';

export const metadata: Metadata = {
  title: 'Playify Partner | Playify',
  description:
    'One booking calendar, peak-hour pricing, 1-scan QR gate passes, and effortless arena operations.',
};

export default function PartnerAliasPage() {
  return <PartnersClient />;
}
