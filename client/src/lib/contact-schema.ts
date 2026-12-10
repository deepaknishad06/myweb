import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  projectType: z.enum(["Business website","Web application","CRM","SaaS","API integration","Maintenance","Other"]).optional(),
  budget: z.enum(["Under ₹25k","₹25k–₹50k","₹50k–₹1 lakh","₹1 lakh+","Not sure"]).optional(),
  project: z.string().trim().min(10, "Tell me a little more about the project.").max(3000),
  website: z.string().max(0).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
