import mongoose, { Schema, type InferSchemaType } from "mongoose";

const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    projectType: { type: String, trim: true, maxlength: 40 },
    budget: { type: String, trim: true, maxlength: 40 },
    project: { type: String, required: true, trim: true, maxlength: 3000 },
    emailNotification: {
      status: { type: String, enum: ["pending", "sent", "unconfigured", "failed"], required: true },
      error: { type: String, maxlength: 300 },
    },
    readAt: { type: Date },
  },
  { timestamps: true, versionKey: false },
);

export type ContactMessageDocument = InferSchemaType<typeof contactMessageSchema>;
export const ContactMessageModel =
  mongoose.models.ContactMessage ??
  mongoose.model<ContactMessageDocument>("ContactMessage", contactMessageSchema);
