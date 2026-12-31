import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { getAllDevtoPosts } from "@/lib/devto";

export const metadata: Metadata = {
  title: "Blog — Nouman A Khan",
  description:
    "Articles and notes on software engineering, AI, and building products by Nouman A Khan.",
};

export default async function BlogPage() {
  const posts = await getAllDevtoPosts();

  return (
    <div className="min-h-screen bg-[#fafaf7]">
      <section className="relative -mt-16 overflow-hidden bg-[#0e0f12] pb-14 pt-40 text-white sm:pb-16 sm:pt-44">
        <Container>
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-[#3a3b3d] bg-[#24252a] px-4 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#c6a568]">
              Writing &amp; Notes
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              The <span className="text-[#c6a568]">Blog.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#a8a296] sm:text-lg">
              Thoughts, lessons, and ideas on building software and working with
              emerging technology.
            </p>
          </div>
        </Container>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#fafaf7]" />
      </section>

      <section className="overflow-x-clip py-12 sm:py-16">
        <Container>
          {posts.length > 0 ? (
            <div className="relative isolate">
              <div className="pointer-events-none absolute -left-10 top-10 -z-10 h-48 w-48 rounded-full bg-[#c6a568]/15 blur-[100px]" />
              <div className="pointer-events-none absolute -right-10 bottom-10 -z-10 h-56 w-56 rounded-full bg-[#d8bd83]/20 blur-[110px]" />
              <div
                className={`grid gap-6 ${
                  posts.length === 1
                    ? "mx-auto max-w-2xl"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/65 shadow-[0_8px_32px_rgba(14,15,18,0.07)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-[#d8bd83]/70 hover:bg-white/80 hover:shadow-xl hover:shadow-[#c6a568]/15"
                  >
                    {post.cover_image && (
                      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/70 bg-white/40">
                        <Image
                          src={post.cover_image}
                          alt=""
                          width={1200}
                          height={675}
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-wide text-[#8a867c]">
                        <span>{post.readable_publish_date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.reading_time_minutes} min read</span>
                      </div>
                      <h2 className="text-lg font-bold leading-snug text-[#16171b] transition-colors group-hover:text-[#7a5c2a]">
                        {post.title}
                      </h2>
                      {post.description && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#63615c]">
                          {post.description}
                        </p>
                      )}
                      <span className="mt-auto pt-5 font-mono text-xs font-bold uppercase tracking-wider text-[#7a5c2a]">
                        Read article <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#e6e4de] bg-white px-6 py-14 text-center shadow-sm">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a5c2a]">
                Blog
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#16171b]">
                No articles yet
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#63615c]">
                New writing will appear here when it is published on Dev.to.
              </p>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
