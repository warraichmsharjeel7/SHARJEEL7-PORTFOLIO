/* ==========================================================================
   ✏️  EDIT THIS FILE ONLY — everything on the site comes from here.
   All values below come from SHARJEEL7's own portfolio files
   (script.js CONFIG, index.html, and the profile card).
   ========================================================================== */

export const profile = {
  // ---------- Identity ----------
  name: "SHARJEEL7",
  initials: "S7", // 2–3 letters used in the logo + photo fallback
  role: "Web Developer | Full Stack Developer",
  roles: [
    "Web Developer",
    "Full Stack Developer",
    "Front-End Developer",
    "Content Creator",
  ],
  tagline: "Better Code • Bigger Dreams",
  status: "Open to work · Matric student",

  // ---------- Assets (files go in the /public folder) ----------
  photo: "/profile.webp", // public/profile.webp — delete this line to show the initials
  cv: "", // e.g. "/Sharjeel_CV.pdf" — leave empty to hide the résumé button

  // ---------- Contact ----------
  email: "warraichmsharjeel18@gmail.com",
  location: "Pakistan · Remote worldwide",
  whatsapp: "923465688209", // digits only, used for wa.me links
  whatsappDisplay: "+92 346 5688209",

  // ---------- Links ----------
  github: "https://github.com/warraichmsharjeel7",
  githubUser: "warraichmsharjeel7",

  // ---------- Hero / About copy ----------
  bio: "I'm SHARJEEL7 — a web developer and digital creator. I build responsive web applications with HTML, CSS, JavaScript and React, and I'm always exploring something new: motion, design, video editing, whatever makes the work better.",
  bioExtra:
    "I'm a Matric student learning by building. This site is my React rebuild of my earlier portfolio, and the project grid is pulled live from my public GitHub profile so it stays current.",
  quote: "The shield protects the brave, but the sword carves out destiny.",
  rolesList: [
    { icon: "code", label: "Web Developer" },
    { icon: "video", label: "Video Editor" },
    { icon: "wand", label: "VFX Learner" },
    { icon: "camera", label: "Content Creator" },
    { icon: "rocket", label: "Tech Enthusiast" },
  ],

  // ---------- Social links ----------
  socials: [
    { icon: "github", label: "GitHub", href: "https://github.com/warraichmsharjeel7" },
    { icon: "whatsapp", label: "WhatsApp", href: "https://wa.me/923465688209" },
    { icon: "mail", label: "Email", href: "mailto:warraichmsharjeel18@gmail.com" },
  ],

  // ---------- Snapshot facts (from the site + profile card) ----------
  facts: [
    { icon: "cap", value: "Matric", label: "Student · Pakistan" },
    { icon: "monitor", value: "Web & app", label: "Responsive frontend" },
    { icon: "stack", value: "Full stack", label: "UI → API → data" },
    { icon: "github", value: "GitHub", label: "@warraichmsharjeel7" },
  ],

  // ---------- Tech stack ----------
  skills: [
    { name: "HTML5", color: "#e34f26", mark: "H5" },
    { name: "CSS3", color: "#2965f1", mark: "C3" },
    { name: "JavaScript", color: "#f7df1e", mark: "JS" },
    { name: "ES6+", color: "#f0db4f", mark: "ES" },
    { name: "React", color: "#61dafb", mark: "Re" },
    { name: "Node.js", color: "#3c873a", mark: "No" },
    { name: "Firebase", color: "#ffca28", mark: "Fb" },
    { name: "Git & GitHub", color: "#f05032", mark: "Git" },
    { name: "VS Code", color: "#2f9fe0", mark: "VS" },
    { name: "Responsive Design", color: "#22d3ee", mark: "RD" },
    { name: "TypeScript", color: "#3178c6", mark: "TS" },
    { name: "Tailwind CSS", color: "#38bdf8", mark: "Tw" },
  ],

  // ---------- Language mix (from the GitHub card, totals 100) ----------
  languages: [
    { name: "JavaScript", value: 32.6, color: "#f7df1e" },
    { name: "HTML", value: 24.3, color: "#e34f26" },
    { name: "CSS", value: 21.8, color: "#3b82f6" },
    { name: "TypeScript", value: 8.7, color: "#8b5cf6" },
    { name: "Python", value: 6.1, color: "#22d3ee" },
    { name: "Node.js", value: 4.2, color: "#34d399" },
    { name: "Other", value: 2.3, color: "#94a3b8" },
  ],

  // ---------- Future learning (from my own Notes / site) ----------
  learning: [
    {
      icon: "terminal",
      title: "Testing & Quality Assurance",
      stack: "Jest · Vitest · Testing Library · Playwright",
      description:
        "Writing tests that catch bugs before visitors do, and shipping changes without breaking what already works.",
    },
    {
      icon: "shield",
      title: "Authentication & Security",
      stack: "OAuth 2.0 · JWT · Secure sessions",
      description:
        "Learning how real login systems work, how permissions are enforced and how to protect user data.",
    },
    {
      icon: "chat",
      title: "Real-Time Applications",
      stack: "WebSockets · Socket.IO",
      description:
        "Building live chat, notifications and dashboards that update the moment something changes.",
    },
    {
      icon: "cloud",
      title: "Cloud & DevOps",
      stack: "AWS · Docker · CI/CD · Linux",
      description:
        "Understanding deployments, automated pipelines and the environments my code runs in.",
    },
    {
      icon: "bolt",
      title: "Web Performance",
      stack: "Core Web Vitals · Caching · Lazy loading",
      description:
        "Making pages feel instant on slow phones and slow networks, not just on my own laptop.",
    },
    {
      icon: "stack",
      title: "Advanced Backend & APIs",
      stack: "REST · PostgreSQL · Redis",
      description:
        "Designing databases, structuring APIs and caching the parts that need to be fast.",
    },
  ],

  // ---------- Featured projects (fallback if the GitHub API is unavailable) ----------
  projects: [
    {
      title: "SHARJEEL7 Portfolio",
      category: "JavaScript",
      description:
        "My original portfolio, built from scratch with HTML5, CSS3 and vanilla JavaScript — live previews, a GitHub project feed and a WhatsApp-first contact flow.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      live: "https://sharjeel1.netlify.app",
      code: "https://github.com/warraichmsharjeel7/SHARJEEL7-PORTFOLIO",
      accent: "#f7df1e",
      year: "2026",
    },
  ],

  // ---------- Footer ----------
  footerNote: "Thanks for visiting my profile!",
  footerSignoff: "Keep coding",
};

export default profile;
