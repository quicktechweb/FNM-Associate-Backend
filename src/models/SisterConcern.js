import mongoose from "mongoose";

const sisterConcernSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    shortName: { type: String, default: "" },
    logoUrl: { type: String, default: "" },
    accent: { type: String, default: "blue" },
    sector: { type: String, default: "" },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("SisterConcern", sisterConcernSchema);
