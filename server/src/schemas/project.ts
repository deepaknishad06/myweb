import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(2).max(120),
  shortName: z.string().trim().min(1).max(8),
  category: z.enum([
    "SaaS Application",
    "Business Management Software",
    "Business Website",
    "Transport Website",
    "Healthcare Website",
    "Agency Website",
  ]),
  description: z.string().trim().min(10).max(1200),
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  filter: z.enum(["SaaS", "Business", "Transport", "Healthcare", "Agency"]),
  visitUrl: z.string().url().max(500).optional(),
});

export const projectPatchSchema = projectSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "Provide at least one field to update.",
);

export type ProjectInput = z.infer<typeof projectSchema>;
