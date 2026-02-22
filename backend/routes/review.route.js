import express from "express";
import {
  createReview,
  getReviewsById,
  deleteReview,
  getAllReviews,
} from "../controllers/review.controller.js";

const router = express.Router();

router.post("/toolreviews", createReview);
router.get("/toolreviews/:toolId", getReviewsById);
router.delete("/deleteReview/:reviewId", deleteReview);
router.get("/allreviews", getAllReviews);
export default router;
