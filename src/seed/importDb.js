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
const fullPath = path.resolve(__dirname, "../../exports/fnm_associates_full_export.json");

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

async function importDatabase() {
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Export file not found: ${fullPath}`);
  }

  await connectDB();
  const dump = JSON.parse(fs.readFileSync(fullPath, "utf8"));

  for (const [name, Model] of Object.entries(models)) {
    const docs = dump.collections?.[name] || [];
    await Model.deleteMany({});
    if (docs.length > 0) {
      await Model.insertMany(docs);
    }
    console.log(`Imported ${name}: ${docs.length} documents`);
  }

  console.log("\nDatabase import completed successfully!");
  process.exit(0);
}

importDatabase().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
