import express from "express";
import { getMe, updateGoal } from "../controllers/userController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.get("/me", authMiddleware, getMe);
router.put("/goal", authMiddleware, updateGoal);

export default router;