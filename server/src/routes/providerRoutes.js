import { Router } from "express";
import { createMyProfile, getMyProfile } from "../controllers/providerController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/profile", protect, requireRole("provider"), createMyProfile);
router.get("/profile", protect, requireRole("provider"), getMyProfile);

export default router;
