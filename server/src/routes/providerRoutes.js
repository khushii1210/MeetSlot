import { Router } from "express";
import { createMyProfile, getMyProfile } from "../controllers/providerController.js";
import { createMyAppointmentType, getMyAppointmentTypes } from "../controllers/appointmentTypeController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/profile", protect, requireRole("provider"), createMyProfile);
router.get("/profile", protect, requireRole("provider"), getMyProfile);

router.post("/appointment-types", protect, requireRole("provider"), createMyAppointmentType);
router.get("/appointment-types", protect, requireRole("provider"), getMyAppointmentTypes);

export default router;
