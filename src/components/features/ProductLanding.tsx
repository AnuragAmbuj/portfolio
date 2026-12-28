import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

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
  status?: string;
  accentHex?: string;
  logoSrc: string;
  logoAlt: string;
  siteUrl: string;
  siteLabel: string;
  repoUrl?: string;
  atticSlug: string;
  heroScreenshot: ProductScreenshot;
  heroAspectClass?: string;
  heroCentered?: boolean;
  featureScreenshots: ProductScreenshot[];
  capabilities: ProductCapability[];
  docs: ProductDocLink[];
}

export default function ProductLanding({ product }: { readonly product: ProductLandingData }) {
  const accentStyle = product.accentHex ? { backgroundColor: product.accentHex } : undefined;
  const heroAspect = product.heroAspectClass ?? "aspect-[16/10] w-full";

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="pt-12 pb-16 md:pt-14 md:pb-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <Link
              href="/#creations"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-primary hover:opacity-80 transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio / {product.eyebrow}</span>
            </Link>
            {product.status && <span className="micro-label">{product.status}</span>}
          </div>

          <div className="space-y-6 max-w-4xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[58px] leading-[1.06] tracking-[-0.025em] font-normal text-foreground">
              {product.headline}
            </h1>

            <p className="text-[16px] sm:text-[17px] text-muted-foreground leading-[1.65] max-w-3xl">
              {product.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={product.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={accentStyle}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-primary text-white text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity"
              >
                <span>{product.siteLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              {product.repoUrl && (
                <Link
                  href={product.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-card text-foreground text-[13px] font-medium elev-sm hover:text-primary transition-colors"
                >
                  <span>View Source</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}

              <Link
                href={`/attic/${product.atticSlug}`}
                className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[12px] font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <span>Attic Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <span className="font-mono text-[11px] text-muted-foreground">{product.metaLine}</span>
          </div>

          {/* Floating Hero Screenshot — zero outer wrapper box, exact aspect ratio, aligned caption */}
          <figure className="mt-10 flex flex-col items-center">
            <div
              className={`relative ${heroAspect} rounded-[14px] overflow-hidden elev-lg`}
            >
              <Image
                src={product.heroScreenshot.src}
                alt={product.heroScreenshot.alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
            <figcaption
              className={`mt-4 w-full ${
                product.heroCentered
                  ? "max-w-[744px] flex flex-col items-center text-center gap-1"
                  : "flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              }`}
            >
              <span className="text-[13px] font-semibold text-foreground">
                {product.heroScreenshot.title}
              </span>
              <span className="text-[12px] text-muted-foreground">
                {product.heroScreenshot.description}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 01 Visual Walkthrough */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="space-y-2 mb-10">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              01 / Product Walkthrough
            </p>
            <h2 className="font-serif text-3xl sm:text-[38px] font-normal text-foreground">
              Inside {product.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.featureScreenshots.map((shot, idx) => (
              <figure
                key={shot.src}
                className="flex flex-col rounded-xl bg-card elev-md overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 626px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="p-6 space-y-1.5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-primary">
                    View {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-foreground">{shot.title}</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    {shot.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Architecture Ledger */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="space-y-2 mb-8">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              02 / Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-[38px] font-normal text-foreground">
              How it is built
            </h2>
          </div>

          <div>
            {product.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className={`grid grid-cols-1 md:grid-cols-[56px_320px_1fr] gap-2 md:gap-9 py-6 items-baseline ${
                  idx > 0 ? "rule-t" : ""
                }`}
              >
                <span className="font-mono text-[12px] font-semibold text-primary">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-[19px] font-medium text-foreground">{cap.title}</h3>
                <p className="text-[14px] text-muted-foreground leading-[1.65]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Documentation */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="space-y-2 mb-8">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              03 / Documentation
            </p>
            <h2 className="font-serif text-2xl sm:text-[34px] font-normal text-foreground">
              Guides &amp; References
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.docs.map((doc) => (
              <Link
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-card elev-md p-5 hover:-translate-y-0.5 transition-transform space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-foreground group-hover:text-primary transition-colors">
                    {doc.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-[12.5px] text-muted-foreground leading-relaxed">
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
