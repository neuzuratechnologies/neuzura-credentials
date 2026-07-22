import type { Metadata } from 'next';
import { ProductsPage } from '@/components/pages/products-page';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Turnkey platforms from Technike Innovations — Helix Vision, Atlas IoT, Forge ML, Sentinel Edge, Nimbus Orchestrator, and the Kepler Robotics SDK.',
};

export default function Page() {
  return <ProductsPage />;
}
