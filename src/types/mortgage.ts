export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export interface ServicePageData {
  slug: string;
  category: "home-loans" | "refinance" | "islamic-finance";
  title: string;
  eyebrow: string;
  subtitle: string;
  heroImage: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  whoItIsFor: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  eligibilityConsiderations: string[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  requiredDocuments: {
    category: string;
    items: string[];
  }[];
  faqs: FAQItem[];
  relatedSlugs: {
    label: string;
    href: string;
    summary: string;
  }[];
  seoTitle: string;
  seoDescription: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

