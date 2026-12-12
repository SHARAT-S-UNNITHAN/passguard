export interface FeaturedRepo {
  name: string;
  description: string;
  language: string;
  color: string;
  stars: number;
  url: string;
}

export const PROFILE = {
  name: "Sharat S Unnithan",
  handle: "SHARAT-S-UNNITHAN",
  role: "Cybersecurity & web developer",
  bio: "Final-year BCA student (2026) from Kerala, India, learning by building real-world projects and open source. My work spans offensive-security tooling, TryHackMe and VulnHub walkthroughs, OSINT, and polished front-end interfaces.",
  location: "Kerala, India",
  avatar: "/sharat.png",
  github: "https://github.com/SHARAT-S-UNNITHAN",
  linkedin: "https://www.linkedin.com/in/sharat-s-unnithan-b363852a7/",
  stats: [
    { label: "Public repos", value: "70+" },
    { label: "Followers", value: "7" },
    { label: "On GitHub", value: "2023" },
  ],
  skills: [
    "Cybersecurity",
    "OSINT",
    "Linux",
    "Python",
    "TypeScript",
    "Next.js",
  ],
} as const;

export const FEATURED_REPOS: FeaturedRepo[] = [
  {
    name: "zenith",
    description:
      "Advanced reverse-shell handler for authorized penetration testing, with multi-session management and a professional CLI.",
    language: "Python",
    color: "#3572A5",
    stars: 1,
    url: "https://github.com/SHARAT-S-UNNITHAN/zenith",
  },
  {
    name: "Jackpot — TryHackMe",
    description:
      "Complete walkthrough of the medium-difficulty Jackpot room: enumeration, protocol reversing, and privilege escalation.",
    language: "Writeup",
    color: "#f59e0b",
    stars: 1,
    url: "https://github.com/SHARAT-S-UNNITHAN/Jackpot-TryHackMe-Walkthrough",
  },
  {
    name: "OSINT-Recon-Pro",
    description:
      "OSINT reconnaissance toolkit covering 25+ platforms with TOR integration and multi-source intelligence gathering.",
    language: "Shell",
    color: "#89e051",
    stars: 0,
    url: "https://github.com/SHARAT-S-UNNITHAN/OSINT-Recon-Pro",
  },
  {
    name: "Kali-TOR-Installer",
    description:
      "One-command fix for Kali Linux's TOR Browser “no installation candidate” error, packaged as a clean shell utility.",
    language: "Shell",
    color: "#89e051",
    stars: 0,
    url: "https://github.com/SHARAT-S-UNNITHAN/Kali-TOR-Installer",
  },
  {
    name: "Sunset: 1 — VulnHub",
    description:
      "Full boot-to-root walkthrough: reconnaissance, web exploitation, and privilege escalation on the Sunset: 1 VM.",
    language: "Writeup",
    color: "#f59e0b",
    stars: 0,
    url: "https://github.com/SHARAT-S-UNNITHAN/Sunset-1---VulnHub-Walkthrough",
  },
  {
    name: "lumen-cinema-design-system",
    description:
      "A cinematic film-review platform concept with 16 screens, a custom design system, dark/light themes, and zero dependencies.",
    language: "HTML",
    color: "#e34c26",
    stars: 0,
    url: "https://github.com/SHARAT-S-UNNITHAN/lumen-cinema-design-system",
  },
];
