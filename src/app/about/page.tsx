import Image from "next/image";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";

const EXPERIENCES = [
  {
    company: "Applied Materials",
    role: "Software Engineering Expert",
    period: "Jun 2025 – Present",
    logo: "/companies/Applied_Materials/Applied_Materials.svg",
    description: "Designing software architectures for semiconductor manufacturing.",
    projects: [
      { name: "Domain Architecture", desc: "Designing domain-driven architectures." },
      {
        name: "Manufacturing Software",
        desc: "Developing software solutions for advanced semiconductor manufacturing.",
      },
    ],
  },
  {
    company: "BluSmart Mobility",
    role: "Team Lead — Engineering",
    period: "Oct 2022 – May 2025",
    logo: "/companies/Blusmart.png",
    description: "Led the backend engineering team for the ride-hailing platform.",
    projects: [
      { name: "Hub & Fleet Tech", desc: "Led the developer team for Hub and Fleet technology." },
      {
        name: "Charging Platform",
        desc: "Built the charging recommendation platform for fleet optimization.",
      },
      { name: "Data Pipeline", desc: "Architected streaming data pipelines for vehicle telemetry." },
      {
        name: "Optimization",
        desc: "Optimized JVM performance, reducing infrastructure costs by 50%.",
      },
      { name: "Config System", desc: "Implemented a dynamic remote configuration system." },
    ],
  },
  {
    company: "BharatPe",
    role: "SDE 3",
    period: "Apr 2022 – Oct 2022",
    logo: "/companies/BharatPe/BharatPe_idcm_6aijV_0.svg",
    description: "Developed lending and bill payment systems.",
    projects: [
      { name: "Convenience Fees", desc: "Implemented the rule-engine for convenience fees." },
      { name: "Offers System", desc: "Implemented the system for managing user offers." },
      { name: "Tokenization", desc: "Designed and implemented card tokenization." },
    ],
  },
  {
    company: "Mobikwik",
    role: "SDE 2",
    period: "Jun 2021 – Mar 2022",
    logo: "/companies/mobikwik.png",
    description: "Built Lending Management System and repayment solutions.",
    projects: [
      { name: "Loan Repayments", desc: "Developed loan repayment features." },
      { name: "LMS Ownership", desc: "Owned the Lending Management System components." },
      { name: "Unit Testing", desc: "Adopted and standardized unit testing practices." },
    ],
  },
  {
    company: "Freecharge",
    role: "Lead SDE",
    period: "Aug 2018 – Mar 2021",
    logo: "/companies/Freecharge.jpeg",
    description: "Developed merchant and subscription solutions.",
    projects: [
      { name: "Subscriptions", desc: "Built the subscription monetization platform." },
      {
        name: "Merchant Onboarding",
        desc: "Streamlined documentation and integration for merchants.",
      },
      {
        name: "System Scalability",
        desc: "Enhanced system architecture to handle peak transaction volumes.",
      },
      { name: "Product Roadmap", desc: "Participated in product roadmap planning." },
    ],
  },
  {
    company: "Envestnet | Yodlee",
    role: "Software Engineer",
    period: "Jul 2016 – Aug 2018",
    logo: "/companies/Yodlee.jpeg",
    description: "Worked on financial data aggregation.",
    projects: [
      { name: "Data Aggregation", desc: "Developed financial data aggregation platforms." },
      { name: "Data Pipelines", desc: "Optimized data processing pipelines." },
    ],
  },
];

const SKILLS: Record<string, string[]> = {
  Languages: ["Java", "Go", "Rust", "Zig", "Kotlin", "TypeScript", "SQL"],
  "Core Competencies": [
    "Distributed Systems",
    "Microservices",
    "Domain Driven Design",
    "Event Sourcing",
    "System Design",
  ],
  "Technologies & Tools": [
    "Spring Boot",
    "Kafka",
    "AWS",
    "Kubernetes",
    "Docker",
    "Terraform",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "Elasticsearch",
  ],
};

const COURSES = [
  { name: "Domain Driven Design", date: "2025" },
  { name: "Prompt Engineering", date: "2025" },
  { name: "Service-Oriented Arch", date: "2020" },
  { name: "Java Memory Mgmt", date: "2020" },
];

const STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "500M+", label: "Requests / Day Scaled" },
  { value: "04", label: "Product Domains Shipped" },
];

