import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const courseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    level: { type: String, required: true },
    thumbnailUrl: { type: String },
  },
  { timestamps: true }
);

export type ICourse = InferSchemaType<typeof courseSchema>;

export const Course: Model<ICourse> =
  (models.Course as Model<ICourse>) || model<ICourse>("Course", courseSchema);
