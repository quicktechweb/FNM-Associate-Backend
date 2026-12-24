import Category from "../../models/Category.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const categoryCrud = createCrudController(Category, { order: 1, createdAt: 1 });

export async function getPublicCategories(_req, res) {
  try {
    res.json(await Category.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
