import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import toolRoutes from "./routes/tool.route.js";
import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import subscriberRoutes from "./routes/subscribe.route.js";
import bookmarkRoutes from "./routes/bookmark.route.js";
import contactRoutes from "./routes/contact.route.js";
import reviewRoutes from "./routes/review.route.js";
import blogRoutes from "./routes/blog.route.js";

dotenv.config();

// Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "https://top-ai-tool-hub-64mb.vercel.app",
      "http://localhost:3000",
      "https://www.topaitoolshub.com",
      "https://top-ai-tools-hub.vercel.app",
      "https://top-ai-tools-hub-backend.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/Admin", adminRoutes);
app.use("/api/tools", toolRoutes);

app.use("/api/user", userRoutes);
app.use("/api/newsletter", subscriberRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/blogs", blogRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Error:", error);

  // Handle validation errors
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: Object.values(error.errors).map(e => e.message),
    });
  }

  // Handle cast errors
  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  // Handle duplicate key errors
  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate field value entered",
    });
  }

  // Default error response
  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error",
  });
});

// Export for Vercel serverless functions
export default app;

// Only listen when not in serverless environment
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.URL || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}
