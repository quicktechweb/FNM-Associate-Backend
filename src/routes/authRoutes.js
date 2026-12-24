import express from "express";
import rateLimit from "express-rate-limit";
import { protectAdmin } from "../middleware/auth.js";
import { login, getMe, updateProfile, changePassword } from "../controllers/auth/authController.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: "Too many login attempts. Please try again later." },
});

router.post("/login", loginLimiter, login);
router.get("/me", protectAdmin, getMe);
router.put("/profile", protectAdmin, updateProfile);
router.post("/change-password", protectAdmin, changePassword);

export default router;
