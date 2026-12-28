import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TOP_CREATIONS = [
  {
    name: "Symbiote",
    eyebrow: "Creator · Systems & UI",
    label: "Rust · WGPU",
    tagline:
      "The agentic terminal built for you and your agents — everything you expect from a terminal, plus an agent control plane.",
    screenshot: {
      src: "/projects/symbiote-workspace.png",
      alt: "Symbiote workspace with project spaces, panes, and agent sidebar",
      aspect: "aspect-[16/10] w-full",
    },
    highlights: [
      "Daemon-owned PTYs (symd) — closing the window never kills your shells.",
      "Unified manifest/v1 wire protocol shared by UI, CLI, and agents.",
      "Attention Inbox approval gates & Ghostty-compatible theme/v1 palettes.",
    ],
    primaryUrl: "/projects/symbiote",
    primaryLabel: "Explore Symbiote",
    primaryClass: "bg-foreground text-background",
    secondaryLinks: [
      { label: "Source", url: "https://github.com/AnuragAmbuj/Symbiote", external: true },
      { label: "Live Docs", url: "https://anuragambuj.github.io/Symbiote/", external: true },
    ],
  },
  {
    name: "chesster.in",
    eyebrow: "Creator · Web & Realtime",
    label: "Live Product",
    tagline:
      "A quiet place for a good game of chess — jump straight into a board as a guest, challenge a friend with a code, or practice vs. a bot.",
    screenshot: {
      src: "/projects/chesster.png",
      alt: "chesster.in interactive board and new game lobby",
      aspect: "aspect-[1200/1162] max-w-[368px] mx-auto",
    },
    highlights: [
      "Zero-friction guest play — lands directly on an interactive 8×8 board.",
      "Blitz (3+2, 5+0), Rapid (10+0, 15+10), friend codes, and live spectating.",
      "Tiered bots (Aarav, Vihaan, Arjun, Krishna) & sage / walnut / terracotta themes.",
    ],
    primaryUrl: "/projects/chesster",
    primaryLabel: "Explore chesster.in",
    primaryClass: "bg-[#3D6B52] text-white",
    secondaryLinks: [
      { label: "Play Live at chesster.in", url: "https://chesster.in", external: true },
    ],
  },
];

export default function CreationsModern() {
  return (
    <section id="creations" className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              01 / Flagship Creations
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-foreground">
              Built from first principles
            </h2>
            <p className="text-[15px] text-muted-foreground max-w-2xl leading-relaxed">
              Original systems and web products designed and shipped &mdash; an agentic terminal
              daemon in Rust, a server-authoritative chess platform, and a native Kubernetes client.
            </p>
          </div>
          <span className="font-mono text-[12px] font-medium text-foreground shrink-0">
            3 Products &#8599;
          </span>
        </div>

        {/* Top Row: Symbiote & chesster.in */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {TOP_CREATIONS.map((creation) => (
            <article
              key={creation.name}
              className="flex flex-col justify-between rounded-xl bg-card elev-md p-6 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-primary mb-1">
                      {creation.eyebrow}
                    </p>
                    <h3 className="font-serif text-[32px] leading-tight tracking-[-0.015em] font-normal text-foreground">
                      {creation.name}
                    </h3>
                  </div>
                  <span className="micro-label shrink-0 mt-1">{creation.label}</span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{creation.tagline}</p>

                {/* Real screenshot fitted to exact natural aspect ratio — zero side blur */}
                <Link
                  href={creation.primaryUrl}
                  className="block w-full"
                  aria-label={`Open ${creation.name} product page`}
                >
                  <div
                    className={`relative ${creation.screenshot.aspect} rounded-[10px] overflow-hidden elev-lg`}
                  >
                    <Image
                      src={creation.screenshot.src}
                      alt={creation.screenshot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 570px"
                      className="object-cover"
                    />
                  </div>
                </Link>

                <ul className="space-y-2 pt-1">
                  {creation.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-[12.5px] sm:text-[13px] text-muted-foreground leading-relaxed"
                    >
                      &mdash; {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-7 mt-auto">
                <Link
                  href={creation.primaryUrl}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity ${creation.primaryClass}`}
                >
                  <span>{creation.primaryLabel}</span>
                  <ArrowUpRight size={14} />
                </Link>

                <div className="flex items-center gap-4 font-mono text-[12px] font-medium text-muted-foreground">
                  {creation.secondaryLinks.map((sl) => (
                    <a
                      key={sl.label}
                      href={sl.url}
                      target={sl.external ? "_blank" : undefined}
                      rel={sl.external ? "noopener noreferrer" : undefined}
                      className="hover:text-primary transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>{sl.label}</span>
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width Band: KubeSpark */}
        <article className="mt-7 rounded-xl bg-card elev-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-[#2E4A66] dark:text-[#6B9AC4]">
                Creator &middot; Kubernetes Desktop Client
              </p>
              <span className="micro-label">Rust &middot; GPUI &middot; kube-rs</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] font-normal text-foreground">
              KubeSpark
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Operate Kubernetes with clarity, speed, and hindsight. Native GPU-accelerated client
              with 26 resource kinds, dynamic CRD catalog, Incident DVR time-travel replay, and
              FinOps Cost Lens.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects/kubespark"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-foreground text-background text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity"
              >
                <span>Explore KubeSpark</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href="https://github.com/AnuragAmbuj/kubespark"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Source &#8599; &middot; macOS &middot; Linux &middot; Win
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link href="/projects/kubespark" className="block" aria-label="Open KubeSpark product page">
              <div className="relative aspect-[1200/772] w-full rounded-[10px] overflow-hidden elev-lg">
                <Image
                  src="/projects/kubespark-dashboard.jpg"
                  alt="KubeSpark Cluster Overview showing health gauges, usage trend and the DVR timeline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
