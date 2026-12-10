export const profile = {
  about: [
    "I am Deepak Nishad, a MERN Stack and full-stack web developer based in Punjab, India.",
    "I build responsive websites, business management systems, CRM platforms and SaaS products. My work spans React interfaces, Node.js and Express APIs, MongoDB databases and third-party integrations.",
    "My approach is direct: understand the problem, build the essential workflow, test it on real screens and launch a maintainable system.",
  ],
  skills: [
    {
      area: "Frontend",
      tools: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "TypeScript",
        "Responsive Web Design",
      ],
    },
    {
      area: "Backend",
      tools: ["Node.js", "Express.js", "REST API development", "API integration"],
    },
    { area: "Database", tools: ["MongoDB", "Mongoose"] },
    { area: "Tools", tools: ["Git & GitHub", "VS Code", "Postman", "Vite", "npm"] },
    {
      area: "Also strong in",
      tools: [
        "SaaS and CRM development",
        "WhatsApp Cloud API integration",
        "Third-party API integration",
        "Database management",
        "Performance optimization",
      ],
    },
  ],
  experience: {
    role: "MERN Stack Developer Intern",
    company: "Techcadd",
    duration: "6 months",
    summary: "I spent six months building hands-on MERN stack skills on real development tasks.",
    details: [
      "Built responsive frontend interfaces with React.js and JavaScript",
      "Gained practical experience with Node.js and Express.js",
      "Integrated MongoDB databases and REST APIs",
      "Worked on real-world tasks from start to finish",
    ],
  },
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Doaba College, Jalandhar",
    affiliation: "Affiliated with Guru Nanak Dev University (GNDU).",
    batch: "2023 to 2026",
  },
  contact:
    "Whether you need a business website, a CRM, a SaaS product or an API integration, I'm open to new projects, collaborations and opportunities. Tell me about your idea and let's build something great together.",
} as const;

export type SkillGroup = (typeof profile.skills)[number];
