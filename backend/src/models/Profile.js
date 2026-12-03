import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    // 1:1 with User
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    designation: { type: String, default: "", trim: true },
    institution: { type: String, default: "", trim: true },
    student_id: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    closing_line: { type: String, default: "" },
    signature: { type: String, default: "" },
    auto_signature: { type: Boolean, default: false },
    default_tone: { type: String, default: "professional" },
    output_language: { type: String, default: "English" },
  },
  { timestamps: false }
);

export default mongoose.model("Profile", profileSchema);
