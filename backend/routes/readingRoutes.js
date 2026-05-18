import express from "express";
import { finishBook} from "../controllers/readingController.js";

import { getReadingBooks } from "../controllers/tbrController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// router.get("/", getReadingBooks);

// // 🔥 MAIN FLOW ROUTE
// // router.post("/finish/:id", finishBook);

// router.post("/finish/:id", finishBook);


router.get("/", authMiddleware, getReadingBooks);
router.post("/finish/:id", authMiddleware, finishBook);

export default router;