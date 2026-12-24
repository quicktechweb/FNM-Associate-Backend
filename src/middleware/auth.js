import jwt from "jsonwebtoken";
import AdminUser from "../models/AdminUser.js";

export async function protectAdmin(req, res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: Missing authentication token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await AdminUser.findById(decoded.id).select("-passwordHash");

    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: "Unauthorized: Admin account not found or inactive" });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
}
