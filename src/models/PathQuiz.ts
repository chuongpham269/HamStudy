import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { bankQuestionSchema } from "./Unit";

export const PATH_QUIZ_KINDS = ["PLACEMENT", "SECTION", "UNIT", "LEVEL"] as const;

// One sitting of a path quiz. The drawn questions (with their keys) are
// snapshotted here; the client only ever receives them without the keys.
const pathQuizSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    kind: { type: String, enum: PATH_QUIZ_KINDS, required: true },
    // "placement", "<unit id>:<section>", a unit id, or a level.
    target: { type: String, required: true },
    questions: { type: [bankQuestionSchema], required: true },
    submitted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

pathQuizSchema.index(
  { userId: 1, kind: 1, target: 1 },
  { unique: true, partialFilterExpression: { submitted: false } }
);

export type IPathQuiz = InferSchemaType<typeof pathQuizSchema>;

export const PathQuiz: Model<IPathQuiz> =
  (models.PathQuiz as Model<IPathQuiz>) || model<IPathQuiz>("PathQuiz", pathQuizSchema);
