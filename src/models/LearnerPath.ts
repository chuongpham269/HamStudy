import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { PATH_LEVELS } from "@/lib/path";

// A learner's position on the path. Created by the placement test.
const unitProgressSchema = new Schema(
  {
    unitId: { type: Schema.Types.ObjectId, ref: "Unit", required: true },
    sections: { type: [String], default: [] },
    bestPercent: { type: Number },
    passedAt: { type: Date },
  },
  { _id: false }
);

const learnerPathSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    startLevel: { type: String, enum: PATH_LEVELS, required: true },
    units: { type: [unitProgressSchema], default: [] },
    // Level exam: the quiz part and the whole exam (quiz + writing + speaking).
    levels: {
      type: [
        new Schema(
          { level: { type: String, enum: PATH_LEVELS, required: true }, quizPassedAt: { type: Date }, passedAt: { type: Date } },
          { _id: false }
        ),
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export type ILearnerPath = InferSchemaType<typeof learnerPathSchema>;

export const LearnerPath: Model<ILearnerPath> =
  (models.LearnerPath as Model<ILearnerPath>) || model<ILearnerPath>("LearnerPath", learnerPathSchema);
