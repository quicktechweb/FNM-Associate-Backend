import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import AdminUser from "../../models/AdminUser.js";

function signToken(admin) {
  return jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const admin = await AdminUser.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signToken(admin);
    res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export function getMe(req, res) {
  res.json({ admin: req.admin });
}

export async function updateProfile(req, res) {
  try {
    const { name, avatar } = req.body;
    const admin = await AdminUser.findById(req.admin._id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    if (typeof name === "string" && name.trim()) admin.name = name.trim();
    if (typeof avatar === "string") admin.avatar = avatar.trim();
    await admin.save();

    res.json({
      message: "Profile updated successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function changePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "Valid current password and new password (min 6 chars) required" });
    }

    const admin = await AdminUser.findById(req.admin._id);
    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12);
    await admin.save();
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
