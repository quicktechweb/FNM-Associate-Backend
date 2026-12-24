import mongoose from "mongoose";

const newsEventSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    date: { type: String, required: true },
    dateTime: { type: String, default: "" },
    type: { type: String, default: "Company update" },
    title: { type: String, required: true, trim: true },
    summary: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    gallery: [
      {
        image: String,
        caption: String,
      },
    ],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("NewsEvent", newsEventSchema);
