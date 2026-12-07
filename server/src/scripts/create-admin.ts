import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { connectDatabase } from "../db/connect.js";
import { AdminUserModel } from "../models/admin-user.js";

if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) {
  throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.");
}

await connectDatabase();
const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
await AdminUserModel.updateOne(
  { email: env.ADMIN_EMAIL.toLowerCase() },
  { $set: { email: env.ADMIN_EMAIL.toLowerCase(), passwordHash } },
  { upsert: true },
);
console.info(`Admin account ${env.ADMIN_EMAIL.toLowerCase()} is ready.`);
await mongoose.disconnect();
