import SisterConcern from "../../models/SisterConcern.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const sisterConcernCrud = createCrudController(SisterConcern, { order: 1, createdAt: 1 });

export async function getPublicSisterConcerns(_req, res) {
  try {
    res.json(await SisterConcern.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
