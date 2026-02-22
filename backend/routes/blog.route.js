import express from "express";
import upload from "../middleware/upload.js";
import {
  createBlog,
  getBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";

const router = express.Router();

// Routes with file upload
router.post(
  "/addblogs",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "authorImage", maxCount: 1 },
    { name: "contentImages", maxCount: 20 },
  ]),
  createBlog
);

// Routes without file upload
router.get("/", getBlogs);
router.get("/:slug", getBlogBySlug);
router.put("/:id", upload.fields([
  { name: "thumbnail", maxCount: 1 },
  { name: "authorImage", maxCount: 1 },
  { name: "contentImages", maxCount: 20 },
]), updateBlog);
router.delete("/:id", deleteBlog);

export default router;
