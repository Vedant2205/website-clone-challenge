"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[var(--container-3xl)] px-4 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-24 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm md:text-base text-foreground/60"
        >
          Creative studio — Strategy, Design, Development
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="mt-4 text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]"
        >
          We build bold brands and digital products.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="mt-6 max-w-2xl text-base md:text-lg text-foreground/70"
        >
          Partner with a senior team for high-impact websites and product experiences.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="mt-8 flex flex-col sm:flex-row gap-3"
        >
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-3 text-sm md:text-base font-medium hover:opacity-90 transition"
          >
            Start a project
          </Link>
          <Link
            href="#work"
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm md:text-base font-medium hover:bg-secondary"
          >
            View work
          </Link>
        </motion.div>
      </div>
      {/* Accent gradient */}
      <div className="pointer-events-none absolute -top-24 right-1/2 translate-x-1/2 h-[32rem] w-[32rem] rounded-full bg-gradient-to-b from-foreground/5 to-transparent blur-2xl" />
    </section>
  );
}
