import type { Metadata } from 'next';
import { ResearchPage } from '@/components/pages/research-page';

export const metadata: Metadata = {
  title: 'Research & Innovation',
  description:
    'Applied research, patents, publications, and the technology roadmap driving the next decade of intelligent systems at Technike.',
};

export default function Page() {
  return <ResearchPage />;
}
