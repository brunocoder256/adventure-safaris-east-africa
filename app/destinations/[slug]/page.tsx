import type { Metadata } from "next";
import { DestinationDetail } from "@/components/destinations/DestinationDetail";
import { destinations } from "@/config/data";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) return {};

  return {
    title: `${destination.name} Safari Adventures`,
    description: destination.description,
    openGraph: {
      title: `${destination.name} Safari Adventures | Adventure Safaris East Africa`,
      description: destination.description,
      images: [{ url: destination.heroImage, width: 1200, height: 630, alt: destination.name }],
    },
  };
}

export default async function DestinationSlugPage({ params }: Props) {
  const { slug } = await params;
  return (
    <div className="flex flex-col flex-1">
      <DestinationDetail slug={slug} />
    </div>
  );
}
