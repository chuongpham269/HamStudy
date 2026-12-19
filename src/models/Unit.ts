import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { PATH_LEVELS } from "@/lib/path";

// One step of the learning path. All teaching material is embedded: a unit is
// always read as a whole.
const vocabSchema = new Schema(
  { term: { type: String, required: true }, meaningVi: { type: String, required: true }, example: { type: String } },
  { _id: false }
);

export const bankQuestionSchema = new Schema(
  {
    section: { type: String, required: true },
    content: { type: String, required: true },
    options: { type: [String], required: true },
    correctIndex: { type: Number, required: true, min: 0, max: 3 },
    explanation: { type: String },
    say: { type: String },
    unitId: { type: String },
  },
  { _id: false }
);

const unitSchema = new Schema(
  {
    level: { type: String, enum: PATH_LEVELS, required: true },
    order: { type: Number, required: true, min: 1 },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    published: { type: Boolean, default: true },
    grammar: { type: String, default: "" }, // markdown
    vocab: { type: [vocabSchema], default: [] },
    listening: {
      title: { type: String, default: "" },
      audioUrl: { type: String, default: "" },
      transcript: { type: [String], default: [] },
      credit: { type: String, default: "" }, // markdown
    },
    reading: {
      title: { type: String, default: "" },
      paragraphs: { type: [String], default: [] },
      credit: { type: String, default: "" },
    },
    questions: { type: [bankQuestionSchema], default: [] },
    writingPromptId: { type: Schema.Types.ObjectId, ref: "WritingPrompt" },
    speakingTopicId: { type: Schema.Types.ObjectId, ref: "SpeakingTopic" },
  },
  { timestamps: true }
);

unitSchema.index({ level: 1, order: 1 }, { unique: true });

export type IUnit = InferSchemaType<typeof unitSchema>;

export const Unit: Model<IUnit> = (models.Unit as Model<IUnit>) || model<IUnit>("Unit", unitSchema);
