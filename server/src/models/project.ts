import mongoose, { Schema, type InferSchemaType } from "mongoose";

const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    shortName: { type: String, required: true, trim: true, maxlength: 8 },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, required: true, trim: true, maxlength: 1200 },
    accent: { type: String, required: true, match: /^#[0-9A-Fa-f]{6}$/ },
    filter: { type: String, required: true, trim: true, maxlength: 32 },
    visitUrl: { type: String, trim: true, maxlength: 500 },
  },
  { timestamps: true, versionKey: false },
);

export type ProjectDocument = InferSchemaType<typeof projectSchema>;
export const ProjectModel =
  mongoose.models.Project ?? mongoose.model<ProjectDocument>("Project", projectSchema);
