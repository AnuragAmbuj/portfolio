import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import BlogCard from "@/components/features/BlogCard";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Writing | Anurag Ambuj",
  description: "Field notes on software engineering, distributed systems, Rust, and architecture.",
};

export default async function BlogIndex() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  const [lead, ...rest] = posts;

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-14 md:py-16">
      <header className="mb-12 space-y-3">
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
          Field Notes
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-foreground">
          Notes from the engine room
        </h1>
        <p className="text-[15px] sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Field reports on software engineering &mdash; systems that shipped, ones that broke, and
          what they taught me.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="rounded-xl bg-card elev-md py-16 px-6 text-center space-y-3">
          <p className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            Nothing published yet
          </p>
          <h2 className="font-serif text-3xl font-normal text-foreground">
            The first essays are being written.
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Check back soon or head back to the work.
          </p>
          <div className="pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground text-background px-5 py-2.5 text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity"
            >
              <span>See selected work</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {lead && (
            <Link
              href={`/blog/${lead.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-[14px] bg-card elev-lg overflow-hidden hover:-translate-y-0.5 transition-transform"
            >
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="micro-label">Featured</span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {new Date(lead.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-[34px] leading-[1.16] tracking-[-0.015em] font-normal text-foreground group-hover:text-primary transition-colors">
                    {lead.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                    {lead.excerpt || "Read the full essay."}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-[12px]">
                  <span className="text-muted-foreground">{lead.authorName || "Anurag Ambuj"}</span>
                  <span className="font-medium text-primary inline-flex items-center gap-1">
                    Read Article <ArrowRight size={13} />
                  </span>
                </div>
              </div>
              {lead.imageUrl ? (
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-muted overflow-hidden">
                  <Image
                    src={lead.imageUrl}
                    alt={lead.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                    unoptimized={lead.imageUrl.includes("pollinations.ai")}
                  />
                </div>
              ) : (
                <div className="lg:col-span-5 bg-[#15171A] text-[#D4CFC4] p-8 flex flex-col justify-center font-mono text-xs leading-relaxed">
                  <span className="text-[#E8603C] text-[10px] tracking-[0.12em] uppercase mb-3">
                    Field Notes &middot; Essay
                  </span>
                  <span className="text-[#F2EFE9] text-sm font-medium">{lead.slug}</span>
                </div>
              )}
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {rest.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
