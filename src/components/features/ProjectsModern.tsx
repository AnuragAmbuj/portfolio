import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { getGithubProjects } from "@/lib/github";

export default async function ProjectsModern() {
  const allProjects = await getGithubProjects();

  const featuredProjects = [...allProjects]
    .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime())
    .slice(0, 4);

  const [lead, ...rest] = featuredProjects;

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              02 / Selected Work
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-foreground">
              Projects with a point of view
            </h2>
            <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed">
              Repositories and open source projects from GitHub &mdash; the four most recently
              pushed.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-foreground hover:text-primary transition-colors self-start md:self-end"
          >
            <span>All Projects</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="space-y-6">
          {/* Lead Full-Width Card */}
          {lead && (
            <Link
              href={lead.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-xl bg-card elev-md p-6 sm:p-7 hover:-translate-y-0.5 transition-transform"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  {lead.languages?.[0] ? (
                    <span className="micro-label">{lead.languages[0].name}</span>
                  ) : lead.tech?.[0] ? (
                    <span className="micro-label">{lead.tech[0]}</span>
                  ) : null}
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Updated{" "}
                    {new Date(lead.pushedAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  {lead.stars !== undefined && lead.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                      <Star size={11} className="text-primary" />
                      {lead.stars}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-foreground group-hover:text-primary transition-colors">
                  {lead.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lead.description || "Open source project on GitHub."}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-primary shrink-0">
                View Repo <ArrowUpRight size={14} />
              </span>
            </Link>
          )}

          {/* 3 Compact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rest.map((project) => (
              <Link
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl bg-card elev-md p-6 hover:-translate-y-0.5 transition-transform"
              >
                <div className="space-y-3">
                  {project.languages?.[0] ? (
                    <span className="micro-label">{project.languages[0].name}</span>
                  ) : project.tech?.[0] ? (
                    <span className="micro-label">{project.tech[0]}</span>
                  ) : null}

                  <h3 className="font-serif text-[22px] font-medium text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-3">
                    {project.description || "Open source project on GitHub."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 font-mono text-[11px]">
                  <span className="text-muted-foreground">
                    Updated{" "}
                    {new Date(project.pushedAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors inline-flex items-center gap-0.5">
                    Repo <ArrowUpRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
