import express from "express";
import { getTBR, addTBR, deleteTBR, getTBRCount, startReading,getReadingBooks} from "../controllers/tbrController.js";
import authMiddleware from "../middleware/auth.js"


const router = express.Router();

// router.get("/", getTBR);
// router.get("/reading", getReadingBooks);
// router.post("/", addTBR);
// router.delete("/:id", deleteTBR);
// router.get("/count", getTBRCount);
// router.put("/:id/start", startReading);


router.get("/", authMiddleware, getTBR);
router.post("/", authMiddleware, addTBR);
router.delete("/:id", authMiddleware, deleteTBR);
router.get("/count", authMiddleware, getTBRCount);
router.put("/:id/start", authMiddleware, startReading);
router.get("/reading", authMiddleware, getReadingBooks);

export default router;