import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    division: { type: String, required: true, trim: true },
    divisionName: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    summary: { type: String, default: "" },
    icon: { type: String, default: "Layers" },
    image: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
