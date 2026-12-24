import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Infrastructure" },
    division: { type: String, default: "Construction Chemicals" },
    location: { type: String, default: "" },
    year: { type: String, default: "" },
    summary: { type: String, default: "" },
    description: { type: String, default: "" },
    scope: [String],
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
