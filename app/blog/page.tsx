import type { Metadata } from 'next';
import { BlogPage } from '@/components/pages/blog-page';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Field notes and thinking from Technike engineers and researchers on AI, robotics, automation, and the future of industrial technology.',
};

export default function Page() {
  return <BlogPage />;
}
