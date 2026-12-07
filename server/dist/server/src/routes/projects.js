import { Router } from "express";
import { isDatabaseReady } from "../db/connect.js";
import { ProjectModel } from "../models/project.js";
export const projectRouter = Router();
projectRouter.get("/", async (_request, response) => {
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Project data is temporarily unavailable." });
        return;
    }
    const items = await ProjectModel.find().sort({ name: 1 }).lean();
    response.json({ projects: items });
});
