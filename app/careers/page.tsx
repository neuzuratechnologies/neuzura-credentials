import type { Metadata } from 'next';
import { CareersPage } from '@/components/pages/careers-page';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join Technike Innovations. Open roles, internships, benefits, and a culture built for engineers who want to ship technology that matters.',
};

export default function Page() {
  return <CareersPage />;
}
