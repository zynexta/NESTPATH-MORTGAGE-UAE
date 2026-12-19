import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { FinalCTA } from "@/components/home/FinalCTA";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "About Us", href: "/about/our-history" },
              { label: "Blog", href: "/about/blog" },
              { label: post.category },
            ]}
            tone="dark"
          />
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/60 mb-3">
            <span>{post.category}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1]">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="bg-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 sm:h-96 w-full mb-10 bg-[#f7f7f7] border border-black/10">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover grayscale"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <p className="text-lg text-black font-medium leading-relaxed mb-8 border-l-2 border-black pl-5">
            {post.excerpt}
          </p>

          <div className="space-y-8">
            {post.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-heading font-bold text-2xl text-black">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base text-[#303030]/85 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-black/10">
            <Link
              href="/about/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-black hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Guides</span>
            </Link>
          </div>
        </div>
      </article>

      <FinalCTA />
    </>
  );
}

