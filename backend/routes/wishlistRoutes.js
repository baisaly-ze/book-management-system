import express from "express";
import {
  getWishlist,
  addWishlist,
  deleteWishlist,
} from "../controllers/wishlistController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// router.get("/", getWishlist);
// router.post("/", addWishlist);
// router.delete("/:id", deleteWishlist);

router.get("/", authMiddleware, getWishlist);
router.post("/", authMiddleware, addWishlist);
router.delete("/:id", authMiddleware, deleteWishlist);

export default router;