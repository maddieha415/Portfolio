import { Download, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { MotionSection } from "@/components/MotionSection";

export function ResumeCTA() {
  return (
    <MotionSection className="px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-5xl rounded-lg border border-white/80 bg-white/82 px-6 py-12 text-center shadow-premium backdrop-blur sm:px-10">
        <p className="text-sm font-semibold uppercase text-blush-300">
          Resume
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-charcoal sm:text-4xl">
          Every project has a longer story.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-subtext sm:text-lg">
          Download my resume to see the path, context, and details behind the
          work.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-ink"
          >
            <Download aria-hidden size={16} />
            Download Resume
          </a>
          <a
            href={profile.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-charcoal transition hover:-translate-y-0.5 hover:border-blush-200"
          >
            <Linkedin aria-hidden size={16} />
            LinkedIn
          </a>
        </div>
      </div>
    </MotionSection>
  );
}
