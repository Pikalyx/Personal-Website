export type Resume = {
  name: string;
  tagline: string;
  about: string;
  experience: { company: string; role: string; date: string; bullets: string[] }[];
  projects: { title: string; desc: string; tech: string[]; href?: string }[];
  skills: Record<string, string[]>;
  contact: { email: string; github?: string; linkedin?: string };
};

export const resume: Resume = {
  name: "Your Name",
  tagline: "Software Engineer — Frontend / Full-stack",
  about:
    "I build accessible, high-performance web apps. I enjoy shipping product features and improving developer experience.",
  experience: [
    {
      company: "Acme Co.",
      role: "Senior Software Engineer",
      date: "2022 — Present",
      bullets: [
        "Built a React component library used across 10+ apps",
        "Improved frontend performance, reducing bundle size by 30%"
      ]
    },
    {
      company: "Startup X",
      role: "Software Engineer",
      date: "2019 — 2022",
      bullets: ["Led migration to TypeScript", "Implemented CI/CD pipelines"]
    }
  ],
  projects: [
    {
      title: "Personal Website",
      desc: "This resume site (source) — minimal, accessible, and fast.",
      tech: ["TypeScript", "React"],
      href: "https://github.com/yourname/website"
    }
  ],
  skills: {
    Languages: ["TypeScript", "JavaScript", "Python"],
    Frameworks: ["React", "Node.js"],
    Tools: ["Vite", "Git", "Docker"]
  },
  contact: {
    email: "you@example.com",
    github: "https://github.com/yourname",
    linkedin: "https://linkedin.com/in/yourname"
  }
};
