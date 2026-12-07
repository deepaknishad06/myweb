import { z } from "zod";
export const loginSchema = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(200),
});
export const paginationSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(25),
});
