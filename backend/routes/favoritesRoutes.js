import express from "express";
import {
  getFavorites,
  addFavorite,
  deleteFavorite,
} from "../controllers/favoritesController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// router.get("/", getFavorites);
// router.post("/", addFavorite);
// router.delete("/:id", deleteFavorite);

router.get("/", authMiddleware, getFavorites);
router.post("/", authMiddleware, addFavorite);
router.delete("/:id", authMiddleware, deleteFavorite);

export default router;