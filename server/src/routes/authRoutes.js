import { Router } from "express";
import { register, login, getMe } from "../controllers/authController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.get("/provider-test", protect, requireRole("provider"), (req, res) => {
    res.status(200).json({ message: "Hello provider" });
});

export default router;