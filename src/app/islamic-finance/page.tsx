import type { Metadata } from "next";
import { SERVICES_DATA } from "@/data/services";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: SERVICES_DATA["islamic-finance"].seoTitle,
  description: SERVICES_DATA["islamic-finance"].seoDescription,
};

export default function IslamicFinancePage() {
  return <ServicePageTemplate data={SERVICES_DATA["islamic-finance"]} />;
}

