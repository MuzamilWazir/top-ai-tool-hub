import express from "express";
import Subscriber from "../models/subscriber.js";
import sendMail from "../utils/mailer.js";

const router = express.Router();

router.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  try {
    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.json({ message: "Already subscribed" });
    }

    await Subscriber.create({ email });

    await sendMail(
      email,
      "🎉 Welcome to Our Newsletter!",
      `Congratulations!

You have successfully subscribed to our newsletter.

You’ll now receive the latest updates, tools, and insights directly in your inbox.

Thank you for joining us!
–Top ai Tool Hub Team`
    );

    res.json({ message: "Subscription successful" });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already subscribed" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
