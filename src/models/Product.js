import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    division: { type: String, required: true, trim: true },
    type: { type: String, default: "" },
    name: { type: String, required: true, trim: true },
    grade: { type: String, default: "" },
    summary: { type: String, default: "" },
    description: { type: String, default: "" },
    specs: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    applications: [String],
    images: [String],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
