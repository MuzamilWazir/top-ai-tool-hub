import ReviewSchema from "../models/reviews.js";
import Tool from "../models/tools.model.js";
import mongoose from "mongoose";
const createReview = async (req, res) => {
  try {
    const { toolId, userId, username, rating, comment } = req.body;

    if (!toolId || !userId || !rating || !username) {
      return res.status(400).json({
        error: "toolId, userId, username and rating are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(toolId)) {
      return res.status(400).json({ error: "Invalid toolId" });
    }

    const review = await ReviewSchema.create({
      toolId,
      userId,
      username,
      rating,
      comment,
    });

    const stats = await ReviewSchema.aggregate([
      {
        $match: { toolId: new mongoose.Types.ObjectId(toolId) },
      },
      {
        $group: {
          _id: "$toolId",
          avgRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    const avgRating = stats.length ? stats[0].avgRating : 0;

    await Tool.findByIdAndUpdate(toolId, {
      rating: Number(avgRating.toFixed(1)),
    });

    res.status(201).json(review);
  } catch (error) {
    console.error("Create review error:", error);
    res.status(500).json({ error: error.message });
  }
};

const getReviewsById = async (req, res) => {
  try {
    const { toolId } = req.params;
    const reviews = await ReviewSchema.find({ toolId });

    res.status(200).json({ data: reviews });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const deletedReview = await ReviewSchema.findByIdAndDelete(reviewId);

    if (!deletedReview) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete review",
    });
  }
};

const getAllReviews = async (req, res) => {
  try {
    const reviews = await ReviewSchema.find().populate(
      "toolId",
      "tool_name slug"
    );
    res.status(200).json({ data: reviews });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export { createReview, getReviewsById, deleteReview, getAllReviews };
