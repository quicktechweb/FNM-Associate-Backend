import mongoose from "mongoose";

const divisionSchema = new mongoose.Schema(
  {
    id: String,
    number: String,
    title: String,
    slug: String,
    eyebrow: String,
    tagline: String,
    description: String,
    image: String,
    categories: [String],
  },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    branding: {
      siteTitle: { type: String, default: "F&M Associates | Industrial, Construction & Engineering Solutions" },
      adminTitle: { type: String, default: "F&M ASSOCIATES" },
      frontendLogo: { type: String, default: "" },
      adminLogo: { type: String, default: "" },
      favicon: { type: String, default: "" },
    },
    companyInfo: {
      name: { type: String, default: "F&M ASSOCIATES" },
      shortName: { type: String, default: "F&M" },
      tagline: String,
      businessCategory: String,
      aboutShort: String,
      aboutFull: String,
      establishedYear: Number,
      address: String,
      room: String,
      phones: [String],
      email: String,
      businessHours: String,
      divisions: [divisionSchema],
    },
    contactDetails: {
      address: String,
      phones: [String],
      email: String,
      mapEmbedUrl: String,
      whatsappNumber: { type: String, default: "8801733448996" },
      whatsappMessage: { type: String, default: "Hello F&M Associates, I would like to inquire about your products." },
      messengerUsername: { type: String, default: "fnmassociates" },
      enableWhatsapp: { type: Boolean, default: true },
      enableMessenger: { type: Boolean, default: true },
    },
    commitments: [
      {
        number: String,
        title: String,
        description: String,
      },
    ],
    processStages: [
      {
        step: String,
        title: String,
        description: String,
      },
    ],
    achievements: [
      {
        year: String,
        title: String,
        detail: String,
      },
    ],
    aboutPage: {
      headline: { type: String, default: "Founded on Sourcing Integrity & Supply Reliability." },
      highlights: {
        type: [String],
        default: [
          "DGDP & PWD Enlisted Supplier",
          "ASTM & EN Compliance Testing",
          "Strategic Dhaka Warehousing",
          "Dedicated B2B Framework Contracts",
        ],
      },
      vision: {
        type: String,
        default:
          "To be Bangladesh's most dependable and reputable B2B import partner for specialized construction chemicals, surface coatings, and mechanical power transmission assemblies—setting benchmarks for product authenticity, prompt delivery, and commercial transparency.",
      },
      mission: {
        type: String,
        default:
          "To deliver sustainable value to our industrial clients by connecting them with leading global producers, ensuring rigorous batch verification, maintaining uninterrupted supply chains, and fostering ethical, long-term commercial relationships.",
      },
    },
    heroSlides: [
      {
        id: Number,
        image: String,
        fallback: String,
        number: String,
        divisionTitle: String,
        divisionSubtitle: String,
        eyebrow: String,
        headline: String,
        description: String,
        primaryCtaText: String,
        primaryCtaLink: String,
        secondaryCtaText: String,
        secondaryCtaLink: String,
        stats: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("SiteSettings", siteSettingsSchema);
