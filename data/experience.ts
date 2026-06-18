export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  date: string;
  summary: string;
  bullets: string[];
  highlights?: string[];
  caseStudy?: {
    challenge: string;
    action: string;
    result: string;
  };
  logo?: string;
  badge?: string;
};

// To update experience later:
// 1. Edit role, organization, location, date, summary, or bullets.
// 2. Add a new role by copying one full object and pasting it below.
// 3. Keep bullets short and specific so recruiters can scan quickly.
export const experienceItems: ExperienceItem[] = [
  {
    role: "Business Development Intern",
    organization: "One Q Education",
    location: "Los Angeles, CA",
    date: "May 2025 - Jan 2026",
    summary:
      "Supported early-stage growth, service packaging, and brand communication for a U.S. education consulting service.",
    bullets: [
      "Conducted market research on 100+ potential international student leads and analyzed competitor positioning to support early-stage brand strategy.",
      "Helped develop client-facing service packages, onboarding materials, and service descriptions to make the brand easier to understand for new users.",
      "Wrote customer-facing copy and basic marketing materials to support brand communication and early growth.",
      "Researched customer needs and competitor messaging to improve service clarity, audience targeting, and overall market presence."
    ],
    highlights: [
      "market research",
      "competitor positioning",
      "service packages",
      "brand communication"
    ],
    caseStudy: {
      challenge:
        "The service needed to communicate many complex steps of studying in the U.S. without overwhelming students or parents.",
      action:
        "Designed a clean, Apple-inspired ad layout with a strong headline, service categories, consultation CTA, and trust-building copy.",
      result:
        "Clarified how the service communicates value, making the brand feel more organized, trustworthy, and easier for students and families to understand before taking the next step."
    },
    logo: "/logos/oneq-logo.png",
    badge: "OQ"
  },
  {
    role: "PR & Social Media Officer",
    organization: "LIKELION US",
    location: "Santa Monica, CA",
    date: "Sep 2025 - May 2026",
    summary:
      "Created social media and visual content to support student engagement, recruitment, and event promotion.",
    bullets: [
      "Created posters, captions, and visual materials for club events, recruitment, and student engagement.",
      "Planned and executed Instagram content to promote events and strengthen the club's online presence.",
      "Supported photo and video content needs during club activities by capturing moments for social media and future promotion.",
      "Collaborated with team members to brainstorm creative campaign ideas, organize content schedules, and maintain a consistent visual style."
    ],
    highlights: [
      "social media",
      "event promotion",
      "visual materials",
      "content schedules"
    ],
    caseStudy: {
      challenge:
        "The club needed content that made technical opportunities feel welcoming to students with different backgrounds.",
      action:
        "Created recruitment posters, captions, event visuals, and social updates with clear hierarchy and consistent tone.",
      result:
        "Made club information easier to scan, more inviting, and better aligned with student engagement goals."
    },
    logo: "/logos/likelion-logo.png",
    badge: "LK"
  },
  {
    role: "Operations & Administrative Assistant",
    organization: "BEMYCAR USA",
    location: "Los Angeles, CA",
    date: "Sep 2024 - May 2025",
    summary:
      "Managed customer files, operational records, and administrative workflows in a fast-paced service environment.",
    bullets: [
      "Managed customer files, rental agreements, payment status, and insurance claim records in a fast-paced service environment.",
      "Migrated 200+ manual rental agreements into organized spreadsheets, improving tracking and data retrieval efficiency by 30%.",
      "Organized digital records and file systems to improve daily workflow, accuracy, and access to important information.",
      "Supported internal operations with strong attention to detail, follow-through, and consistent task management."
    ],
    highlights: [
      "organized spreadsheets",
      "data retrieval",
      "digital records",
      "operational workflow"
    ],
    caseStudy: {
      challenge:
        "Manual rental records and customer files made information harder to track in a fast-moving service environment.",
      action:
        "Organized agreements, payment status, claim records, and digital files into clearer spreadsheet workflows.",
      result:
        "Improved daily visibility, reduced friction in record retrieval, and helped operations feel more structured."
    },
    logo: "/logos/bemycar-logo.png",
    badge: "BM"
  },
  {
    role: "SEA Tutor",
    organization: "Emily Shane Foundation",
    location: "Malibu, CA",
    date: "Dec 2025 - Feb 2026",
    summary:
      "Supported younger students through clear, patient, and student-centered academic guidance.",
    bullets: [
      "Supported 5th and 6th grade students across subjects such as math, English, science, social studies, and writing.",
      "Explained academic concepts in simple, supportive language based on each student's needs.",
      "Strengthened communication, patience, and student-centered problem-solving skills."
    ],
    highlights: [
      "student-centered",
      "clear explanation",
      "communication"
    ],
    caseStudy: {
      challenge:
        "Younger students needed academic support that felt simple, patient, and less intimidating.",
      action:
        "Broke down class concepts into clear explanations and adjusted guidance based on each student's needs.",
      result:
        "Strengthened my ability to translate complex information into supportive, audience-aware communication."
    },
    logo: "/logos/emily-shane-logo.png",
    badge: "ESF"
  }
];
