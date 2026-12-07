import { projects } from "@/lib/brand-config";

export const services = [
  {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    intro: "End-to-end applications, from the interface to the database.",
    body: "I build complete web applications across the frontend, backend, APIs and database, with a focus on clean code, performance and a smooth user experience.",
    capabilities: ["React.js interfaces", "Node.js and Express.js", "REST APIs", "MongoDB"],
  },
  {
    slug: "custom-website-development",
    title: "Custom Website Development",
    intro: "Fast, responsive websites designed for your brand.",
    body: "I create responsive websites with clear content, practical navigation and layouts that work across screen sizes.",
    capabilities: ["Responsive layouts", "React.js", "Performance optimization", "Accessible UI"],
  },
  {
    slug: "business-web-applications",
    title: "Business Web Applications",
    intro: "Tools that streamline how your team works.",
    body: "I turn day-to-day business workflows into practical web applications, with connected interfaces, APIs and data.",
    capabilities: [
      "Workflow-focused interfaces",
      "API integration",
      "Database management",
      "Reporting",
    ],
  },
  {
    slug: "crm-management-systems",
    title: "CRM & Management Systems",
    intro: "Lead, customer, meeting and reporting workflows in one place.",
    body: "I develop CRM and management systems that help teams organize customer records, sales activity, assignments and reports.",
    capabilities: [
      "Lead and customer management",
      "Meeting workflows",
      "Team assignments",
      "Analytics and reports",
    ],
  },
  {
    slug: "saas-application-development",
    title: "SaaS Application Development",
    intro: "Scalable products with client and subscription workflows.",
    body: "I build SaaS products around useful workflows, connected services and reliable data management.",
    capabilities: [
      "Product dashboards",
      "Client workflows",
      "Third-party integrations",
      "Database management",
    ],
  },
  {
    slug: "api-integration",
    title: "API Integration",
    intro: "WhatsApp Cloud API and other third-party services connected cleanly.",
    body: "I connect applications with the services they rely on, including WhatsApp Cloud API and other third-party APIs.",
    capabilities: [
      "WhatsApp Cloud API",
      "REST API development",
      "Third-party services",
      "Integration testing",
    ],
  },
  {
    slug: "responsive-web-design",
    title: "Responsive Web Design",
    intro: "Layouts that look and work right on every screen.",
    body: "I build responsive layouts that keep content clear and interactions practical across desktop, tablet and mobile.",
    capabilities: [
      "Mobile-first layouts",
      "CSS3",
      "Cross-screen testing",
      "Accessible interactions",
    ],
  },
] as const;

export const skillGroups = [
  {
    area: "Frontend",
    tools: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Responsive Web Design"],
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
] as const;

export const experience = {
  role: "MERN Stack Developer Intern",
  company: "Techcadd",
  duration: "6 months",
  introduction: "I spent six months building hands-on MERN stack skills on real development tasks.",
  highlights: [
    "Built responsive frontend interfaces with React.js and JavaScript",
    "Gained practical experience with Node.js and Express.js",
    "Integrated MongoDB databases and REST APIs",
    "Worked on real-world tasks from start to finish",
  ],
};

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Doaba College, Jalandhar",
  affiliation: "Affiliated with Guru Nanak Dev University (GNDU)",
  years: "2023–2026",
};

export const journal = [
  {
    slug: "designing-useful-crm-workflows",
    title: "Designing useful CRM workflows",
    category: "Development notes",
    date: "December 2026",
    intro: "A CRM is most useful when everyday sales tasks are easy to find and finish.",
    body: "A CRM brings together information that teams use every day: leads, customer details, meetings, assignments and reports. The challenge is not only storing that data; it is making the next useful action clear.\n\nStart with the workflows people already follow. Keep important records easy to scan, make ownership visible and ensure that updates do not require unnecessary steps. A clear interface helps the team focus on conversations instead of searching through screens.\n\nWhen reports and analytics are part of the product, they should answer practical questions about the workflow rather than add noise.",
  },
  {
    slug: "building-responsive-business-websites",
    title: "Building responsive business websites",
    category: "Development notes",
    date: "December 2026",
    intro: "Good responsive design keeps the important information easy to use on every screen.",
    body: "Responsive design is more than shrinking a desktop layout. It means making content, navigation and actions work well at the size and context where someone needs them.\n\nClear page structure is a good starting point. Prioritize the information visitors need, keep navigation understandable and make buttons and forms comfortable to use on touch screens. Then test real content at different widths instead of relying only on empty mockups.\n\nA thoughtful responsive layout supports both the business and the people trying to learn about it.",
  },
  {
    slug: "connecting-apps-with-third-party-apis",
    title: "Connecting apps with third-party APIs",
    category: "Development notes",
    date: "December 2026",
    intro: "Reliable API integrations make connected features easier to understand and maintain.",
    body: "An integration should make a useful service feel like a natural part of an application. That takes clear data handling, sensible validation and user feedback when an external service is unavailable.\n\nKeep the application’s own workflows separate from provider-specific details where possible. Validate inputs and responses, handle errors explicitly and make the result visible to the person using the feature.\n\nFor services such as messaging APIs, it is also important to design around permissions, templates and delivery states rather than treating a successful request as the whole workflow.",
  },
] as const;

export const caseStudies = projects;
