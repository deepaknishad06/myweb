import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  projectType: z.enum(["Business website","Web application","CRM","SaaS","API integration","Maintenance","Other"]).optional(),
  budget: z.enum(["Under ₹25k","₹25k–₹50k","₹50k–₹1 lakh","₹1 lakh+","Not sure"]).optional(),
  project: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
