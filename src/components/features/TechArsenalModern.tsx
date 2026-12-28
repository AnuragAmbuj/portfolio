const SKILL_GROUPS = [
  {
    title: "Languages & Runtimes",
    description: "Primary languages for concurrent and low-latency systems.",
    skills: ["Java", "Go", "Rust", "Zig", "Kotlin", "Swift"],
  },
  {
    title: "Distributed Systems & Data",
    description: "Event streaming, messaging, and database persistence.",
    skills: ["Kafka", "Distributed Systems", "DDD", "Microservices", "PostgreSQL", "Spring Boot"],
  },
  {
    title: "Tools & Infrastructure",
    description: "Deployment, containers, and development tooling.",
    skills: ["Docker", "Kubernetes", "AWS", "IntelliJ Platform", "Git"],
  },
];

export default function TechArsenalModern() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="space-y-2.5 mb-10">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
            04 / Technical Stack
          </p>
          <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.08] tracking-[-0.02em] font-normal text-foreground">
            Tools of the trade
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed">
            Languages and infrastructure used in production systems, day to day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                {group.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {group.skills.map((skill) => (
                  <span key={skill} className="micro-label">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
