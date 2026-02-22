import {
  AddTool,
  UpdateTool,
  DeleteTool,
  GetAllTools,
  GetToolById,
  GetAllToolsActive,
  GetToolSubmitByUser,
  searchTool,
  JustLunch,
  addView,
  MostViewTools,
  featured,
  GetToolBySlug,
  GetTotalToolsCount,
  GetToolsByCategory,
} from "../controllers/tools.controller.js";
import express from "express";
import adminOnly from "../middleware/role.middleware.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/AddTools", authMiddleware, AddTool);
router.patch("/update/:id", adminOnly, UpdateTool);
router.delete("/DeleteTool/:id", DeleteTool);
router.get("/GetAllTools", GetAllTools);
router.get("/GetToolById/:id", GetToolById);
router.get("/ActiveTools", GetAllToolsActive);
router.get("/UserTools", authMiddleware, GetToolSubmitByUser);
router.get("/search", searchTool);
router.get("/justlunch", JustLunch);
router.patch("/view/:id", addView);
router.get("/mostviewtools", MostViewTools);
router.get("/featured", featured);
router.get("/GetToolBySlug/:slug", GetToolBySlug);
router.get("/GetTotalToolsCount", GetTotalToolsCount);
router.get("/category/:category", GetToolsByCategory);
export default router;
