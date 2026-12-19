import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/services";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const HOME_LOAN_SLUGS = [
  "first-home",
  "off-plan-handover",
  "non-resident",
  "mortgage-in-dubai",
  "saudi-buyers-in-dubai",
  "buying-in-sharjah",
  "buying-in-ajman",
  "commercial-mortgages",
];

export function generateStaticParams() {
  return HOME_LOAN_SLUGS.map((slug) => ({ slug }));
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

export default async function HomeLoanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!HOME_LOAN_SLUGS.includes(slug)) {
    notFound();
  }
  const service = SERVICES_DATA[slug];
  if (!service) notFound();

  return <ServicePageTemplate data={service} />;
}

