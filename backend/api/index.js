import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import toolRoutes from "../routes/tool.route.js";
import userRoutes from "../routes/user.route.js";
import adminRoutes from "../routes/admin.route.js";

dotenv.config();

const app = express();

// CORS configuration
app.use(
  cors({
    origin: [
      "https://top-ai-tool-hub-64mb.vercel.app",
      "http://localhost:3000",
      "https://www.topaitoolshub.com",
      "https://top-ai-tools-hub.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use("/api/Admin", adminRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/user", userRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Something went wrong",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

export default async function handler(req, res) {
  try {
    // Connect to database
    await connectDB();

    // Handle the request
    return app(req, res);
  } catch (error) {
    console.error("Handler error:", error);
    return res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
}
