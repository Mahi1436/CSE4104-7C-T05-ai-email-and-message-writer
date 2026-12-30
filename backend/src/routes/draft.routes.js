import mongoose from "mongoose";

const draftSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    feature: {
      type: String,
      enum: ["write", "smart_reply", "proofread"],
      default: "write",
    },
    messageType: { type: String, enum: ["email", "message"], default: "email" },
    purpose: { type: String, default: "Request" },
    tone: {
      type: String,
      enum: ["Formal", "Professional", "Friendly", "Persuasive"],
      default: "Formal",
    },
    length: {
      type: String,
      enum: ["Short", "Medium", "Detailed"],
      default: "Medium",
    },
    title: { type: String, maxlength: 120, default: "" },
    inputText: { type: String, required: true, maxlength: 1000 },
    subject: { type: String, maxlength: 200, default: "" },
    body: { type: String, required: true, maxlength: 5000 },
  },
  { timestamps: true },
);

draftSchema.index({ user: 1, createdAt: -1 });
draftSchema.index({ user: 1, messageType: 1 });

export default mongoose.model("Draft", draftSchema);
