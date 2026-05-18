import express from "express";
import {
  getFinishedBooks,
  deleteFinishedBook,
  updateRating,
  addFinishedBook
} from "../controllers/finishedController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// router.get("/", getFinishedBooks);

// router.delete("/:id", deleteFinishedBook);

// router.put("/:id/rating", updateRating);

// router.post("/", addFinishedBook);


router.get("/", authMiddleware, getFinishedBooks);
router.delete("/:id", authMiddleware, deleteFinishedBook);
router.put("/:id/rating", authMiddleware, updateRating);
router.post("/", authMiddleware, addFinishedBook);

export default router;