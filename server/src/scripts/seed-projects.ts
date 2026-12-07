import "dotenv/config";
import mongoose from "mongoose";
import { projects } from "../../../shared/src/projects.js";
import { connectDatabase } from "../db/connect.js";
import { ProjectModel } from "../models/project.js";

await connectDatabase();

for (const project of projects) {
  await ProjectModel.updateOne(
    { slug: project.slug },
    { $set: project },
    { upsert: true, runValidators: true },
  );
}

console.info(`Seeded ${projects.length} portfolio projects.`);
await mongoose.disconnect();
