import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/services-page';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Twelve disciplines across AI, robotics, vision, IoT, embedded, automation, cloud, web, mobile, R&D, and industrial consulting — built end to end.',
};

export default function Page() {
  return <ServicesPage />;
}
