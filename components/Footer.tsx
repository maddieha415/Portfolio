import { Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#FAFAFA] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-subtext sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-charcoal">Chaeeun Ha</p>
          <p className="mt-1">Business / Marketing / Customer Insights Portfolio</p>
          <p className="mt-1">{profile.location}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 font-semibold text-charcoal transition hover:border-blush-200"
            aria-label="Chaeeun Ha on LinkedIn"
          >
            <Linkedin aria-hidden size={16} />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 font-semibold text-charcoal transition hover:border-blush-200"
            aria-label="Email Chaeeun Ha"
          >
            <Mail aria-hidden size={16} />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
