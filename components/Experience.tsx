"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experienceItems } from "@/data/experience";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { LogoBadge } from "@/components/LogoBadge";

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionSection
      id="experience"
      aria-labelledby="experience-title"
      className="px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="experience-title"
          eyebrow="Experience"
          title="Experience shaped by clarity, insight, and execution."
        />

        <div className="mt-12 grid gap-6">
          {experienceItems.map((item, index) => (
            <motion.article
              key={`${item.organization}-${item.role}`}
              className="rounded-lg border border-white/80 bg-white/86 p-6 shadow-premium backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-premium sm:p-8"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: index % 2 === 0 ? -24 : 24, y: 24 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }
              }
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.65,
                delay: reduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <div className="grid gap-5 lg:grid-cols-[0.76fr_1.24fr]">
                <div>
                  <p className="text-sm font-semibold text-blush-300">
                    {item.date}
                  </p>
                  <div className="mt-4 flex items-start gap-4">
                    <LogoBadge
                      src={item.logo}
                      alt={`${item.organization} logo`}
                      fallback={item.badge ?? item.organization.slice(0, 2)}
                    />
                    <div>
                      <h3 className="text-2xl font-semibold text-charcoal">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-base font-medium text-charcoal">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-subtext">{item.location}</p>
                </div>

                <div>
                  <p className="text-base leading-7 text-subtext">
                    <HighlightedText
                      text={item.summary}
                      terms={item.highlights ?? []}
                    />
                  </p>
                  {item.highlights?.length ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border border-blush-100 bg-blush-50/70 px-3 py-1.5 text-xs font-semibold text-charcoal"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <ul className="mt-6 grid gap-3">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-7 text-subtext sm:text-base"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-200" />
                        <span>
                          <HighlightedText
                            text={bullet}
                            terms={item.highlights ?? []}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {item.caseStudy ? (
                    <div className="mt-7 grid gap-3 rounded-lg border border-blush-100 bg-blush-50/55 p-4 sm:grid-cols-3 sm:p-5">
                      {[
                        ["Challenge", item.caseStudy.challenge],
                        ["Action", item.caseStudy.action],
                        ["Result", item.caseStudy.result]
                      ].map(([label, text]) => (
                        <div key={label}>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush-400">
                            {label}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-subtext">
                            {text}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function HighlightedText({
  text,
  terms
}: {
  text: string;
  terms: string[];
}) {
  const cleanTerms = terms
    .map((term) => term.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (!cleanTerms.length) {
    return <>{text}</>;
  }

  const pattern = new RegExp(
    `(${cleanTerms.map(escapeRegExp).join("|")})`,
    "gi"
  );

  return (
    <>
      {text.split(pattern).map((part, index) => {
        const isMatch = cleanTerms.some(
          (term) => term.toLowerCase() === part.toLowerCase()
        );

        return isMatch ? (
          <mark
            key={`${part}-${index}`}
            className="rounded-md bg-blush-50 px-1 py-0.5 font-semibold text-charcoal"
          >
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        );
      })}
    </>
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
