import { z } from "zod";
import { brand } from "../../../shared/src/brand.js";
const optionalValue = z.preprocess((value) => (typeof value === "string" && value.trim() === "" ? undefined : value), z.string().optional());
const EnvSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    CLIENT_ORIGIN: z.string().url().default("http://127.0.0.1:5173"),
    MONGODB_URI: z.string().min(1).default("mongodb://127.0.0.1:27017/perfect-web-dev"),
    JWT_SECRET: optionalValue,
    ADMIN_EMAIL: optionalValue.pipe(z.string().email().optional()),
    ADMIN_PASSWORD: optionalValue,
    SMTP_HOST: optionalValue,
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
    SMTP_SECURE: z.preprocess((value) => value === true || value === "true", z.boolean()),
    SMTP_USER: optionalValue,
    SMTP_PASSWORD: optionalValue,
    MAIL_FROM: optionalValue,
    CONTACT_TO_EMAIL: z.preprocess((value) => (typeof value === "string" && value.trim() === "" ? brand.email : value), z.string().email().default(brand.email)),
});
export const env = EnvSchema.parse(process.env);
export function hasSmtpConfiguration() {
    return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD && env.MAIL_FROM);
}
