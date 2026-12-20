/**
 * Single source of truth for Purva Nigade's personal details.
 * Edit here and Hero, About, Contact, and Footer update automatically.
 */
export const PROFILE = {
  name: "Purva Nigade",
  email: "purvanigade6@gmail.com",
  location: "Sangli, Maharashtra",
  college: "Walchand College of Engineering, Sangli",
  collegeShort: "WCE Sangli",
  branch: "Information Technology",
  siteUrl: "https://purva-225.github.io/",
  resumeUrl: "/Purva_Nigade_Resume.pdf",
} as const;

export interface ProfileLinks {
  readonly github: string;
  readonly linkedin: string;
  readonly leetcode: string;
  readonly geeksforgeeks: string;
  readonly codeforces: string;
  readonly codolio: string;
}

export const PROFILE_LINKS = {
  github: "https://github.com/Purva-225",
  linkedin: "https://www.linkedin.com/in/purva-nigade-9b08a235a",
  leetcode: "https://leetcode.com/u/Purva_Nigade/",
  geeksforgeeks: "https://www.geeksforgeeks.org/profile/purvanizsp6",
  codeforces: "https://codeforces.com/profile/purvanigade67",
  codolio: "https://codolio.com/profile/Purva_225",
} as const satisfies ProfileLinks;

export const EDUCATION = [
  {
    school: "Walchand College of Engineering, Sangli",
    detail: "B.Tech in Information Technology",
    period: "2025 – 2029",
  },
  {
    school: "Mugutrao Sabhebrao Kakade College, Someshwar, Baramati",
    detail: "Higher Secondary (Class XII) · MHT-CET 2025 Percentile: 98.96",
    period: "2023 – 2025",
  },
] as const;

export const ACHIEVEMENTS = [
  { title: "AWS Builder Center HackOn 6.0", result: "Winner" },
  { title: "TechOps Hackathon, Rotaract Club, WCE Sangli", result: "Runner-up" },
  { title: "NPTEL Elite + Silver Medal", result: "Understanding Incubation and Entrepreneurship, IIT Bombay (88%)" },
  { title: "MHT-CET 2025", result: "98.96 percentile" },
] as const;

export const LEADERSHIP = [
  {
    role: "Technical Coordinator",
    org: "Rotaract Club, WCE Sangli",
    detail: "Contributed to technical coordination and execution of club activities.",
  },
  {
    role: "Team Lead",
    org: "AWS Builder Center HackOn 6.0",
    detail: "Coordinated team activities, task distribution, and development efforts during the hackathon.",
  },
] as const;
