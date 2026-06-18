export type EducationItem = {
  school: string;
  degree: string;
  location: string;
  date: string;
  note: string;
  logo: string;
  badge: string;
  logoTrim?: "right";
};

// To update education later:
// 1. Change the school, degree, location, date, or note text below.
// 2. Add a new item by copying one full object and changing the details.
// 3. Keep dates simple, for example "Fall 2024 - Spring 2026".
// 4. Logos are optional. If the logo file is missing, the site shows the badge text instead.
export const educationItems: EducationItem[] = [
  {
    school: "University of California San Diego",
    degree: "B.S. in Economics, Incoming Transfer Student",
    location: "La Jolla, CA",
    date: "Fall 2026",
    note: "Incoming transfer student continuing studies in economics.",
    logo: "/logos/ucsd-logo.png",
    badge: "UCSD",
    logoTrim: "right"
  },
  {
    school: "Santa Monica College",
    degree: "A.A. in Business Administration",
    location: "Santa Monica, CA",
    date: "Fall 2024 - Spring 2026",
    note: "Dean's Honor List, Spring 2025 and Fall 2025",
    logo: "/logos/smc-logo.png",
    badge: "SMC"
  }
];
