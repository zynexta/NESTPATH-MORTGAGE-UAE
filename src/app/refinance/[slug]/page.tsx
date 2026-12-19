import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/services";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const REFINANCE_SLUGS = ["buyout-mortgage-transfer", "equity-release"];

export function generateStaticParams() {
  return REFINANCE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function RefinanceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!REFINANCE_SLUGS.includes(slug)) {
    notFound();
  }
  const service = SERVICES_DATA[slug];
  if (!service) notFound();

  return <ServicePageTemplate data={service} />;
}

