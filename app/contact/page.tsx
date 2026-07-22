import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/contact-page';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Technike Innovations. Start a project, explore a partnership, or just say hello.',
};

export default function Page() {
  return <ContactPage />;
}
