import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  tags: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineering Expert",
    company: "Applied Materials",
    period: "Jun 2025 – Present",
    summary:
      "Designing domain-driven architectures for semiconductor software · Developing mission-critical manufacturing execution solutions",
    tags: "Distributed Systems · DDD · Semiconductor Tech",
  },
  {
    role: "Team Lead — Engineering",
    company: "BluSmart Mobility",
    period: "Oct 2022 – May 2025",
    summary:
      "Led Hub & Fleet backend teams · Charging recommendation platform · Streaming telemetry pipelines · JVM tuning (−50% infra cost)",
    tags: "Fleet Tech · Telemetry · JVM Tuning · Kafka",
  },
  {
    role: "SDE 3",
    company: "BharatPe",
    period: "Apr 2022 – Oct 2022",
    summary:
      "Rule engine for merchant convenience fees · Card tokenization architecture · High-throughput user offer management",
    tags: "FinTech · Rule Engines · Tokenization · Payments",
  },
  {
    role: "SDE 2",
    company: "Mobikwik",
    period: "Jun 2021 – Mar 2022",
    summary:
      "Owned Lending Management System (LMS) core components · High-volume loan repayment processing features",
    tags: "LMS · Loan Repayments · Distributed DBs",
  },
  {
    role: "Lead SDE",
    company: "Freecharge",
    period: "Aug 2018 – Mar 2021",
    summary:
      "Merchant subscription & monetization platform · Core backend for peak transaction spikes · Merchant onboarding",
    tags: "Merchant Platform · Subscriptions · Java",
  },
  {
    role: "Software Engineer",
    company: "Envestnet | Yodlee",
    period: "Jul 2016 – Aug 2018",
    summary:
      "Financial data aggregation platforms for enterprise clients · Optimized high-volume ETL processing pipelines",
    tags: "Data Aggregation · ETL Pipelines · Optimization",
  },
];

export default function ExperienceModern() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
              03 / Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-foreground">
              A decade of shipping systems
            </h2>
            <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed">
              Roles, engineering ownership, and the platforms delivered along the way.
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-foreground hover:text-primary transition-colors self-start md:self-end"
          >
            <span>Full Profile</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Quiet hairline ledger */}
        <div>
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className={`grid grid-cols-1 md:grid-cols-[190px_1fr_280px] gap-2 md:gap-8 py-6 items-baseline ${
                idx > 0 ? "rule-t" : ""
              }`}
            >
              <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
                {exp.period}
              </span>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h3 className="font-serif text-xl font-medium text-foreground">{exp.role}</h3>
                  <span className="font-mono text-[12.5px] font-medium text-primary">
                    {exp.company}
                  </span>
                </div>
                <p className="text-[13.5px] text-muted-foreground leading-relaxed">
                  {exp.summary}
                </p>
              </div>

              <span className="font-mono text-[11px] text-muted-foreground md:text-right leading-relaxed">
                {exp.tags}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
