import mongoose from "mongoose";

const aiRequestLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    feature: {
      type: String,
      enum: ["generate", "refine", "reply", "proofread"],
      required: true,
    },
    status: { type: String, enum: ["success", "failed"], required: true },
  },
  { timestamps: true },
);

export default mongoose.model("AIRequestLog", aiRequestLogSchema);
