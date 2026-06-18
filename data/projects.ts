export type FeaturedProject = {
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  description: string;
  challenge: string;
  action: string;
  result: string;
  skills: string[];
  imageFit?: "cover" | "contain";
  imageSize?: "standard" | "compact" | "portrait" | "carousel" | "captions";
  externalLink?: string;
  images?: {
    src: string;
    alt: string;
  }[];
  captionSamples?: {
    label: string;
    hook: string;
    details: string;
    cta: string;
  }[];
};

// To add a new project:
// 1. Copy one full object below and paste it inside the array.
// 2. Change title, category, challenge, action, result, and skills.
// 3. Change image to a file inside public/work.
// 4. Example: image: "/work/my-new-project.png" means the file should be public/work/my-new-project.png.
// 5. Add externalLink when the whole card should open a project URL.
// 6. Add images for carousel projects, for example newsletter pages.
export const featuredProjects: FeaturedProject[] = [
  {
    title: "One Q Education Brand Advertisement",
    category: "Education Consulting / Brand Mockup / Digital Ad",
    image: "/work/one-q-education.png",
    imageAlt: "One Q Education brand advertisement mockup",
    description:
      "A premium monochrome advertisement mockup for a U.S. education consulting service, communicating visa, school admission, transfer, and settlement support in one clean visual system.",
    challenge:
      "The service needed to communicate many complex steps of studying in the U.S. without overwhelming students or parents.",
    action:
      "Designed a clean, Apple-inspired ad layout with a strong headline, service categories, consultation CTA, and trust-building copy.",
    result:
      "Created a polished brand mockup that makes the consulting service feel professional, simple, and trustworthy.",
    skills: [
      "Canva",
      "Brand Communication",
      "Digital Ad Design",
      "Layout Design",
      "Copywriting",
      "Education Consulting"
    ],
    imageFit: "contain"
  },
  {
    title: "LIKELION US SMC Recruitment Poster",
    category: "Student Organization Marketing / Recruitment / Poster Design",
    image: "/work/likelion-recruitment.png",
    imageAlt: "LIKELION US SMC recruitment poster",
    description:
      "A recruitment poster designed to make a student tech community feel exciting, welcoming, and beginner-friendly.",
    challenge:
      "The organization needed to attract students from both coding and non-coding backgrounds.",
    action:
      "Built a bold visual layout with strong hierarchy, clear benefits, event details, and beginner-friendly messaging.",
    result:
      "Created recruitment content that clearly communicates the value of joining the community.",
    skills: [
      "Canva",
      "Poster Design",
      "Social Media Marketing",
      "Visual Hierarchy",
      "Student Engagement"
    ],
    imageFit: "contain",
    imageSize: "compact"
  },
  {
    title: "Semester Newsletter Series",
    category: "Editorial Design / School Communication",
    image: "/work/newsletter-page-1.png",
    imageAlt: "Semester newsletter series cover",
    description:
      "Created a semesterly newsletter for a school serving students from elementary through high school, organizing updates into a clear and engaging format for the school community.",
    challenge:
      "A school newsletter needs to hold a wide range of updates, photos, interviews, and community notes without feeling crowded.",
    action:
      "Designed a multi-page editorial flow with visual rhythm, clear page hierarchy, and warm school-community storytelling.",
    result:
      "Built a polished publication sample that lets viewers browse several newsletter pages as one cohesive communication project.",
    skills: [
      "Editorial Design",
      "School Communication",
      "Layout Design",
      "Content Organization",
      "Visual Storytelling"
    ],
    imageFit: "contain",
    imageSize: "carousel",
    images: [
      {
        src: "/work/newsletter-page-1.png",
        alt: "Semester newsletter cover page"
      },
      {
        src: "/work/newsletter-page-2.png",
        alt: "Semester newsletter art class page"
      },
      {
        src: "/work/newsletter-page-3.png",
        alt: "Semester newsletter interview page"
      },
      {
        src: "/work/newsletter-page-4.png",
        alt: "Semester newsletter feature page"
      }
    ]
  },
  {
    title: "Instagram Caption Samples",
    category: "Social Media",
    image: "/work/instagram-caption-samples.png",
    imageAlt: "Instagram caption samples preview",
    description:
      "A set of polished caption mockups for recruitment, event promotion, and community updates. These are sample captions, not live Instagram posts.",
    challenge:
      "Student organizations and service brands need short captions that communicate the point quickly while still feeling warm and human.",
    action:
      "Wrote concise caption samples with a hook, clear details, and simple calls to action for common social media moments.",
    result:
      "Created a clean preview system that shows how I approach tone, clarity, and community-focused copywriting.",
    skills: [
      "Copywriting",
      "Instagram Content",
      "Community Voice",
      "Event Promotion",
      "Recruitment Messaging"
    ],
    imageFit: "contain",
    imageSize: "captions",
    captionSamples: [
      {
        label: "Recruitment",
        hook: "Looking for a place to build, learn, and meet people who are curious too?",
        details:
          "LIKELION US is opening recruitment for students interested in tech, design, planning, marketing, and startup projects.",
        cta: "Apply through the link in bio and come grow with us."
      },
      {
        label: "Event Promotion",
        hook: "One evening, one room, and a lot of ideas worth sharing.",
        details:
          "Join our next workshop for beginner-friendly project tips, team conversations, and practical ways to start building.",
        cta: "Save the date and bring a friend."
      },
      {
        label: "Community Update",
        hook: "A small recap from a week full of momentum.",
        details:
          "Our team worked on content planning, event visuals, and student outreach to make the next activity easier to join.",
        cta: "Follow along for more updates from the community."
      }
    ]
  },
  {
    title: "Student Roadmap Design Sample",
    category: "Education Consulting / Visual Design",
    image: "/work/student-roadmap-design-sample.png",
    imageAlt: "One Q Education study abroad roadmap design sample",
    description:
      "A concept-based roadmap design sample created for One Q Education, focused on visually organizing the study abroad journey into a clear and structured format.",
    challenge:
      "Study abroad consulting can include many steps, from consultation and school planning to U.S. settlement, which can feel difficult to follow at first glance.",
    action:
      "Explored layout, hierarchy, spacing, and communication style for a roadmap format while the internal text and service details were still in development.",
    result:
      "Created a design exploration that shows how a complex student journey could become more structured, premium, and easier to scan.",
    skills: [
      "Education Consulting",
      "Information Design",
      "Visual Hierarchy",
      "Layout Exploration",
      "Service Communication"
    ],
    imageFit: "contain",
    imageSize: "portrait"
  },
  {
    title: "The Magic of Five Infographic",
    category: "Business Infographic / Educational Content / Visual Storytelling",
    image: "/work/smart-goals-business-infographic.png",
    imageAlt: "The Magic of Five business infographic",
    description:
      "An educational infographic that organizes food group information into a clear, visual, and easy-to-scan format.",
    challenge:
      "Dense information can feel difficult to read when hierarchy and layout are unclear.",
    action:
      "Used structured sections, visual rhythm, typography, and color grouping to simplify the information.",
    result:
      "Created a clean infographic that shows my ability to organize information and communicate ideas visually.",
    skills: [
      "Canva",
      "Infographic Design",
      "Information Design",
      "Visual Storytelling",
      "Layout Design"
    ],
    imageFit: "contain"
  },
  {
    title: "Re-Bias",
    category: "Product Concept / Website Design / Bias Awareness",
    image: "/work/re-bias-slashpage.png",
    imageAlt: "Re-Bias product concept placeholder",
    externalLink: "https://slashpage.com/re-bias",
    description:
      "Re-Bias was a service concept from the LIKELION US Ideathon where my team advanced to the final round. I led the website design and helped translate the idea into a clear, user-facing digital experience.",
    challenge:
      "Bias awareness tools can feel abstract when people cannot quickly compare perspectives or understand why information feels one-sided.",
    action:
      "Designed a product-facing website structure that presents bias awareness, media perspective, and clearer digital communication in a simple flow.",
    result:
      "Framed the concept as a focused product experience that helps users question information patterns and approach different viewpoints with more clarity.",
    skills: [
      "Product Thinking",
      "Website Design",
      "Bias Awareness",
      "Media Perspective",
      "Digital Communication"
    ],
    imageFit: "contain"
  },
  {
    title: "Echo Chamber Effect Figma Design",
    category: "Figma Design / Information Trust / Perspective Tools",
    image: "/work/echo-chamber-figma.png",
    imageAlt: "Echo Chamber Effect Figma design placeholder",
    externalLink:
      "https://www.figma.com/design/Pj3kENUqyFtGpmebzFdXDo/%EC%9C%A0%ED%8A%9C%EB%B8%8C-%EC%9D%B8%EC%8A%A4%ED%83%80-%EC%87%BC%EC%B8%A0%EB%B2%84%EC%A0%84-%EC%8B%9C%EC%95%88?node-id=0-1&t=LMy4pTXCGVU961A4-1",
    description:
      "A Figma design project exploring the Echo Chamber Effect, where repeated exposure to similar opinions can make people less open to different perspectives.",
    challenge:
      "People often need help seeing beyond familiar opinions, especially when social platforms repeatedly surface similar viewpoints.",
    action:
      "Designed a digital experience that helps users access less biased information, compare multiple viewpoints, and strengthen critical thinking.",
    result:
      "Created a concise concept for improving trust in information, reducing social conflict, and making perspective comparison easier to understand.",
    skills: [
      "Figma",
      "Information Design",
      "Perspective Comparison",
      "Critical Thinking",
      "User-Facing Design"
    ],
    imageFit: "contain"
  }
];
