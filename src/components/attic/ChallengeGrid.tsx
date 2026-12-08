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
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {challenges.map((project) => {
        const primarySite = project.links.find((l) => l.kind === "site");
        const primaryRepo = project.links.find((l) => l.kind === "repo");
        const previewShot = project.screenshots[0];

        return (
          <motion.article
            key={project.id}
            variants={itemVariants}
            className="group flex flex-col justify-between bg-card hover:bg-muted/30 border border-border hover:border-primary/40 rounded-xl overflow-hidden transition-all duration-200"
          >
            <div>
              {/* Visual preview: real screenshot or code snippet */}
              {previewShot ? (
                <Link
                  href={`/attic/${project.slug}`}
                  className="block relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted"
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
                <Link
                  href={`/attic/${project.slug}`}
                  className="block border-b border-border bg-muted/60"
                >
                  <div className="flex items-center justify-between px-4 py-2 border-b border-border/60 bg-muted/90">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-border" />
                      <span className="w-2 h-2 rounded-full bg-border" />
                      <span className="w-2 h-2 rounded-full bg-border" />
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

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 rounded-lg border border-primary/20">
                      {project.icon}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      {project.category}
                    </span>
                  </div>

                  {project.screenshots.length > 1 && (
                    <span className="text-xs font-mono text-muted-foreground px-2.5 py-1 rounded-full bg-muted border border-border">
                      {project.screenshots.length} screenshots
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold mb-2.5 group-hover:text-primary transition-colors">
                  <Link href={`/attic/${project.slug}`}>{project.title}</Link>
                </h2>

                <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted text-foreground/80 border border-border/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 border-t border-border/70 bg-muted/20 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/attic/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all"
              >
                <span>Details &amp; Docs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-3 text-xs font-medium">
                {primarySite && (
                  <Link
                    href={primarySite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Docs</span>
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
