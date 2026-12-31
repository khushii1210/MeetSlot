import { Router } from "express";
import { createMyProfile } from "../controllers/providerController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/profile", protect, requireRole("provider"), createMyProfile);

export default router;
