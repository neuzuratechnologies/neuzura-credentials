import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailPage } from '@/components/pages/service-detail-page';
import { services, getService } from '@/lib/data/services';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.overview,
    openGraph: {
      title: `${service.title} | Technike Innovations`,
      description: service.overview,
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();
  return <ServiceDetailPage slug={params.slug} />;
}
