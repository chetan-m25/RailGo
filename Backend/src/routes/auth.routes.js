import express from "express";
import {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
} from "../controllers/auth.controller.js";

import {
  registerValidator,
  loginValidator,
} from "../validation/auth.validator.js";

import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerValidator, registerUser);
router.post("/login", loginValidator, loginUser);
router.post("/logout", logoutUser);
router.get("/me", protect, getMe);

router.get("/admin-test", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin access granted" });
});

export default router;
