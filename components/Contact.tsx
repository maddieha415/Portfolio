import { Download, Linkedin, Mail, Phone, UserPlus } from "lucide-react";
import type { ReactNode } from "react";
import { MotionSection } from "@/components/MotionSection";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <MotionSection
      id="contact"
      aria-labelledby="contact-title"
      className="bg-white px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl rounded-lg border border-line bg-[#FAFAFA] px-6 py-10 text-center shadow-soft sm:px-10">
        <p className="text-sm font-semibold uppercase text-blush-300">
          Resume & Contact
        </p>
        <h2
          id="contact-title"
          className="mt-4 text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          Let&apos;s make the next step simple.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-subtext">
          Open to Summer 2026 roles in marketing, brand strategy, customer
          insights, product marketing, and digital growth.
        </p>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-sm text-subtext sm:grid-cols-2">
          <p>{profile.email}</p>
          <p>{profile.phoneDisplay}</p>
          <p>{profile.linkedInUrl.replace("https://", "")}</p>
          <p>{profile.location}</p>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <ContactButton
            href={profile.resumeUrl}
            label="Download Resume"
            download="Chaeeunha_Resume-3.pdf"
            primary
          >
            <Download aria-hidden size={16} />
          </ContactButton>
          <ContactButton href={`mailto:${profile.email}`} label="Email">
            <Mail aria-hidden size={16} />
          </ContactButton>
          <ContactButton href={`tel:${profile.phoneHref}`} label="Phone">
            <Phone aria-hidden size={16} />
          </ContactButton>
          <ContactButton href={profile.vcardUrl} label="Add Contact" download>
            <UserPlus aria-hidden size={16} />
          </ContactButton>
          <ContactButton
            href={profile.linkedInUrl}
            label="LinkedIn"
            external
          >
            <Linkedin aria-hidden size={16} />
          </ContactButton>
        </div>
      </div>
    </MotionSection>
  );
}

function ContactButton({
  href,
  label,
  children,
  external,
  download,
  primary
}: {
  href: string;
  label: string;
  children: ReactNode;
  external?: boolean;
  download?: boolean | string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={download}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 ${
        primary
          ? "border border-charcoal bg-charcoal text-white hover:bg-ink"
          : "border border-line bg-white text-charcoal hover:border-blush-200"
      }`}
    >
      {children}
      {label}
    </a>
  );
}
