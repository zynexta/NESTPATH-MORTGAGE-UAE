import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BLOG_POSTS } from "@/data/blog";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Blog & UAE Mortgage Insights | NESTPATH",
  description:
    "Editorial guides on UAE mortgage pre-approval, fixed vs. variable rates, non-resident financing, and Islamic home finance.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "About Us", href: "/about/our-history" }, { label: "Blog" }]}
            tone="dark"
          />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-3">
            Editorial Insights
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            UAE Mortgage Guides &amp; Insights
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Practical, plain-English guides to help you navigate property financing across the UAE.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/about/blog/${post.slug}`}
              className="border border-black/15 group hover:border-black transition-colors flex flex-col bg-white"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#f7f7f7]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#303030]/65 mb-2.5">
                    <span>{post.category}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-black leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#303030]/80 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-medium text-black">
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

