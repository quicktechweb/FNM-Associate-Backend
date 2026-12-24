import Category from "../../models/Category.js";
import Product from "../../models/Product.js";
import Project from "../../models/Project.js";
import Service from "../../models/Service.js";
import NewsEvent from "../../models/NewsEvent.js";
import TeamMember from "../../models/TeamMember.js";
import Partner from "../../models/Partner.js";
import SisterConcern from "../../models/SisterConcern.js";
import GalleryItem from "../../models/GalleryItem.js";
import Inquiry from "../../models/Inquiry.js";

export async function getDashboardStats(_req, res) {
  try {
    const [
      productsCount,
      categoriesCount,
      projectsCount,
      servicesCount,
      newsCount,
      teamCount,
      partnersCount,
      sisterConcernsCount,
      galleryCount,
      totalInquiries,
      unreadInquiries,
      recentInquiries,
      allProducts,
      allProjects,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Project.countDocuments(),
      Service.countDocuments(),
      NewsEvent.countDocuments(),
      TeamMember.countDocuments(),
      Partner.countDocuments(),
      SisterConcern.countDocuments(),
      GalleryItem.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
      Inquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
      Product.find().select("division").lean(),
      Project.find().select("division").lean(),
    ]);

    const divisionMap = {};
    allProducts.forEach((p) => {
      divisionMap[p.division] = (divisionMap[p.division] || 0) + 1;
    });

    const projectDivisionMap = {};
    allProjects.forEach((p) => {
      projectDivisionMap[p.division] = (projectDivisionMap[p.division] || 0) + 1;
    });

    res.json({
      counts: {
        products: productsCount,
        categories: categoriesCount,
        projects: projectsCount,
        services: servicesCount,
        newsEvents: newsCount,
        team: teamCount,
        partners: partnersCount,
        sisterConcerns: sisterConcernsCount,
        gallery: galleryCount,
        inquiries: totalInquiries,
        unreadInquiries,
      },
      divisionBreakdown: divisionMap,
      projectDivisionBreakdown: projectDivisionMap,
      recentInquiries,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export function uploadImage(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: "No image file uploaded" });
  }
  if (req.file.buffer) {
    const base64 = req.file.buffer.toString("base64");
    return res.json({
      url: `data:${req.file.mimetype};base64,${base64}`,
      filename: req.file.originalname,
    });
  }
  res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
}
