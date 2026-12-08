import Link from "next/link";
import { ArrowUpRight, Terminal, Cpu, BookOpen } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";

interface Creation {
  name: string;
  tagline: string;
  badge: string;
  stack: string;
  icon: typeof Terminal;
  highlights: string[];
  snippetTitle: string;
  snippetLines: { prefix?: string; text: string; muted?: boolean }[];
  siteUrl: string;
  siteLabel: string;
  repoUrl: string;
  extraLink?: { label: string; url: string };
}

const CREATIONS: Creation[] = [
  {
    name: "Symbiote",
    tagline:
      "An agentic terminal emulator for macOS and Linux where the desktop UI, CLI, and AI agents share one live workspace.",
    badge: "Creator · Systems & UI",
    stack: "Rust · GPUI · Unix Sockets",
    icon: Terminal,
    highlights: [
      "Daemon-owned panes (symd) with real PTYs — closing the window never kills your shells.",
      "Unified manifest/v1 wire protocol — desktop app, sym CLI, and agents invoke the exact same commands.",
      "Ghostty-compatible theme/v1 data model — instant palette repaints without re-parsing cells.",
    ],
    snippetTitle: "sym-protocol · manifest/v1",
    snippetLines: [
      { prefix: "$", text: "sym pane split --dir right" },
      { prefix: "$", text: "sym pane send --pane p2 \"cargo test\"" },
      { text: "ok  dispatched via symd socket", muted: true },
    ],
    siteUrl: "https://anuragambuj.github.io/Symbiote/",
    siteLabel: "Visit Symbiote",
    repoUrl: "https://github.com/AnuragAmbuj/Symbiote",
  },
  {
    name: "Bhailang (bhaic)",
    tagline:
      "A self-contained compiler for Serious Bhailang written in pure Intel-syntax x86-64 assembly with zero C or libc dependencies.",
    badge: "Creator · Compiler",
    stack: "x86-64 Assembly · Linux ELF",
    icon: Cpu,
    highlights: [
      "Compiles .bhai Hinglish source directly to standalone, statically linked Linux x86-64 ELF binaries.",
      "Value structs (dhancha bhai), nominal protocols (niyam bhai) with O(1) dispatch, and 9 embedded stdlib modules.",
      "Compile-time use-after-free & arena escape checks, plus direct syscalls for file I/O and TCP/UDP/Unix sockets.",
    ],
    snippetTitle: "hello.bhai · static ELF",
    snippetLines: [
      { text: "hi bhai" },
      { text: '  bol bhai "Hello, Bhailang!";' },
      { text: "bye bhai" },
      { prefix: "$", text: "./bhaic hello.bhai -o hello && ./hello", muted: true },
    ],
    siteUrl: "https://anuragambuj.github.io/bhailang/",
    siteLabel: "Language Docs",
    repoUrl: "https://github.com/AnuragAmbuj/bhailang",
    extraLink: {
      label: "Cookbook",
      url: "https://github.com/AnuragAmbuj/bhailang-cookbook",
    },
  },
];

export default function CreationsModern() {
  return (
    <section id="creations" className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-12">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">
            <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
            Flagship Creations
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            Built from first principles
          </h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base max-w-2xl">
            Two original systems projects I designed and built from scratch — an agentic terminal
            daemon in Rust and a zero-dependency native compiler in pure x86-64 assembly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CREATIONS.map((creation) => {
            const Icon = creation.icon;
            return (
              <article
                key={creation.name}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 shadow-sm"
              >
                <div className="space-y-5">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary block">
                          {creation.badge}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                          {creation.name}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-muted border border-border text-muted-foreground shrink-0">
                      {creation.stack}
                    </span>
                  </div>

                  {/* Tagline */}
                  <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                    {creation.tagline}
                  </p>

                  {/* Code / terminal preview */}
                  <div className="rounded-lg bg-muted/60 border border-border/80 overflow-hidden">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-border/60 bg-muted/80">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-border" />
                        <span className="w-2 h-2 rounded-full bg-border" />
                        <span className="w-2 h-2 rounded-full bg-border" />
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {creation.snippetTitle}
                      </span>
                    </div>
                    <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto text-foreground">
                      <code>
                        {creation.snippetLines.map((line, i) => (
                          <span
                            key={i}
                            className={`block ${line.muted ? "text-muted-foreground" : "text-foreground"}`}
                          >
                            {line.prefix && (
                              <span className="text-primary select-none mr-2">{line.prefix}</span>
                            )}
                            {line.text}
                          </span>
                        ))}
                      </code>
                    </pre>
                  </div>

                  {/* Architectural highlights */}
                  <ul className="space-y-2 pt-1">
                    {creation.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action links */}
                <div className="pt-6 mt-6 border-t border-border/70 flex flex-wrap items-center gap-3">
                  <Link
                    href={creation.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-medium hover:bg-primary/90 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{creation.siteLabel}</span>
                    <ArrowUpRight size={15} />
                  </Link>

                  <Link
                    href={creation.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-background border border-border text-foreground text-xs sm:text-sm font-medium hover:border-primary/50 hover:bg-muted/50 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <GithubIcon />
                    <span>Source</span>
                  </Link>

                  {creation.extraLink && (
                    <Link
                      href={creation.extraLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-auto"
                    >
                      <BookOpen size={14} />
                      <span>{creation.extraLink.label}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
