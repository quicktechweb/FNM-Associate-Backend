import Service from "../../models/Service.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const serviceCrud = createCrudController(Service, { order: 1, createdAt: 1 });

export async function getPublicServices(_req, res) {
  try {
    res.json(await Service.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
