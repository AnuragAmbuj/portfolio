"use client";

export default function AtticHeader() {
  return (
    <div className="mb-10 space-y-3">
      <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
        Engineering Workshop
      </p>

      <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-foreground">
        The Attic
      </h1>

      <p className="text-[15px] sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
        A deep-dive archive of systems, compilers, terminal tools, and native apps I&apos;ve
        built&mdash;complete with screenshots, architecture notes, and direct links to
        documentation.
      </p>
    </div>
  );
}
