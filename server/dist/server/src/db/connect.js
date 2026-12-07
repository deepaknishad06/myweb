import mongoose from "mongoose";
import { env } from "../config/env.js";
export async function connectDatabase() {
    if (mongoose.connection.readyState === 1)
        return;
    await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
    });
}
export function isDatabaseReady() {
    return mongoose.connection.readyState === 1;
}
