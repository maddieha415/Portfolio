import { skillGroups } from "@/data/skills";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";

export function Skills() {
  return (
    <MotionSection
      id="skills"
      aria-labelledby="skills-title"
      className="px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="skills-title"
          eyebrow="Skills"
          title="A toolkit for content, brand thinking, research, and organized execution."
          description="These skills reflect the kind of work I want to keep growing in: thoughtful marketing, clean content systems, visual storytelling, and practical business insight."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <section
              key={group.title}
              className="rounded-lg border border-white/80 bg-white/84 p-6 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-premium"
              aria-labelledby={`${group.title}-skills`}
            >
              <h3
                id={`${group.title}-skills`}
                className="text-xl font-semibold text-charcoal"
              >
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-[#FAFAFA] px-3 py-1.5 text-sm font-medium text-subtext"
                  >
                    <strong className="font-semibold text-charcoal">{skill}</strong>
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
