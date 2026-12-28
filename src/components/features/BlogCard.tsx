"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";

interface BlogCardProps {
  readonly post: {
    readonly id: string;
    readonly title: string;
    readonly excerpt: string | null;
    readonly slug: string;
    readonly imageUrl: string | null;
    readonly createdAt: Date;
  };
  readonly index: number;
}

export default function BlogCard({ post }: BlogCardProps) {
  let dateLabel = "Recent";
  try {
    const d = new Date(post.createdAt);
    if (!isNaN(d.getTime())) dateLabel = format(d, "MMM d, yyyy");
  } catch {
    dateLabel = "Recent";
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col justify-between rounded-xl bg-card elev-md overflow-hidden hover:-translate-y-0.5 transition-transform h-full"
    >
      <div>
        {post.imageUrl && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              unoptimized={post.imageUrl.includes("pollinations.ai")}
            />
          </div>
        )}
        <div className="p-6 sm:p-7 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="micro-label">Article</span>
            <span className="font-mono text-[11px] text-muted-foreground">{dateLabel}</span>
          </div>
          <h3 className="font-serif text-2xl font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
          <p className="text-[13.5px] text-muted-foreground leading-relaxed line-clamp-3">
            {post.excerpt || "Read more about this topic..."}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between font-mono text-[12px]">
        <span className="text-muted-foreground">Anurag Ambuj</span>
        <span className="font-medium text-primary inline-flex items-center gap-1">
          Read <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  );
}
