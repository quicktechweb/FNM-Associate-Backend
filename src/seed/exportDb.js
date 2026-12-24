import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "../config/db.js";
import AdminUser from "../models/AdminUser.js";
import SiteSettings from "../models/SiteSettings.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Project from "../models/Project.js";
import Service from "../models/Service.js";
import NewsEvent from "../models/NewsEvent.js";
import TeamMember from "../models/TeamMember.js";
import Partner from "../models/Partner.js";
import SisterConcern from "../models/SisterConcern.js";
import GalleryItem from "../models/GalleryItem.js";
import Inquiry from "../models/Inquiry.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const exportRoot = path.resolve(__dirname, "../../exports");
const collectionsDir = path.join(exportRoot, "collections");

const models = {
  adminusers: AdminUser,
  sitesettings: SiteSettings,
  categories: Category,
  products: Product,
  projects: Project,
  services: Service,
  newsevents: NewsEvent,
  teammembers: TeamMember,
  partners: Partner,
  sisterconcerns: SisterConcern,
  galleryitems: GalleryItem,
  inquiries: Inquiry,
};

async function exportDatabase() {
  await connectDB();

  fs.mkdirSync(collectionsDir, { recursive: true });

  const fullDump = {
    exportedAt: new Date().toISOString(),
    database: "fnm_associates",
    collections: {},
  };

  for (const [name, Model] of Object.entries(models)) {
    const docs = await Model.find().lean();
    fullDump.collections[name] = docs;

    const filePath = path.join(collectionsDir, `${name}.json`);
    fs.writeFileSync(filePath, JSON.stringify(docs, null, 2), "utf8");
    console.log(`Exported ${name}: ${docs.length} documents -> ${filePath}`);
  }

  const fullPath = path.join(exportRoot, "fnm_associates_full_export.json");
  fs.writeFileSync(fullPath, JSON.stringify(fullDump, null, 2), "utf8");
  console.log(`\nFull database export ready: ${fullPath}`);
  process.exit(0);
}

exportDatabase().catch((err) => {
  console.error("Export failed:", err);
  process.exit(1);
});
