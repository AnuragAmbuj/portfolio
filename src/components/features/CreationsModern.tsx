import Link from "next/link";
import { ArrowUpRight, Terminal, Crown } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import TiltCard3D from "@/components/ui/TiltCard3D";

interface Creation {
  name: string;
  tagline: string;
  badge: string;
  stack: string;
  icon: typeof Terminal;
  highlights: string[];
  snippetTitle: string;
  snippetLines: { prefix?: string; text: string; muted?: boolean }[];
  primaryUrl: string;
  primaryLabel: string;
  primaryExternal?: boolean;
  repoUrl?: string;
  secondaryLink?: { label: string; url: string; external?: boolean };
}

const CREATIONS: Creation[] = [
  {
    name: "Symbiote",
    tagline:
      "The agentic terminal built for you and your agents — everything you expect from a terminal, plus an agent control plane.",
    badge: "Creator · Systems & UI",
    stack: "Rust · Metal / WGPU · Daemon-Owned PTY",
    icon: Terminal,
    highlights: [
      "Daemon-owned panes (symd) with real PTYs — closing the window never kills your shells.",
      "Unified manifest/v1 wire protocol — desktop app, sym CLI, and agents invoke the same commands.",
      "Attention Inbox approval gates, remote box profiles, and Ghostty-compatible theme/v1 palettes.",
    ],
    snippetTitle: "sym-protocol · manifest/v1",
    snippetLines: [
      { prefix: "$", text: "sym pane split --dir right" },
      { prefix: "$", text: "sym pane send --pane p2 \"cargo test\"" },
      { text: "ok  dispatched via symd socket", muted: true },
    ],
    primaryUrl: "/projects/symbiote",
    primaryLabel: "Explore Symbiote",
    repoUrl: "https://github.com/AnuragAmbuj/Symbiote",
    secondaryLink: {
      label: "Live Docs",
      url: "https://anuragambuj.github.io/Symbiote/",
      external: true,
    },
  },
  {
    name: "chesster.in",
    tagline:
      "A quiet place for a good game of chess — jump straight into a board as a guest, challenge a friend with a code, practice vs. a bot, or spectate live games.",
    badge: "Creator · Web & Realtime",
    stack: "Rust · WebSockets · React",
    icon: Crown,
    highlights: [
      "Zero-friction guest play — lands directly on an interactive 8×8 board with Blitz (3+2, 5+0) and Rapid (10+0, 15+10) clocks.",
      "Play online, invite a friend via shareable game code, practice with a bot, or spectate live games.",
      "Server-authoritative Rust backend over WebSockets with customizable board themes, focus mode, and sound controls.",
    ],
    snippetTitle: "chesster.in · chess, together",
    snippetLines: [
      { prefix: ">", text: "modes: Play online · Invite a friend · Practice with a bot" },
      { prefix: ">", text: "clocks: 3+2 Blitz · 5+0 Blitz · 10+0 Rapid · 15+10 Rapid" },
      { text: "live at https://chesster.in", muted: true },
    ],
    primaryUrl: "/projects/chesster",
    primaryLabel: "Explore chesster.in",
    secondaryLink: {
      label: "Play Live",
      url: "https://chesster.in",
      external: true,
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
            Original systems and web products I designed and shipped — an agentic terminal daemon
            in Rust and a server-authoritative multiplayer chess platform at chesster.in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {CREATIONS.map((creation) => {
            const Icon = creation.icon;
            return (
              <TiltCard3D key={creation.name} className="h-full">
                <article className="group relative h-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-card shadow-[0_2px_10px_rgba(0,0,0,0.04),0_16px_36px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),0_16px_36px_-12px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] transition-all duration-200">
                <div className="space-y-5">
                  {/* Header row */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary block">
                        {creation.badge}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mb-0.5">
                        {creation.name}
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground mb-0">
                        {creation.stack}
                      </p>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-0">
                    {creation.tagline}
                  </p>

                  {/* Code / terminal preview */}
                  <div className="rounded-xl bg-muted/55 overflow-hidden ring-1 ring-black/[0.04] dark:ring-white/[0.05]">
                    <div className="flex items-center justify-between px-4 py-2 bg-muted/80">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-foreground/15" />
                        <span className="w-2 h-2 rounded-full bg-foreground/15" />
                        <span className="w-2 h-2 rounded-full bg-foreground/15" />
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {creation.snippetTitle}
                      </span>
                    </div>
                    <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-foreground">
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

                  {/* Architectural highlights (clean rule-separated rows, no bullet chips) */}
                  <ul className="divide-y divide-border/35 pt-1">
                    {creation.highlights.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 first:pt-0 last:pb-0 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action links */}
                <div className="pt-6 mt-6 border-t border-border/35 flex flex-wrap items-center gap-3">
                  <Link
                    href={creation.primaryUrl}
                    target={creation.primaryExternal ? "_blank" : undefined}
                    rel={creation.primaryExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-medium shadow-[0_2px_8px_rgba(194,65,12,0.2)] hover:bg-primary/90 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{creation.primaryLabel}</span>
                    <ArrowUpRight size={15} />
                  </Link>

                  {creation.repoUrl && (
                    <Link
                      href={creation.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-background/80 text-foreground text-xs sm:text-sm font-medium ring-1 ring-black/[0.06] dark:ring-white/[0.08] hover:text-primary active:scale-[0.98] transition-all"
                    >
                      <GithubIcon />
                      <span>Source</span>
                    </Link>
                  )}

                  {creation.secondaryLink && (
                    <Link
                      href={creation.secondaryLink.url}
                      target={creation.secondaryLink.external ? "_blank" : undefined}
                      rel={creation.secondaryLink.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 px-2 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-auto"
                    >
                      <span>{creation.secondaryLink.label}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  )}
                </div>
              </article>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
