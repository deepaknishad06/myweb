export const brand = {
  name: "Deepak Nishad",
  brandLine: "Perfect web dev, by Deepak Nishad",
  title: "Deepak Nishad | MERN Stack & Full Stack Web Developer in Punjab, India",
  tagline: "I build web apps that are fast, scalable and easy to use.",
  description:
    "Deepak Nishad is a MERN Stack developer in Punjab, India, building responsive websites, CRM systems and SaaS applications with React, Node.js and MongoDB.",
  role: "MERN Stack Developer | Full Stack Web Developer",
  location: "Punjab, India",
  email: "dcreation2706@gmail.com",
  phone: "+918699358629",
  whatsapp: "https://wa.me/918699358629",
  github: "https://github.com/deepaknishad06",
  linkedin: "https://www.linkedin.com/in/deepak-nishad-2423b8354/",
  website: "https://deepaknishad.com",
  colors: {
    void: "#05060a",
    ink: "#0b0d14",
    blue: "#3b82f6",
    violet: "#8b5cf6",
    cyan: "#22d3ee",
    pink: "#f472b6",
    text: "#e6e8ef",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export const projects = [
  {
    name: "WhatsApp Bulk Messaging SaaS",
    shortName: "WA",
    category: "SaaS Application",
    description:
      "A platform for sending WhatsApp campaigns at scale through the WhatsApp Cloud API. It covers contacts, campaigns, message templates, scheduling and client management in one dashboard.",
    accent: "#5577df",
    slug: "whatsapp-bulk-messaging-saas",
  },
  {
    name: "Company CRM Software",
    shortName: "CRM",
    category: "Business Management Software",
    description:
      "A CRM that helps teams run their sales process. It includes lead management, meetings, employee and BDM assignment, notifications, customer management, and reports with analytics.",
    accent: "#7a62dc",
    slug: "company-crm-software",
  },
  {
    name: "Taraharson Agro",
    shortName: "TA",
    category: "Business Website",
    description:
      "A responsive business website with a clean interface, optimized for speed and easy browsing.",
    accent: "#5c966e",
    slug: "taraharson-agro",
    externalUrl: "https://taraharsonagro.com",
  },
  {
    name: "Prince Bus Service",
    shortName: "PBS",
    category: "Transport Website",
    description:
      "A user-friendly, responsive website that makes the service easy to find and understand.",
    accent: "#bb8854",
    slug: "prince-bus-service",
    externalUrl: "https://princebusservice.com",
  },
  {
    name: "Abdullah Hospital",
    shortName: "AH",
    category: "Healthcare Website",
    description:
      "A responsive healthcare website that presents services clearly and keeps the experience simple for patients.",
    accent: "#398ea0",
    slug: "abdullah-hospital",
    externalUrl: "https://abdullahhospital.com",
  },
  {
    name: "Kilkari Healthcare Centre",
    shortName: "KHC",
    category: "Healthcare Website",
    description:
      "A responsive website with dedicated service and information pages, built for clarity and trust.",
    accent: "#a96798",
    slug: "kilkari-healthcare-centre",
    externalUrl: "https://kilkarihealthcarecentre.com",
  },
  {
    name: "Dreams Media",
    shortName: "DM",
    category: "Business Website",
    description:
      "A modern, responsive business website with a polished layout and optimized performance.",
    accent: "#c27a5f",
    slug: "dreams-media",
    externalUrl: "https://dreamsmedia.co.in",
  },
  {
    name: "Digital Expertz",
    shortName: "DE",
    category: "Agency Website",
    description:
      "A responsive agency website that showcases services and presents the brand professionally.",
    accent: "#7485c9",
    slug: "digital-expertz",
    externalUrl: "https://digitalexpertz.com",
  },
] as const;
