import "dotenv/config";
import { env } from "./config/env.js";
import { connectDatabase } from "./db/connect.js";
import { app } from "./app.js";
import mongoose from "mongoose";
const server = app.listen(env.PORT, "0.0.0.0", () => {
    console.info(`Portfolio API listening on http://127.0.0.1:${env.PORT}`);
});
connectDatabase()
    .then(() => console.info("MongoDB connected."))
    .catch((error) => {
    console.error("MongoDB connection failed; database-backed API routes will return 503:", error);
});
async function shutdown() {
    server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
    });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
