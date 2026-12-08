"use client";

import { motion } from "framer-motion";

export default function AtticHeader() {
  return (
    <div className="mb-14">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-3"
      >
        <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
        Engineering Workshop
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-4xl md:text-6xl font-bold mb-5 tracking-tight"
      >
        The <span className="text-primary">Attic</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed"
      >
        A deep-dive archive of systems, compilers, terminal tools, and native apps I&apos;ve
        built—complete with screenshots, architecture notes, and direct links to documentation.
      </motion.p>
    </div>
  );
}
