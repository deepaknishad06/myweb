import { z } from "zod";

const optionalUrl = z.string().url().optional().or(z.literal(""));

export const serverEnv = z.object({
  RESEND_API_KEY: z.string().optional(),
  CONTACT_TO_EMAIL: z.string().email().optional().or(z.literal("")),
  CONTACT_FROM_EMAIL: z.string().email().optional().or(z.literal("")),
  UPSTASH_REDIS_REST_URL: optionalUrl,
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
});

export function getServerEnv() {
  return serverEnv.parse(process.env);
}
