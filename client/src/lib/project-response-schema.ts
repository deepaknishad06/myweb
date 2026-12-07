import { z } from "zod";

export const projectListSchema = z.array(
  z.object({
    slug: z.string().min(1).max(100),
    name: z.string().min(1).max(160),
    shortName: z.string().min(1).max(20),
    category: z.enum([
      "SaaS Application",
      "Business Management Software",
      "Business Website",
      "Transport Website",
      "Healthcare Website",
      "Agency Website",
    ]),
    description: z.string().min(1).max(2000),
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    filter: z.enum(["SaaS", "Business", "Transport", "Healthcare", "Agency"]),
    visitUrl: z.string().url().optional(),
  }),
);
