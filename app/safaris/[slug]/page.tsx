import type { Metadata } from "next";
import { SafariDetail } from "@/components/safari/SafariDetail";
import { packages } from "@/config/data";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const safari = packages.find((p) => p.slug === slug);
  if (!safari) return {};

  return {
    title: safari.name,
    description: safari.description,
    openGraph: {
      title: `${safari.name} | Adventure Safaris East Africa`,
      description: safari.description,
      images: [{ url: safari.heroImage, width: 1200, height: 630, alt: safari.name }],
    },
  };
}

export default async function SafariSlugPage({ params }: Props) {
  const { slug } = await params;
  return (
    <div className="flex flex-col flex-1">
      <SafariDetail slug={slug} />
    </div>
  );
}
