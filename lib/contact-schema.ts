import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  project: z.string().trim().min(10).max(3000),
  budget: z.enum(["under-50k", "50k-1l", "1l-3l", "3l+"]),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
