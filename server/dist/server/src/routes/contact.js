import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { contactSchema } from "../schemas/contact.js";
import { isDatabaseReady } from "../db/connect.js";
import { ContactMessageModel } from "../models/contact-message.js";
import { notifyContact } from "../services/mailer.js";
export const contactRouter = Router();
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many enquiries. Please try again later." },
});
contactRouter.post("/", contactLimiter, async (request, response) => {
    const parsed = contactSchema.safeParse(request.body);
    if (!parsed.success) {
        response.status(400).json({ message: "Please check your details and try again." });
        return;
    }
    if (parsed.data.website) {
        response.status(400).json({ message: "Submission not accepted." });
        return;
    }
    if (!isDatabaseReady()) {
        response.status(503).json({ message: "The contact service is temporarily unavailable." });
        return;
    }
    const message = await ContactMessageModel.create({
        name: parsed.data.name,
        email: parsed.data.email,
        project: parsed.data.project,
        emailNotification: { status: "pending" },
    });
    const notification = await notifyContact(parsed.data.name, parsed.data.email, parsed.data.project);
    message.emailNotification = {
        status: notification.status,
        ...(notification.error ? { error: notification.error } : {}),
    };
    await message.save();
    if (notification.status === "failed") {
        response.status(201).json({
            message: "Your enquiry was saved, but the email notification could not be sent. Deepak can still review it.",
            notification: notification.status,
        });
        return;
    }
    if (notification.status === "unconfigured") {
        response.status(201).json({
            message: "Your enquiry was saved. Email notifications are not configured on this server yet.",
            notification: notification.status,
        });
        return;
    }
    response.status(201).json({ message: "Your enquiry was sent.", notification: "sent" });
});
