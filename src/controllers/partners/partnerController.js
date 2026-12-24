import Partner from "../../models/Partner.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const partnerCrud = createCrudController(Partner, { order: 1, createdAt: 1 });

export async function getPublicPartners(_req, res) {
  try {
    res.json(await Partner.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
