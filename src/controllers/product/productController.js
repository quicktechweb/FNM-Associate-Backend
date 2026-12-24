import Product from "../../models/Product.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const productCrud = createCrudController(Product, { createdAt: -1 });

export async function getPublicProducts(req, res) {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.division) filter.division = req.query.division;
    res.json(await Product.find(filter).sort({ createdAt: -1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getPublicProductBySlug(req, res) {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
