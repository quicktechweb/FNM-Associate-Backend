import NewsEvent from "../../models/NewsEvent.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const newsEventCrud = createCrudController(NewsEvent, { dateTime: -1, createdAt: -1 });

export async function getPublicNewsEvents(_req, res) {
  try {
    res.json(await NewsEvent.find({ published: true }).sort({ dateTime: -1, createdAt: -1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getPublicNewsEventBySlug(req, res) {
  try {
    const item = await NewsEvent.findOne({ slug: req.params.slug, published: true }).lean();
    if (!item) return res.status(404).json({ message: "News or event not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
