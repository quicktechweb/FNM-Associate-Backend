import Inquiry from "../../models/Inquiry.js";
import { createCrudController } from "../shared/crudControllerFactory.js";

export const inquiryCrud = createCrudController(Inquiry, { createdAt: -1 });

export async function submitInquiry(req, res) {
  try {
    const { name, email, phone, company, division, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }
    const created = await Inquiry.create({
      name,
      email,
      phone: phone || "",
      company: company || "",
      division: division || "",
      subject: subject || "Website Inquiry",
      message,
      status: "new",
    });
    res.status(201).json({ message: "Thank you! Your inquiry has been received.", id: created._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
