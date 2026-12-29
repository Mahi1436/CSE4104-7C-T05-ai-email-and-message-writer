import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  designation: { type: String, maxlength: 80, default: "" },
  institution: { type: String, maxlength: 120, default: "" },
  idNumber: { type: String, maxlength: 30, default: "" },
  phone: { type: String, default: "" },
  defaultTone: {
    type: String,
    enum: ["Formal", "Professional", "Friendly", "Persuasive"],
    default: "Formal",
  },
  outputLanguage: {
    type: String,
    enum: ["English", "Bangla"],
    default: "English",
  },
});

export default mongoose.model("Profile", profileSchema);
