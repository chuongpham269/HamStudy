import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

export const WORD_SOURCES = ["DICT", "API", "AI"] as const;

const wordSchema = new Schema(
  {
    headword: { type: String, required: true, unique: true, lowercase: true, trim: true },
    lemma: { type: String, required: true, lowercase: true, trim: true },
    ipa: { type: String },
    pos: { type: String },
    meaningVi: { type: String },
    definitionEn: { type: String },
    example: { type: String },
    audioUrl: { type: String },
    source: { type: String, enum: WORD_SOURCES, required: true },
    // AI-generated entries stay unverified until reviewed by an admin.
    // In update/upsert context `this` is null, so default to unverified.
    verified: {
      type: Boolean,
      default: function (this: { source?: string } | null) {
        return !!this?.source && this.source !== "AI";
      },
    },
    // Number of "wrong meaning" reports from learners.
    reportedCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

export type IWord = InferSchemaType<typeof wordSchema>;

export const Word: Model<IWord> =
  (models.Word as Model<IWord>) || model<IWord>("Word", wordSchema);
