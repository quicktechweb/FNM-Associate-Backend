import SiteSettings from "../../models/SiteSettings.js";
import Category from "../../models/Category.js";
import Product from "../../models/Product.js";
import Project from "../../models/Project.js";
import Service from "../../models/Service.js";
import NewsEvent from "../../models/NewsEvent.js";
import TeamMember from "../../models/TeamMember.js";
import Partner from "../../models/Partner.js";
import SisterConcern from "../../models/SisterConcern.js";
import GalleryItem from "../../models/GalleryItem.js";

export async function getBootstrap(_req, res) {
  try {
    const [
      settings,
      categories,
      products,
      projects,
      services,
      newsEvents,
      teamMembers,
      partners,
      sisterConcerns,
      galleryImages,
    ] = await Promise.all([
      SiteSettings.findOne({ key: "main" }).lean(),
      Category.find().sort({ order: 1, createdAt: 1 }).lean(),
      Product.find().sort({ createdAt: -1 }).lean(),
      Project.find().sort({ createdAt: -1 }).lean(),
      Service.find().sort({ order: 1, createdAt: 1 }).lean(),
      NewsEvent.find({ published: true }).sort({ dateTime: -1, createdAt: -1 }).lean(),
      TeamMember.find().sort({ order: 1, createdAt: 1 }).lean(),
      Partner.find().sort({ order: 1, createdAt: 1 }).lean(),
      SisterConcern.find().sort({ order: 1, createdAt: 1 }).lean(),
      GalleryItem.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    res.json({
      branding: settings?.branding || null,
      companyInfo: settings?.companyInfo || null,
      contactDetails: settings?.contactDetails || null,
      commitments: settings?.commitments || [],
      processStages: settings?.processStages || [],
      achievements: settings?.achievements || [],
      aboutPage: settings?.aboutPage || null,
      heroSlides: settings?.heroSlides || [],
      categories,
      products,
      projects,
      services,
      newsEvents,
      teamMembers,
      partners,
      sisterConcerns,
      galleryImages,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getPublicSettings(_req, res) {
  try {
    const settings = await SiteSettings.findOne({ key: "main" }).lean();
    res.json(settings || {});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
