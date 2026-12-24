import GalleryItem from "../../models/GalleryItem.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const galleryCrud = createCrudController(GalleryItem, { order: 1, createdAt: 1 });

export async function getPublicGallery(_req, res) {
  try {
    res.json(await GalleryItem.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
