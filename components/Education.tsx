import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { LogoBadge } from "@/components/LogoBadge";
import { educationItems } from "@/data/education";

export function Education() {
  return (
    <MotionSection
      id="education"
      aria-labelledby="education-title"
      className="bg-white px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="education-title"
          eyebrow="Education"
          title="Business foundation, economics focus, and a practical path forward."
          description="A concise academic snapshot for recruiters and collaborators."
        />

        <div className="relative mt-12 grid gap-6 lg:grid-cols-2">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-line lg:block" />
          {educationItems.map((item) => (
            <div
              key={item.school}
              className="relative rounded-lg border border-line bg-[#FAFAFA] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="absolute -left-2 top-7 hidden h-4 w-4 rounded-full border-4 border-white bg-blush-200 shadow-sm lg:block" />
              <p className="text-sm font-semibold text-blush-300">
                {item.date}
              </p>
              <div className="mt-4 flex items-center gap-4">
                <LogoBadge
                  src={item.logo}
                  alt={`${item.school} logo`}
                  fallback={item.badge}
                  trimRight={item.logoTrim === "right"}
                />
                <h3 className="text-2xl font-semibold text-charcoal">
                  {item.school}
                </h3>
              </div>
              <p className="mt-2 text-base font-medium text-charcoal">
                {item.degree}
              </p>
              <p className="mt-2 text-sm text-subtext">{item.location}</p>
              <p className="mt-5 text-sm leading-7 text-subtext">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
