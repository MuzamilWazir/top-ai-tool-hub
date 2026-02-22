import express from "express";
import {
  toggleBookmark,
  MostSaveTools,
} from "../controllers/bookmark.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();
router.patch("/bookmark/:toolId", authMiddleware, toggleBookmark);
router.get("/most-save-tools", MostSaveTools);

export default router;
