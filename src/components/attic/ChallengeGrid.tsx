"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Challenge } from "@/services/attic/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

interface ChallengeGridProps {
  readonly challenges: Challenge[];
}

export default function ChallengeGrid({ challenges }: ChallengeGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      {challenges.map((project) => {
        const primarySite = project.links.find((l) => l.kind === "site");
        const primaryRepo = project.links.find((l) => l.kind === "repo");
        const previewShot = project.screenshots[0];
        const detailHref = project.productPath || `/attic/${project.slug}`;

        return (
          <motion.article
            key={project.id}
            variants={itemVariants}
            className="group flex flex-col justify-between bg-card rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.04),0_16px_36px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),0_16px_36px_-12px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] hover:-translate-y-0.5 transition-all duration-200"
          >
            <div>
              {/* Visual preview: real screenshot or code snippet */}
              {previewShot ? (
                <Link
                  href={detailHref}
                  className="block relative aspect-[16/9] w-full overflow-hidden bg-muted/40"
                >
                  <Image
                    src={previewShot.src}
                    alt={previewShot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>
              ) : project.snippet ? (
                <Link href={detailHref} className="block bg-muted/55">
                  <div className="flex items-center justify-between px-4 py-2 bg-muted/85">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-foreground/15" />
                      <span className="w-2 h-2 rounded-full bg-foreground/15" />
                      <span className="w-2 h-2 rounded-full bg-foreground/15" />
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {project.snippet.title}
                    </span>
                  </div>
                  <pre className="p-5 text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto text-foreground min-h-[168px] flex flex-col justify-center">
                    <code>
                      {project.snippet.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </code>
                  </pre>
                </Link>
              ) : null}

              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl shrink-0">{project.icon}</div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary block">
                      {project.category}
                    </span>
                    <p className="text-xs text-muted-foreground font-medium mb-0">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                </div>

                <h2 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors mb-0">
                  <Link href={detailHref}>{project.title}</Link>
                </h2>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-0">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 border-t border-border/35 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <Link
                  href={detailHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all"
                >
                  <span>{project.productPath ? "Product Page" : "Details & Docs"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {project.productPath && (
                  <Link
                    href={`/attic/${project.slug}`}
                    className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    Archive Notes
                  </Link>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs font-medium">
                {primarySite && (
                  <Link
                    href={primarySite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                {primaryRepo && (
                  <Link
                    href={primaryRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
