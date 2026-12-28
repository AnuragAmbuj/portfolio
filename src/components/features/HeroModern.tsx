import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DOSSIER_BUILDS = [
  { idx: "01", name: "Symbiote", sub: "Agentic Terminal", stack: "Rust / Metal", href: "/projects/symbiote" },
  { idx: "02", name: "chesster.in", sub: "Realtime Chess", stack: "Rust / WS", href: "/projects/chesster" },
  { idx: "03", name: "KubeSpark", sub: "K8s Desktop Client", stack: "Rust / GPUI", href: "/projects/kubespark" },
];

export default function HeroModern() {
  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] leading-[1.07] tracking-[-0.028em] font-normal text-foreground">
              I build backend systems that hold up, and tools I want to use.
            </h1>

            <p className="text-lg sm:text-xl font-medium text-foreground leading-relaxed max-w-2xl">
              Anurag Ambuj &mdash; a decade of distributed systems in{" "}
              <span className="text-primary">Java, Go, Rust &amp; Zig</span>, currently at Applied
              Materials.
            </p>

            <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.65] max-w-xl">
              I&apos;ve scaled platforms across semiconductor manufacturing, EV mobility, and
              fintech. Outside of work I build{" "}
              <Link
                href="/projects/symbiote"
                className="text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
              >
                Symbiote
              </Link>{" "}
              (an agentic terminal),{" "}
              <Link
                href="/projects/kubespark"
                className="text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
              >
                KubeSpark
              </Link>{" "}
              (a native Kubernetes client), and{" "}
              <Link
                href="/projects/chesster"
                className="text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
              >
                chesster.in
              </Link>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/#creations"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity"
              >
                <span>Explore my creations</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-card text-foreground text-[13px] font-medium elev-sm hover:text-primary transition-colors"
              >
                <span>Read the writing</span>
              </Link>

              <div className="flex items-center gap-2 pl-2 font-mono text-[11px] font-medium tracking-wider text-muted-foreground">
                <a
                  href="https://github.com/AnuragAmbuj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  GH
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href="https://www.linkedin.com/in/anuragambuj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  IN
                </a>
              </div>
            </div>
          </div>

          {/* Right Systems Dossier Card (borderless elevated plate) */}
          <aside className="lg:col-span-5 lg:pl-4">
            <div className="rounded-xl bg-card elev-md overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 bg-muted/60 font-mono text-[10px] font-medium tracking-[0.12em] uppercase">
                <span className="text-muted-foreground">Index / Systems Dossier</span>
                <span className="text-muted-foreground">Active</span>
              </div>

              <div className="grid grid-cols-3 px-5 py-5 gap-3">
                <div>
                  <div className="font-serif text-[26px] font-medium leading-none text-foreground">
                    10+
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-muted-foreground mt-1.5">
                    Years Exp
                  </div>
                </div>
                <div>
                  <div className="font-serif text-[26px] font-medium leading-none text-foreground">
                    500M+
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-muted-foreground mt-1.5">
                    Req / Day
                  </div>
                </div>
                <div>
                  <div className="font-serif text-[26px] font-medium leading-none text-foreground">
                    03
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-muted-foreground mt-1.5">
                    Products
                  </div>
                </div>
              </div>

              <div className="px-5 pb-4 pt-1">
                <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-muted-foreground mb-1">
                  Current Role
                </div>
                <div className="text-[15px] font-semibold text-foreground">
                  Software Engineering Expert
                </div>
                <div className="font-mono text-[12px] text-primary mt-0.5">
                  Applied Materials &middot; Jun 2025 &ndash; Present
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 space-y-2">
                {DOSSIER_BUILDS.map((b) => (
                  <Link
                    key={b.name}
                    href={b.href}
                    className="group flex items-center justify-between py-2.5 px-3 -mx-3 rounded-lg hover:bg-muted/60 transition-colors"
                  >
                    <div>
                      <div className="font-mono text-[13px] font-medium text-foreground group-hover:text-primary transition-colors">
                        <span className="text-muted-foreground mr-2">{b.idx}</span>
                        {b.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground pl-6">{b.sub}</div>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">{b.stack}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
