"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, FileText } from "lucide-react";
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
      className="space-y-12"
    >
      {/* Header & Primary Links */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            {challenge.category}
          </span>
          {challenge.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted text-foreground/80 border border-border/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{challenge.title}</h1>

        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
          {challenge.fullDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {primarySite && (
            <Link
              href={primarySite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card border border-border text-foreground text-sm font-medium hover:border-primary/50 hover:bg-muted/50 transition-all"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {challenge.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="rounded-xl overflow-hidden border border-border bg-card"
              >
                <div className="relative aspect-[16/10] w-full bg-muted">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                {shot.caption && (
                  <figcaption className="px-4 py-2.5 text-xs font-medium text-muted-foreground border-t border-border/70">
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
          <div className="rounded-xl bg-muted/60 border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/90">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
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

        <div className="relative border-l-2 border-border ml-3 pl-8 pb-2 space-y-10">
          {challenge.steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-[41px] top-0 bg-background p-1">
                <div className="w-4 h-4 rounded-full border-2 border-primary bg-background" />
              </span>

              <h3 className="text-lg sm:text-xl font-semibold mb-1.5 flex items-center gap-2">
                <span className="text-muted-foreground font-mono text-sm opacity-60 mr-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specific Documentation Links */}
      {docLinks.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Documentation &amp; References</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {docLinks.map((doc) => (
              <Link
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-muted/40 transition-all"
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
