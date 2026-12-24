import express from "express";
import { protectAdmin } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { getDashboardStats, uploadImage } from "../controllers/dashboard/dashboardController.js";
import { getAdminSettings, updateAdminSettings } from "../controllers/settings/settingsController.js";
import { categoryCrud } from "../controllers/category/categoryController.js";
import { productCrud } from "../controllers/product/productController.js";
import { projectCrud } from "../controllers/project/projectController.js";
import { serviceCrud } from "../controllers/services/serviceController.js";
import { newsEventCrud } from "../controllers/newsEvents/newsEventController.js";
import { teamCrud } from "../controllers/team/teamController.js";
import { partnerCrud } from "../controllers/partners/partnerController.js";
import { sisterConcernCrud } from "../controllers/sisterConcerns/sisterConcernController.js";
import { galleryCrud } from "../controllers/gallery/galleryController.js";
import { inquiryCrud } from "../controllers/inquiries/inquiryController.js";

const router = express.Router();

router.use(protectAdmin);

router.get("/dashboard", getDashboardStats);
router.post("/upload", upload.single("image"), uploadImage);
router.get("/settings", getAdminSettings);
router.put("/settings", updateAdminSettings);

function mountCrud(path, controller) {
  router.get(`/${path}`, controller.list);
  router.post(`/${path}`, controller.create);
  router.put(`/${path}/:id`, controller.update);
  router.delete(`/${path}/:id`, controller.remove);
}

mountCrud("categories", categoryCrud);
mountCrud("products", productCrud);
mountCrud("projects", projectCrud);
mountCrud("services", serviceCrud);
mountCrud("news-events", newsEventCrud);
mountCrud("team", teamCrud);
mountCrud("partners", partnerCrud);
mountCrud("sister-concerns", sisterConcernCrud);
mountCrud("gallery", galleryCrud);
mountCrud("inquiries", inquiryCrud);

export default router;
