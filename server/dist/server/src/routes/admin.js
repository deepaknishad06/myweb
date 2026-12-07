import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { isDatabaseReady } from "../db/connect.js";
import { requireAdmin, requireClientOrigin } from "../middleware/auth.js";
import { AdminUserModel } from "../models/admin-user.js";
import { ContactMessageModel } from "../models/contact-message.js";
import { ProjectModel } from "../models/project.js";
import { loginSchema, paginationSchema } from "../schemas/admin.js";
import { projectPatchSchema, projectSchema } from "../schemas/project.js";
export const adminRouter = Router();
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many sign-in attempts. Try again later." },
});
const sessionCookieOptions = {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/admin",
    maxAge: 8 * 60 * 60 * 1000,
};
adminRouter.post("/session", requireClientOrigin, loginLimiter, async (request, response) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
        response.status(400).json({ message: "Enter a valid email address and password." });
        return;
    }
    if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) {
        response.status(503).json({ message: "Admin sign-in is not configured on this server." });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Admin sign-in is temporarily unavailable." });
        return;
    }
    const admin = await AdminUserModel.findOne({ email: parsed.data.email.toLowerCase() });
    if (!admin || !(await bcrypt.compare(parsed.data.password, admin.passwordHash))) {
        response.status(401).json({ message: "Email or password is incorrect." });
        return;
    }
    const token = jwt.sign({ email: admin.email }, env.JWT_SECRET, {
        subject: admin.id,
        expiresIn: "8h",
        issuer: "perfect-web-dev",
    });
    response.cookie("admin_session", token, sessionCookieOptions);
    response.json({ admin: { id: admin.id, email: admin.email } });
});
adminRouter.get("/session", requireAdmin, async (request, response) => {
    if (!request.adminId) {
        response.status(401).json({ message: "Sign in to continue." });
        return;
    }
    const admin = await AdminUserModel.findById(request.adminId).select("email").lean();
    if (!admin) {
        response.clearCookie("admin_session", { path: "/api/admin" });
        response.status(401).json({ message: "This admin account is no longer available." });
        return;
    }
    response.json({ admin: { id: admin._id.toString(), email: admin.email } });
});
adminRouter.delete("/session", requireClientOrigin, (_request, response) => {
    response.clearCookie("admin_session", { ...sessionCookieOptions, maxAge: undefined });
    response.status(204).end();
});
adminRouter.get("/projects", requireAdmin, async (_request, response) => {
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Project data is temporarily unavailable." });
        return;
    }
    const projects = await ProjectModel.find().sort({ name: 1 }).lean();
    response.json({ projects });
});
adminRouter.post("/projects", requireClientOrigin, requireAdmin, async (request, response) => {
    const parsed = projectSchema.safeParse(request.body);
    if (!parsed.success) {
        response.status(400).json({ message: "Project details are invalid.", issues: parsed.error.issues });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Project data is temporarily unavailable." });
        return;
    }
    try {
        const project = await ProjectModel.create(parsed.data);
        response.status(201).json({ project });
    }
    catch (error) {
        if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
            response.status(409).json({ message: "A project with that slug already exists." });
            return;
        }
        throw error;
    }
});
adminRouter.patch("/projects/:id", requireClientOrigin, requireAdmin, async (request, response) => {
    const parsed = projectPatchSchema.safeParse(request.body);
    if (!parsed.success) {
        response.status(400).json({ message: "Project changes are invalid.", issues: parsed.error.issues });
        return;
    }
    if (!mongoose.isValidObjectId(request.params.id)) {
        response.status(400).json({ message: "Project ID is invalid." });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Project data is temporarily unavailable." });
        return;
    }
    try {
        const project = await ProjectModel.findByIdAndUpdate(request.params.id, parsed.data, {
            new: true,
            runValidators: true,
        }).lean();
        if (!project) {
            response.status(404).json({ message: "Project not found." });
            return;
        }
        response.json({ project });
    }
    catch (error) {
        if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
            response.status(409).json({ message: "A project with that slug already exists." });
            return;
        }
        throw error;
    }
});
adminRouter.get("/messages", requireAdmin, async (request, response) => {
    const parsed = paginationSchema.safeParse(request.query);
    if (!parsed.success) {
        response.status(400).json({ message: "Page and limit must be positive integers." });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Messages are temporarily unavailable." });
        return;
    }
    const { page, limit } = parsed.data;
    const [messages, total] = await Promise.all([
        ContactMessageModel.find()
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean(),
        ContactMessageModel.countDocuments(),
    ]);
    response.json({ messages, page, limit, total });
});
adminRouter.patch("/messages/:id/read", requireClientOrigin, requireAdmin, async (request, response) => {
    if (!mongoose.isValidObjectId(request.params.id)) {
        response.status(400).json({ message: "Message ID is invalid." });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "Messages are temporarily unavailable." });
        return;
    }
    const message = await ContactMessageModel.findByIdAndUpdate(request.params.id, { readAt: new Date() }, { new: true }).lean();
    if (!message) {
        response.status(404).json({ message: "Message not found." });
        return;
    }
    response.json({ message });
});
