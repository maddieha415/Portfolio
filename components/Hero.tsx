"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const textLines = [
    "I find the pattern, shape the message, and make brands easier to understand.",
    "Focused on customer insights, product organization, market research, and visual storytelling."
  ];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100vh-64px)] items-center overflow-hidden px-5 py-16 sm:px-8"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(ellipse_at_center,rgba(236,221,225,0.82),rgba(248,242,244,0.4)_42%,transparent_72%)]" />
      <motion.div
        aria-hidden
        className="absolute bottom-[16%] right-[9%] -z-10 h-36 w-36 rounded-full bg-blush-100/50 blur-2xl"
        animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="mx-auto flex max-w-5xl flex-col items-center text-center"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="mb-8 inline-flex max-w-3xl items-center gap-3 rounded-full border border-white/80 bg-white/76 px-4 py-2.5 text-left text-xs font-semibold leading-5 text-charcoal shadow-soft backdrop-blur sm:text-sm"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush-400 opacity-35" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-blush-400 shadow-[0_0_18px_rgba(169,112,127,0.72)]" />
          </span>
          <span>
            Seeking Summer 2026 Marketing, Insights & Growth Internships
          </span>
        </motion.div>

        <h1
          id="hero-title"
          className="max-w-6xl whitespace-normal text-balance text-6xl font-semibold leading-[0.98] text-charcoal sm:text-7xl lg:whitespace-nowrap lg:text-8xl"
        >
          Chaeeun Ha
        </h1>

        <div className="mt-8 grid gap-3">
          {textLines.map((line, index) => (
            <motion.p
              key={line}
              className={`mx-auto max-w-3xl leading-8 ${
                index === 0
                  ? "text-xl font-semibold text-charcoal sm:text-2xl"
                  : "text-base text-subtext sm:text-lg"
              }`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: reduceMotion ? 0 : 0.2 + index * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#work"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-ink sm:w-auto"
          >
            View My Work
            <ArrowRight aria-hidden size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white/82 px-6 py-3 text-sm font-semibold text-charcoal shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blush-200 sm:w-auto"
          >
            <Mail aria-hidden size={16} />
            Contact Me
          </a>
          <a
            href={profile.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white/82 px-6 py-3 text-sm font-semibold text-charcoal shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blush-200 sm:w-auto"
          >
            <Linkedin aria-hidden size={16} />
            LinkedIn
          </a>
        </div>

        <motion.div
          aria-hidden
          className="mt-14 flex flex-col items-center gap-3 text-xs font-medium uppercase text-subtext/70"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <span>Scroll to explore</span>
          <span className="h-10 w-px bg-gradient-to-b from-blush-200 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
