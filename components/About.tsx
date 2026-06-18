import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { FallbackImage } from "@/components/FallbackImage";
import { profile } from "@/data/profile";

const values = [
  "Clear communication",
  "Thoughtful branding",
  "Data-informed decisions",
  "Audience trust"
];

export function About() {
  return (
    <MotionSection
      id="about"
      aria-labelledby="about-title"
      className="px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div>
          <SectionHeader
            id="about-title"
            eyebrow="About Me"
            title="A thoughtful approach to research, strategy, and visual storytelling."
          />
          <div className="mt-8 space-y-5 text-base leading-8 text-subtext sm:text-lg">
            <p>
              I&apos;m a business, economics, and marketing student who enjoys
              turning messy information into clear ideas. I&apos;m especially
              interested in the space where research, consumer behavior, and
              visual storytelling meet. Whether I&apos;m comparing competitors,
              organizing product ideas, or studying how people respond to a
              brand, I like finding the pattern behind the details and turning
              it into something useful.
            </p>
            <p>
              My work usually starts with questions. What does the audience
              need? What makes a product easier to understand? What would make
              someone trust a brand enough to take the next step? Through school
              projects, content work, and hands-on experience with small
              business strategy, I&apos;ve learned to combine data, market
              research, and design decisions to create clearer communication and
              stronger customer experiences.
            </p>
          </div>
        </div>

        <aside className="mx-auto w-full max-w-sm lg:ml-auto">
          <div className="overflow-hidden rounded-lg border border-blush-100 bg-white p-2 shadow-premium">
            <div className="aspect-[4/5]">
              <FallbackImage
                src={profile.portraitUrl}
                alt="Portrait of Chaeeun Ha"
                label="Portrait coming soon."
                className="rounded-md"
                imgClassName="object-[center_34%]"
              />
            </div>
          </div>
        </aside>

        <div className="lg:col-span-2">
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5 rounded-full border border-white/80 bg-white/72 p-2 shadow-soft backdrop-blur">
            {values.map((value) => (
              <span
                key={value}
                className="rounded-full border border-line bg-[#FAFAFA] px-4 py-2 text-sm font-semibold text-charcoal"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
