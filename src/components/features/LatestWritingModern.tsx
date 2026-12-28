import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { format } from "date-fns";

export default async function LatestWritingModern() {
  let posts: Array<{
    id: string;
    title: string;
    excerpt: string | null;
    slug: string;
    createdAt: Date;
  }> = [];

  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        excerpt: true,
        slug: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error("Error fetching latest posts for homepage:", error);
  }

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              05 / Writing
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-foreground">
              Notes from the engine room
            </h2>
            <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed">
              Essays and notes on software engineering and systems architecture.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-foreground hover:text-primary transition-colors self-start md:self-end"
          >
            <span>All Articles</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-xl bg-card elev-md p-6 hover:-translate-y-0.5 transition-transform"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-[11px] text-muted-foreground block">
                    {format(new Date(post.createdAt), "MMM d, yyyy")}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt || "Read article"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-primary pt-5">
                  Read <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-card elev-md px-6 py-6 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-medium text-foreground">
                Nothing published yet
              </h3>
              <p className="text-sm text-muted-foreground">
                The first essays are being written. Check back soon or head back to the work.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-background text-foreground text-[13px] font-medium elev-sm hover:text-primary transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>See selected work</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        )}

        {/* Elevated Contact CTA Band */}
        <div className="rounded-[14px] bg-[#141311] dark:bg-[#181715] text-[#F6F4EF] px-7 py-8 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 elev-lg">
          <div className="space-y-1.5">
            <h3 className="font-serif text-3xl font-normal tracking-[-0.015em]">Get in touch</h3>
            <p className="text-[15px] text-[#B8B2A6]">
              Questions about a system, or want to talk architecture? The inbox is open.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity shrink-0 self-start sm:self-auto"
          >
            <span>Send message</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
