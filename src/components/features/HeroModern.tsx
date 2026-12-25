"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import LinkedinIcon from "@/components/icons/LinkedinIcon";

export default function HeroModern() {
  return (
    <section className="relative pt-14 pb-20 md:pt-28 md:pb-32">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="max-w-3xl space-y-8">
          <p className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-[0.2em] text-primary uppercase">
            <span className="inline-block h-px w-10 bg-primary" aria-hidden="true" />
            The latest release
          </p>

          <div className="space-y-5">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground">
              Product engineering that speaks plainly and ships reliably
            </h1>
            <p className="text-xl sm:text-2xl text-foreground/85 font-medium">
              Anurag Ambuj — distributed systems and backend engineering in{" "}
              <span className="text-primary font-semibold">Java, Go, Rust &amp; Zig</span>.
            </p>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            A decade of designing and scaling backend platforms across semiconductor manufacturing,
            EV mobility and fintech — and creator of{" "}
            <Link
              href="/#creations"
              className="text-foreground font-medium underline decoration-primary/50 underline-offset-4 hover:text-primary transition-colors"
            >
              Symbiote
            </Link>{" "}
            (an agentic terminal in Rust) and{" "}
            <Link
              href="/#creations"
              className="text-foreground font-medium underline decoration-primary/50 underline-offset-4 hover:text-primary transition-colors"
            >
              chesster.in
            </Link>{" "}
            (a server-authoritative multiplayer chess platform).
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#creations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm shadow-[0_2px_10px_rgba(194,65,12,0.22)] hover:bg-primary/90 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore my creations</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-card/90 backdrop-blur-sm text-foreground font-medium text-sm shadow-[0_1px_4px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:text-primary active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Read the writing</span>
            </Link>

            <div className="flex items-center gap-2 pl-2">
              <Link
                href="https://github.com/AnuragAmbuj"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-card/90 text-foreground/70 ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon />
              </Link>
              <Link
                href="https://www.linkedin.com/in/anuragambuj/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-card/90 text-foreground/70 ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
