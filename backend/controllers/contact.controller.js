import Contact from "../models/message.js";

const submitContactForm = async (req, res) => {
  try {
    const { firstName, lastName, email, subject, message } = req.body;

    if (!firstName || !email || !message) {
      return res.status(400).json({ message: "Required fields are missing." });
    }

    const contact = new Contact({
      firstName,
      lastName,
      email,
      subject,
      message,
    });

    await contact.save();

    res.status(201).json({ message: "Message sent successfully!", contact });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const submittedMessages = async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.status(200).json({ data: messages });
};
export { submitContactForm, submittedMessages };
