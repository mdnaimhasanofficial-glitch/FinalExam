import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { getUsers } from "./user.controller.js";

const router = Router();

router.get("/", protect, authorize("admin"), getUsers); // admin only

export default router;
