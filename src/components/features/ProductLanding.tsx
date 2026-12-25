import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";

export interface ProductScreenshot {
  src: string;
  alt: string;
  title: string;
  description: string;
}

export interface ProductCapability {
  title: string;
  description: string;
}

export interface ProductDocLink {
  label: string;
  description: string;
  url: string;
}

export interface ProductLandingData {
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  metaLine: string;
  logoSrc: string;
  logoAlt: string;
  siteUrl: string;
  siteLabel: string;
  repoUrl?: string;
  atticSlug: string;
  heroScreenshot: ProductScreenshot;
  featureScreenshots: ProductScreenshot[];
  capabilities: ProductCapability[];
  docs: ProductDocLink[];
}

export default function ProductLanding({ product }: { readonly product: ProductLandingData }) {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="pt-8 pb-16 md:pt-14 md:pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <Link
            href="/#creations"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="space-y-6 max-w-3xl">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-card shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] shrink-0">
                <Image
                  src={product.logoSrc}
                  alt={product.logoAlt}
                  fill
                  sizes="44px"
                  className="object-contain p-1.5"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-0">
                  {product.eyebrow}
                </p>
                <p className="text-xs text-muted-foreground mb-0 mt-0.5">{product.metaLine}</p>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              {product.headline}
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {product.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={product.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium shadow-[0_2px_10px_rgba(194,65,12,0.22)] hover:bg-primary/90 active:scale-[0.98] transition-all"
              >
                <span>{product.siteLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              {product.repoUrl && (
                <Link
                  href={product.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card text-foreground text-sm font-medium shadow-[0_1px_4px_rgba(0,0,0,0.05),0_6px_18px_-6px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] dark:ring-white/[0.07] hover:-translate-y-0.5 transition-all"
                >
                  <GithubIcon />
                  <span>View Source</span>
                </Link>
              )}

              <Link
                href={`/attic/${product.atticSlug}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <span>Attic Archive</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Hero Screenshot */}
          <figure className="mt-12 rounded-2xl overflow-hidden bg-card shadow-[0_4px_20px_rgba(0,0,0,0.05),0_24px_60px_-16px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35),0_24px_60px_-16px_rgba(0,0,0,0.6)] ring-1 ring-black/[0.04] dark:ring-white/[0.06]">
            <div className="relative aspect-[16/10] w-full bg-muted/40">
              <Image
                src={product.heroScreenshot.src}
                alt={product.heroScreenshot.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-card">
              <span className="text-sm font-semibold text-foreground">
                {product.heroScreenshot.title}
              </span>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {product.heroScreenshot.description}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Visual Walkthrough */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Product Walkthrough
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Inside {product.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {product.featureScreenshots.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden bg-card shadow-[0_2px_8px_rgba(0,0,0,0.04),0_12px_30px_-10px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.3),0_12px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="relative aspect-[16/10] w-full bg-muted/40 overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.015] transition-transform duration-300"
                  />
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <h3 className="text-base font-semibold text-foreground mb-0">{shot.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-0">
                    {shot.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Capabilities (rule-separated rows, zero bullet chips) */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Architecture
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              How it is built
            </h2>
          </div>

          <div className="divide-y divide-border/40 border-t border-b border-border/40">
            {product.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="grid grid-cols-1 md:grid-cols-[72px_280px_1fr] gap-2 md:gap-8 py-6 items-baseline"
              >
                <span className="text-xs font-mono text-primary font-semibold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-0">
                  {cap.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-0">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation & Links */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Documentation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Guides &amp; References
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.docs.map((doc) => (
              <Link
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl bg-card shadow-[0_1px_4px_rgba(0,0,0,0.03),0_8px_20px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_4px_rgba(0,0,0,0.25),0_8px_20px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.04] dark:ring-white/[0.06] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    <FileText className="w-4 h-4 text-primary shrink-0" />
                    {doc.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-0">
                  {doc.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
