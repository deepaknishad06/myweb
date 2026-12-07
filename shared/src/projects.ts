export type ProjectCategory =
  | "SaaS Application"
  | "Business Management Software"
  | "Business Website"
  | "Transport Website"
  | "Healthcare Website"
  | "Agency Website";

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  description: string;
  accent: string;
  filter: "SaaS" | "Business" | "Transport" | "Healthcare" | "Agency";
  visitUrl?: string;
};

export const projects = [
  {
    slug: "whatsapp-bulk-messaging-saas",
    name: "WhatsApp Bulk Messaging SaaS",
    shortName: "WA",
    category: "SaaS Application",
    description:
      "A platform for sending WhatsApp campaigns at scale through the WhatsApp Cloud API. It covers contacts, campaigns, message templates, scheduling and client management in one dashboard.",
    accent: "#5577DF",
    filter: "SaaS",
  },
  {
    slug: "company-crm-software",
    name: "Company CRM Software",
    shortName: "CRM",
    category: "Business Management Software",
    description:
      "A CRM that helps teams run their sales process. It includes lead management, meetings, employee and BDM assignment, notifications, customer management, and reports with analytics.",
    accent: "#7A62DC",
    filter: "Business",
  },
  {
    slug: "taraharson-agro",
    name: "Taraharson Agro",
    shortName: "TA",
    category: "Business Website",
    description:
      "A responsive business website with a clean interface, optimized for speed and easy browsing.",
    accent: "#5C966E",
    filter: "Business",
    visitUrl: "https://taraharsonagro.com",
  },
  {
    slug: "prince-bus-service",
    name: "Prince Bus Service",
    shortName: "PBS",
    category: "Transport Website",
    description:
      "A user-friendly, responsive website that makes the service easy to find and understand.",
    accent: "#BB8854",
    filter: "Transport",
    visitUrl: "https://princebusservice.com",
  },
  {
    slug: "abdullah-hospital",
    name: "Abdullah Hospital",
    shortName: "AH",
    category: "Healthcare Website",
    description:
      "A responsive healthcare website that presents services clearly and keeps the experience simple for patients.",
    accent: "#398EA0",
    filter: "Healthcare",
    visitUrl: "https://abdullahhospital.com",
  },
  {
    slug: "kilkari-healthcare-centre",
    name: "Kilkari Healthcare Centre",
    shortName: "KHC",
    category: "Healthcare Website",
    description:
      "A responsive website with dedicated service and information pages, built for clarity and trust.",
    accent: "#A96798",
    filter: "Healthcare",
    visitUrl: "https://kilkarihealthcarecentre.com",
  },
  {
    slug: "dreams-media",
    name: "Dreams Media",
    shortName: "DM",
    category: "Business Website",
    description:
      "A modern, responsive business website with a polished layout and optimized performance.",
    accent: "#C27A5F",
    filter: "Business",
    visitUrl: "https://dreamsmedia.co.in",
  },
  {
    slug: "digital-expertz",
    name: "Digital Expertz",
    shortName: "DE",
    category: "Agency Website",
    description:
      "A responsive agency website that showcases services and presents the brand professionally.",
    accent: "#7485C9",
    filter: "Agency",
    visitUrl: "https://digitalexpertz.com",
  },
] as const satisfies readonly Project[];

export type ProjectSeed = Omit<Project, "visitUrl"> & { visitUrl?: string };
