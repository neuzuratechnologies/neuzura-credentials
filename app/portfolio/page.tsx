import type { Metadata } from 'next';
import { PortfolioPage } from '@/components/pages/portfolio-page';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Case studies, success stories, and industries served by Technike Innovations across aerospace, logistics, energy, manufacturing, and healthcare.',
};

export default function Page() {
  return <PortfolioPage />;
}
