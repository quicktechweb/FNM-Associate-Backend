import SiteSettings from "../../models/SiteSettings.js";

export async function getAdminSettings(_req, res) {
  try {
    const settings = await SiteSettings.findOne({ key: "main" }).lean();
    res.json(settings || {});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateAdminSettings(req, res) {
  try {
    const updated = await SiteSettings.findOneAndUpdate(
      { key: "main" },
      { $set: req.body },
      { new: true, upsert: true }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
