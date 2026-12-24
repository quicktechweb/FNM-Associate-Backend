/**
 * Reusable CRUD controller factory for Mongoose resource collections.
 */
export function createCrudController(Model, defaultSort = { createdAt: -1 }) {
  return {
    list: async (_req, res) => {
      try {
        const items = await Model.find().sort(defaultSort).lean();
        res.json(items);
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    },

    create: async (req, res) => {
      try {
        const created = await Model.create(req.body);
        res.status(201).json(created);
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    },

    update: async (req, res) => {
      try {
        const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!updated) return res.status(404).json({ message: "Item not found" });
        res.json(updated);
      } catch (err) {
        res.status(400).json({ message: err.message });
      }
    },

    remove: async (req, res) => {
      try {
        const deleted = await Model.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Item not found" });
        res.json({ message: "Deleted successfully", id: req.params.id });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    },
  };
}
