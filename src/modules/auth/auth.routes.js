import { Router } from "express";
import { authLimiter } from "../../middlewares/rateLimit.middleware.js";
import { protect } from "../../middlewares/auth.middleware.js";
import { register, login, logout, me } from "./auth.controller.js";

const router = Router();

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/logout", logout);
router.get("/me", protect, me);

export default router;
