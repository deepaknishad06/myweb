import mongoose, { Schema, type InferSchemaType } from "mongoose";

const adminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true, versionKey: false },
);

export type AdminUserDocument = InferSchemaType<typeof adminUserSchema>;
export const AdminUserModel =
  mongoose.models.AdminUser ?? mongoose.model<AdminUserDocument>("AdminUser", adminUserSchema);
