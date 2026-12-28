"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Challenge } from "@/services/attic/types";

interface ChallengeGridProps {
  readonly challenges: Challenge[];
}

export default function ChallengeGrid({ challenges }: ChallengeGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(challenges.map((c) => c.category)));
    return ["All", ...cats];
  }, [challenges]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return challenges.filter((c) => {
      const catOk = activeCategory === "All" || c.category === activeCategory;
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [challenges, activeCategory, query]);

  return (
    <div className="space-y-9">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-[12px] font-medium transition-colors elev-sm ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat === "All" ? `All (${challenges.length})` : cat}
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center w-full md:w-72">
          <Search size={14} className="absolute left-3 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search archive…"
            aria-label="Search Attic archive"
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-card text-[12.5px] text-foreground placeholder:text-muted-foreground elev-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </label>
      </div>

      {/* Generous 2-column grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-card elev-md p-12 text-center space-y-2">
          <p className="font-serif text-xl text-foreground">No matching builds</p>
          <p className="text-sm text-muted-foreground">Try clearing your search or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-9">
          {filtered.map((project, idx) => {
            const primarySite = project.links.find((l) => l.kind === "site");
            const primaryRepo = project.links.find((l) => l.kind === "repo");
            const previewShot = project.screenshots[0];
            const detailHref = project.productPath || `/attic/${project.slug}`;

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between bg-card rounded-xl overflow-hidden elev-md hover:-translate-y-0.5 transition-transform"
              >
                <div>
                  {previewShot ? (
                    <Link
                      href={detailHref}
                      className="block relative aspect-[16/10] w-full overflow-hidden"
                    >
                      <Image
                        src={previewShot.src}
                        alt={previewShot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 624px"
                        className="object-cover object-top"
                      />
                    </Link>
                  ) : project.snippet ? (
                    <Link href={detailHref} className="block bg-[#15171A] text-[#D4CFC4]">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1D2026] font-mono text-[10px] text-[#9BA1AC]">
                        <span aria-hidden="true">&middot; &middot; &middot;</span>
                        <span>{project.snippet.title}</span>
                      </div>
                      <pre className="p-5 text-[12px] font-mono leading-relaxed overflow-x-auto min-h-[210px] flex flex-col justify-center">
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

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-primary">
                        {String(idx + 1).padStart(2, "0")} &middot; {project.category}
                      </span>
                      <span className="micro-label">
                        {primarySite ? "Live" : project.productPath ? "Active" : "Archive"}
                      </span>
                    </div>

                    <h2 className="font-serif text-[28px] leading-tight font-medium text-foreground group-hover:text-primary transition-colors">
                      <Link href={detailHref}>{project.title}</Link>
                    </h2>

                    <p className="text-[13.5px] text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="micro-label">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] font-medium">
                  <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                  >
                    <span>Read Architecture Notes</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-4 text-primary">
                    {primarySite && (
                      <Link
                        href={primarySite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                      >
                        <span>Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {primaryRepo && (
                      <Link
                        href={primaryRepo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
