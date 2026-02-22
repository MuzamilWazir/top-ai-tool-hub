import express from "express";
import {
  register,
  login,
  GetAllUser,
  DeleteUser,
  ResetPassword,
  RequestLink,
} from "../controllers/user.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import User from "../models/user.model.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/getUsers", GetAllUser);

router.delete("/deleteUser/:id", DeleteUser);

router.get("/profile", authenticate, (req, res) => {
  res.json({ user: req.user });
});



// ROUTE 1: Request Reset Link
router.post("/auth/forgot-password", RequestLink);
// ROUTE 2: Reset Password
router.post("/auth/reset-password/:token", ResetPassword);

export default router;
