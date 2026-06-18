export type GalleryCategory =
  | "Brand / Service Ads"
  | "Social Media Content"
  | "Newsletter / Editorial Design"
  | "Website / Digital Experience"
  | "Product / Marketing Mockups";

export type CaptionSample = {
  label: string;
  hook: string;
  details: string;
  cta: string;
};

export type GalleryItem = {
  title: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
  description: string;
  skills: string[];
  images?: string[];
  externalLink?: string;
  captionSamples?: CaptionSample[];
};

// To add a new Visual Archive item:
// 1. Export the artwork as PNG or JPG.
// 2. Place it inside public/work.
// 3. Copy one full object below, then update title, category, image, description, and skills.
//
// To add an external link:
// Add externalLink: "https://your-link.com" to the item.
// The modal will show an external link button only when this field exists.
//
// To add a carousel:
// Add images: ["/work/image-1.png", "/work/image-2.png"].
// The first image is also used as the thumbnail.
export const galleryCategories: GalleryCategory[] = [
  "Brand / Service Ads",
  "Social Media Content",
  "Newsletter / Editorial Design",
  "Website / Digital Experience",
  "Product / Marketing Mockups"
];

export const galleryItems: GalleryItem[] = [
  {
    title: "One Q Education Brand Advertisement",
    category: "Brand / Service Ads",
    image: "/work/one-q-education.png",
    imageAlt: "One Q Education brand advertisement mockup",
    description:
      "A brand advertisement mockup for One Q Education, designed to simplify visa, admission, transfer, and settlement support into one clear consulting message.",
    skills: [
      "Brand Communication",
      "Digital Ad Design",
      "Copywriting",
      "Education Consulting"
    ]
  },
  {
    title: "Student Roadmap Design Sample",
    category: "Brand / Service Ads",
    image: "/work/student-roadmap-design-sample.png",
    imageAlt: "Study abroad roadmap design sample for One Q Education",
    description:
      "A concept-based roadmap design sample for One Q Education, focused on visual structure, hierarchy, and a clearer study abroad journey rather than finalized internal content.",
    skills: [
      "Information Design",
      "Visual Structure",
      "Education Consulting",
      "Layout Design"
    ]
  },
  {
    title: "Social Media Content Set",
    category: "Social Media Content",
    image: "/work/likelion-recruitment.png",
    imageAlt: "LIKELION US SMC recruitment poster",
    description:
      "A social content set combining a LIKELION recruitment poster with caption samples for recruitment, event promotion, and community updates.",
    skills: [
      "Social Media Marketing",
      "Poster Design",
      "Caption Writing",
      "Student Engagement"
    ],
    captionSamples: [
      {
        label: "Recruitment",
        hook: "Curious about tech, design, or startups?",
        details:
          "LIKELION US welcomes builders, planners, marketers, and beginners who want to learn through real projects.",
        cta: "Apply through the link in bio."
      },
      {
        label: "Event Promotion",
        hook: "Join us for a hands-on AI workshop.",
        details:
          "Bring your ideas, questions, and a laptop. We will explore practical tools and beginner-friendly product thinking.",
        cta: "Save the date and invite a friend."
      },
      {
        label: "Community Update",
        hook: "A small moment from this week.",
        details:
          "Our members shared ideas, tested concepts, and supported each other through another project milestone.",
        cta: "Follow along for the next update."
      }
    ]
  },
  {
    title: "Semester Newsletter Series",
    category: "Newsletter / Editorial Design",
    image: "/work/newsletter-page-1.png",
    imageAlt: "Semester newsletter cover design",
    description:
      "A semesterly newsletter for a school community, organizing updates for elementary through high school audiences into a clear editorial format.",
    skills: [
      "Editorial Design",
      "Content Organization",
      "School Communication",
      "Publication Layout"
    ],
    images: [
      "/work/newsletter-page-1.png",
      "/work/newsletter-page-2.png",
      "/work/newsletter-page-3.png",
      "/work/newsletter-page-4.png"
    ]
  },
  {
    title: "Newsletter Design Sample",
    category: "Newsletter / Editorial Design",
    image: "/work/newsletter-design-1.png",
    imageAlt: "Newsletter design sample for a school publication",
    description:
      "A semesterly newsletter created for a school serving elementary through high school students, shaped as a polished editorial, publication, content, and layout design project.",
    skills: [
      "Editorial Design",
      "Publication Layout",
      "School Communication",
      "Content Hierarchy"
    ],
    images: [
      "/work/newsletter-design-1.png",
      "/work/newsletter-design-2.png",
      "/work/newsletter-design-3.png"
    ]
  },
  {
    title: "Re-Bias",
    category: "Website / Digital Experience",
    image: "/work/re-bias-preview.svg",
    imageAlt: "Re-Bias digital experience preview",
    description:
      "A product and service concept from the LIKELION US Ideathon, exploring bias awareness, media perspective, and clearer digital communication through a user-facing website experience.",
    skills: [
      "Website Design",
      "Product Thinking",
      "Bias Awareness",
      "Digital Communication"
    ],
    externalLink: "https://slashpage.com/re-bias"
  },
  {
    title: "Echo Chamber Effect Figma Design",
    category: "Website / Digital Experience",
    image: "/work/echo-chamber-effect.png",
    imageAlt: "Echo Chamber Effect Figma design preview",
    description:
      "A Figma design concept about the Echo Chamber Effect, helping users compare viewpoints, access less biased information, and build more critical trust in digital media.",
    skills: [
      "Figma",
      "UX Thinking",
      "Information Trust",
      "Digital Experience"
    ],
    externalLink:
      "https://www.figma.com/design/Pj3kENUqyFtGpmebzFdXDo/%EC%9C%A0%ED%8A%9C%EB%B8%8C-%EC%9D%B8%EC%8A%A4%ED%83%80-%EC%87%BC%EC%B8%A0%EB%B2%84%EC%A0%84-%EC%8B%9C%EC%95%88?node-id=0-1&t=LMy4pTXCGVU961A4-1"
  },
  {
    title: "LUNE Hydrating Serum Campaign Mockup",
    category: "Product / Marketing Mockups",
    image: "/work/lune-skincare-1.png",
    imageAlt: "LUNE hydrating serum campaign mockup",
    description:
      "A fictional skincare campaign mockup created as an AI-assisted visual concept. This sample explores product positioning, clean visual hierarchy, soft luxury aesthetics, and concise ad messaging for a premium hydrating serum.",
    skills: [
      "Product Positioning",
      "Visual Direction",
      "Campaign Mockup",
      "Ad Messaging"
    ],
    images: ["/work/lune-skincare-1.png", "/work/lune-skincare-2.png"]
  },
  {
    title: "The Magic of Five Infographic",
    category: "Social Media Content",
    image: "/work/smart-goals-business-infographic.png",
    imageAlt: "The Magic of Five infographic",
    description:
      "An educational infographic that turns dense information into an easy-to-scan visual structure with clear grouping and hierarchy.",
    skills: ["Infographic Design", "Information Design", "Visual Storytelling"]
  }
];
