import TeamMember from "../../models/TeamMember.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const teamCrud = createCrudController(TeamMember, { order: 1, createdAt: 1 });

export async function getPublicTeam(_req, res) {
  try {
    res.json(await TeamMember.find().sort({ order: 1, createdAt: 1 }).lean());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
