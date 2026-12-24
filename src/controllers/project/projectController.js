import Project from "../../models/Project.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const projectCrud = createCrudController(Project, { createdAt: -1 });

export async function getPublicProjects(_req, res) {
  try {
    res.json(await Project.find().sort({ createdAt: -1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