export default function AboutPage() {
  return (
    <main className="max-w-[1280px] mx-auto px-5 md:px-10 py-14 md:py-16 space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 md:gap-14 items-center">
        <div className="relative aspect-[6/7] w-44 md:w-60 rounded-xl overflow-hidden bg-muted elev-md">
          <Image
            src="/portrait-cartoon.png"
            alt="Portrait of Anurag Ambuj"
            fill
            priority
            sizes="(min-width: 768px) 240px, 176px"
            className="object-cover"
          />
        </div>

        <div className="space-y-5">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
            About / Anurag Ambuj
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] leading-[1.06] tracking-[-0.025em] font-normal text-foreground">
            Systems that hold under pressure
          </h1>
          <p className="text-[15.5px] text-muted-foreground leading-[1.65] max-w-2xl">
            I am Anurag Ambuj, a software engineering expert with over a decade of experience
            architecting high-performance distributed systems. I have scaled backend infrastructure
            for FinTech and Mobility unicorns, and now design software for semiconductor
            manufacturing.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/Anurag_Ambuj_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Anurag_Ambuj_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card text-foreground text-[13px] font-medium elev-sm hover:text-primary transition-colors"
            >
              <span>See my work</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stat Band (elevated, zero inner borders) */}
      <section className="rounded-xl bg-card elev-md grid grid-cols-1 sm:grid-cols-3 gap-6 p-7 sm:p-9">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="font-serif text-4xl sm:text-[44px] font-medium leading-none text-foreground">
              {s.value}
            </div>
            <div className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </section>

      {/* Bio & Toolkit */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="space-y-4">
          <h2 className="font-serif text-3xl font-normal text-foreground">The short version</h2>
          <p className="text-[15px] text-muted-foreground leading-[1.7]">
            Since 2016 I have built the money-moving side of software: data aggregation at
            Envestnet | Yodlee, merchant subscriptions at Freecharge, lending and card tokenization
            at Mobikwik and BharatPe, then ride-hailing and charging infrastructure at BluSmart.
            Today I apply the same discipline to semiconductor manufacturing software at Applied
            Materials.
          </p>
          <p className="text-[15px] font-medium text-foreground leading-[1.7]">
            The throughline: systems that stay correct at peak load, owned end to end, from domain
            model to deployment.
          </p>
          <p className="text-[15px] text-muted-foreground leading-[1.7]">
            Outside of work, I build independent tools and platforms from first principles &mdash;
            including{" "}
            <Link
              href="/projects/chesster"
              className="text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
            >
              chesster.in
            </Link>
            , a server-authoritative multiplayer chess platform, and{" "}
            <Link
              href="/projects/symbiote"
              className="text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
            >
              Symbiote
            </Link>
            , an agentic terminal emulator in Rust.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-normal text-foreground">The toolkit</h2>
          {Object.entries(SKILLS).map(([category, items]) => (
            <div key={category} className="space-y-2.5">
              <div className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-primary">
                {category}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="micro-label">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Ledger */}
      <section className="space-y-6">
        <h2 className="font-serif text-3xl font-normal text-foreground">Where I have worked</h2>
        <div>
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.company}
              className={`grid grid-cols-1 md:grid-cols-[190px_1fr] gap-4 md:gap-10 py-7 ${
                idx > 0 ? "rule-t" : ""
              }`}
            >
              <div className="flex md:flex-col items-center md:items-start gap-3">
                <div className="relative w-9 h-9 rounded-lg bg-card elev-sm overflow-hidden flex items-center justify-center p-1.5 shrink-0">
                  <Image
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    width={24}
                    height={24}
                    className="object-contain max-h-6 max-w-6"
                  />
                </div>
                <span className="font-mono text-[12px] text-muted-foreground">{exp.period}</span>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-foreground">{exp.role}</h3>
                  <div className="font-mono text-[13px] font-medium text-primary">
                    {exp.company}
                  </div>
                </div>
                <p className="text-[14px] text-muted-foreground">{exp.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                  {exp.projects.map((p) => (
                    <div key={p.name} className="rounded-lg bg-card elev-sm p-4 space-y-1">
                      <h4 className="text-[13px] font-semibold text-foreground">{p.name}</h4>
                      <p className="text-[12px] text-muted-foreground leading-relaxed">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Always Learning */}
      <section className="space-y-4">
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
          Always Learning
        </p>
        <div className="flex flex-wrap gap-2.5">
          {COURSES.map((c) => (
            <span key={c.name} className="micro-label">
              {c.name} &middot; {c.date}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
