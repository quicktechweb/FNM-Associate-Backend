import "dotenv/config";
import bcrypt from "bcryptjs";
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

import {
  companyInfo,
  commitments,
  processStages,
  teamMembers,
  achievements,
  galleryImages,
} from "../../../frontend/src/data/company.js";
import { contactDetails } from "../../../frontend/src/data/contact.js";
import { customers } from "../../../frontend/src/data/customers.js";
import { sisterConcerns } from "../../../frontend/src/data/sisterConcerns.js";
import { newsEvents } from "../../../frontend/src/data/newsEvents.js";
import { categories, products } from "../../../frontend/src/data/products.js";
import { projects } from "../../../frontend/src/data/projects.js";
import { services } from "../../../frontend/src/data/services.js";

const defaultHeroSlides = [
  {
    id: 1,
    image: "/assets/hero/hero-construction-chemicals.png",
    fallback: "/Asset/hero/Construction Chemicals at Work.png",
    number: "01",
    divisionTitle: "Construction Chemicals",
    divisionSubtitle: "Admixtures, Grouts & Waterproofing",
    eyebrow: "CONSTRUCTION CHEMICALS",
    headline: "Building Connections. Delivering Quality.",
    description: "Reliable construction chemical sourcing and supply solutions supporting modern infrastructure and commercial requirements across Bangladesh.",
    primaryCtaText: "Explore Construction Chemicals",
    primaryCtaLink: "/divisions/construction-chemicals",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "120+ Infrastructure Projects"
  },
  {
    id: 2,
    image: "/assets/hero/hero-pigments-coatings.png",
    fallback: "/Asset/hero/Vibrant Paints and Pigments Studio Banner.png",
    number: "02",
    divisionTitle: "Pigments & Coatings",
    divisionSubtitle: "Industrial Oxides & Surface Finishes",
    eyebrow: "PIGMENTS & COATINGS",
    headline: "Color. Quality. Industrial Possibilities.",
    description: "Connecting manufacturing plants with certified synthetic iron oxides, masterbatches, and anticorrosive protective coating systems.",
    primaryCtaText: "Explore Pigments & Coatings",
    primaryCtaLink: "/divisions/pigments-coatings",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "ASTM & ISO Certified"
  },
  {
    id: 3,
    image: "/assets/hero/hero-automobile-engineering.png",
    fallback: "/Asset/hero/Automotive Engineering in Blue and Steel.png",
    number: "03",
    divisionTitle: "Automobile Engineering",
    divisionSubtitle: "Gearboxes, Motors & Bearings",
    eyebrow: "AUTOMOBILE ENGINEERING",
    headline: "Engineering Solutions for Industry.",
    description: "Dependable sourcing and supply solutions for heavy-duty industrial helical gearboxes, premium efficiency motors, and precision roller bearings.",
    primaryCtaText: "Explore Engineering",
    primaryCtaLink: "/divisions/automobile-engineering",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "High-Torque Drives"
  }
];

async function seed() {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || "admin@fnmassociates.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({
      name: "F&M Admin",
      email: adminEmail,
      passwordHash,
      role: "superadmin",
      isActive: true,
    });
    console.log(`Admin user created: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  await SiteSettings.findOneAndUpdate(
    { key: "main" },
    {
      key: "main",
      companyInfo,
      contactDetails,
      commitments,
      processStages,
      achievements,
      heroSlides: defaultHeroSlides,
    },
    { upsert: true, new: true }
  );

  await Promise.all([
    Category.deleteMany({}),
    Product.deleteMany({}),
    Project.deleteMany({}),
    Service.deleteMany({}),
    NewsEvent.deleteMany({}),
    TeamMember.deleteMany({}),
    Partner.deleteMany({}),
    SisterConcern.deleteMany({}),
    GalleryItem.deleteMany({}),
  ]);

  await Category.insertMany(categories.map((c, idx) => ({ ...c, order: idx })));
  await Product.insertMany(products);
  await Project.insertMany(projects.map(({ id, ...rest }) => rest));
  await Service.insertMany(services.map((s, idx) => ({ ...s, order: idx })));
  await NewsEvent.insertMany(newsEvents.map((n) => ({ ...n, published: true })));
  await TeamMember.insertMany(teamMembers.map((t, idx) => ({ ...t, order: idx })));
  await Partner.insertMany(customers.map(({ id, ...rest }, idx) => ({ ...rest, order: idx })));
  await SisterConcern.insertMany(sisterConcerns.map((s, idx) => ({ ...s, order: idx })));
  await GalleryItem.insertMany(galleryImages.map(({ id, ...rest }, idx) => ({ ...rest, order: idx })));

  const inquiryCount = await Inquiry.countDocuments();
  if (inquiryCount === 0) {
    await Inquiry.insertMany([
      {
        name: "Engr. Tariqul Islam",
        email: "tariqul@concord-bd.com",
        phone: "+880 1711-000111",
        company: "Concord Engineering",
        division: "Construction Chemicals",
        subject: "Bulk Quote: Polycarboxylate Superplasticizer",
        message: "We need 15 metric tons of Type F superplasticizer for our upcoming Dhaka commercial foundation pour.",
        status: "new",
      },
      {
        name: "Kamrul Hasan",
        email: "kamrul@bsrm-supply.com",
        phone: "+880 1819-222333",
        company: "BSRM Steels",
        division: "Automobile Engineering",
        subject: "Heavy Helical Gearbox Specification",
        message: "Please share lead time and technical datasheet for high-torque helical speed reducers.",
        status: "read",
      },
    ]);
  }

  console.log("Database seeded successfully with all corporate data!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
