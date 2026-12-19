import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const staticRoutes = [
    "",
    "/home-loans",
    "/home-loans/first-home",
    "/home-loans/off-plan-handover",
    "/home-loans/non-resident",
    "/home-loans/mortgage-in-dubai",
    "/home-loans/saudi-buyers-in-dubai",
    "/home-loans/buying-in-sharjah",
    "/home-loans/buying-in-ajman",
    "/home-loans/commercial-mortgages",
    "/refinance",
    "/refinance/buyout-mortgage-transfer",
    "/refinance/equity-release",
    "/calculators",
    "/calculators/mortgage-calculator",
    "/calculators/eligibility-calculator",
    "/islamic-finance",
    "/eligibility",
    "/partners",
    "/about/our-history",
    "/about/our-team",
    "/about/faqs",
    "/about/blog",
    "/about/careers",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const blogRoutes = BLOG_POSTS.map((post) => `/about/blog/${post.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-18",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
