import express from "express";
import rateLimit from "express-rate-limit";
import { getBootstrap, getPublicSettings } from "../controllers/public/publicController.js";
import { getPublicCategories } from "../controllers/category/categoryController.js";
import { getPublicProducts, getPublicProductBySlug } from "../controllers/product/productController.js";
import { getPublicProjects } from "../controllers/project/projectController.js";
import { getPublicServices } from "../controllers/services/serviceController.js";
import { getPublicNewsEvents, getPublicNewsEventBySlug } from "../controllers/newsEvents/newsEventController.js";
import { getPublicTeam } from "../controllers/team/teamController.js";
import { getPublicPartners } from "../controllers/partners/partnerController.js";
import { getPublicSisterConcerns } from "../controllers/sisterConcerns/sisterConcernController.js";
import { getPublicGallery } from "../controllers/gallery/galleryController.js";
import { submitInquiry } from "../controllers/inquiries/inquiryController.js";

const router = express.Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { message: "Too many inquiry submissions. Please try again later." },
});

router.get("/bootstrap", getBootstrap);
router.get("/settings", getPublicSettings);
router.get("/categories", getPublicCategories);
router.get("/products", getPublicProducts);
router.get("/products/:slug", getPublicProductBySlug);
router.get("/projects", getPublicProjects);
router.get("/services", getPublicServices);
router.get("/news-events", getPublicNewsEvents);
router.get("/news-events/:slug", getPublicNewsEventBySlug);
router.get("/team", getPublicTeam);
router.get("/partners", getPublicPartners);
router.get("/sister-concerns", getPublicSisterConcerns);
router.get("/gallery", getPublicGallery);
router.post("/inquiries", inquiryLimiter, submitInquiry);

export default router;
