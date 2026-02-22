import express from "express";
import { submitContactForm ,submittedMessages } from "../controllers/contact.controller.js";

const router = express.Router();

router.post("/submit", submitContactForm);
router.get("/messages", submittedMessages);

export default router;
