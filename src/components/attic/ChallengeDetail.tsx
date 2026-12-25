"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, FileText, Layers } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import { Challenge } from "@/services/attic/types";

interface ChallengeDetailProps {
  readonly challenge: Challenge;
}

export default function ChallengeDetail({ challenge }: ChallengeDetailProps) {
  const primarySite = challenge.links.find((l) => l.kind === "site");
  const primaryRepo = challenge.links.find((l) => l.kind === "repo");
  const docLinks = challenge.links.filter((l) => l.kind === "docs");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-14"
    >
      {/* Header & Primary Links */}
      <div className="space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-0">
            {challenge.category}
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-0">
            {challenge.tags.join(" · ")}
          </p>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{challenge.title}</h1>

        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
          {challenge.fullDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {challenge.productPath && (
            <Link
              href={challenge.productPath}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium shadow-[0_2px_10px_rgba(194,65,12,0.22)] hover:bg-primary/90 transition-all"
            >
              <Layers className="w-4 h-4" />
              <span>Open Product Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
          {primarySite && (
            <Link
              href={primarySite.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                challenge.productPath
                  ? "bg-card text-foreground shadow-[0_1px_4px_rgba(0,0,0,0.05),0_6px_18px_-6px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:-translate-y-0.5"
                  : "bg-primary text-primary-foreground shadow-[0_2px_10px_rgba(194,65,12,0.22)] hover:bg-primary/90"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{primarySite.label}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
          {primaryRepo && (
            <Link
              href={primaryRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card text-foreground text-sm font-medium shadow-[0_1px_4px_rgba(0,0,0,0.05),0_6px_18px_-6px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon />
              <span>{primaryRepo.label}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Screenshots Gallery */}
      {challenge.screenshots.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-bold tracking-tight">Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenge.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="rounded-xl overflow-hidden bg-card shadow-[0_2px_8px_rgba(0,0,0,0.04),0_12px_30px_-10px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.3),0_12px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.04] dark:ring-white/[0.06]"
              >
                <div className="relative aspect-[16/10] w-full bg-muted/40">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                {shot.caption && (
                  <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Code / Terminal Preview */}
      {challenge.snippet && (
        <section className="space-y-3">
          <h2 className="text-2xl font-bold tracking-tight">Quick Preview</h2>
          <div className="rounded-xl bg-muted/55 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.03),0_10px_24px_-10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] dark:ring-white/[0.06]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-muted/85">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {challenge.snippet.title}
              </span>
            </div>
            <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto text-foreground">
              <code>
                {challenge.snippet.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </section>
      )}

      {/* Architecture & Highlights */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Architecture &amp; Key Details</h2>

        <div className="divide-y divide-border/40 border-t border-b border-border/40">
          {challenge.steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-[56px_260px_1fr] gap-2 md:gap-8 py-6 items-baseline"
            >
              <span className="text-primary font-mono text-xs font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-0">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-0">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specific Documentation Links */}
      {docLinks.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Documentation &amp; References</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {docLinks.map((doc) => (
              <Link
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-card shadow-[0_1px_4px_rgba(0,0,0,0.03),0_8px_20px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_4px_rgba(0,0,0,0.25),0_8px_20px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] hover:-translate-y-0.5 transition-all"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  {doc.label}
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
