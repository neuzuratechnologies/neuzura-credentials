import type { Metadata } from 'next';
import { AboutPage } from '@/components/pages/about-page';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Technike Innovations was founded in 2016 to build the AI, robotics, and intelligent systems that power the next decade of industrial transformation.',
};

export default function Page() {
  return <AboutPage />;
}
