import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { getDevtoPostBySlug } from "@/lib/devto";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getDevtoPostBySlug(slug);

  if (!post) {
    return { title: "Article not found — Nouman A Khan" };
  }

  return {
    title: `${post.title} — Nouman A Khan`,
    description:
      post.description ?? `Read ${post.title} by Nouman A Khan on Dev.to.`,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getDevtoPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[#fafaf7] py-10 sm:py-14">
      <Container>
        <article className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#63615c] transition-colors hover:text-[#7a5c2a]"
          >
            <span aria-hidden="true">←</span> Back to Blogs
          </Link>

          <header className="mt-8 border-b border-[#e6e4de] pb-8 sm:pb-10">
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-wide text-[#8a867c]">
              <span>{post.readable_publish_date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.reading_time_minutes} min read</span>
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#16171b] sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#63615c] sm:text-lg">
                {post.description}
              </p>
            )}
          </header>

          {post.cover_image && (
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#e6e4de] bg-white">
              <Image
                src={post.cover_image}
                alt=""
                width={1200}
                height={675}
                unoptimized
                sizes="(max-width: 768px) 100vw, 896px"
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-[#e6e4de] bg-white p-5 shadow-sm sm:mt-10 sm:p-8 md:p-10">
            <div
              className="prose prose-neutral max-w-none prose-headings:font-bold prose-headings:text-[#16171b] prose-p:text-[#4f4d48] prose-a:text-[#7a5c2a] prose-strong:text-[#16171b] prose-blockquote:border-[#c6a568] prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: post.body_html ?? "" }}
            />
          </div>
        </article>
      </Container>
    </div>
  );
}
