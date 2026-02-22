"use client";
import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { Locate, Mail, MessageSquareIcon, Phone } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
function page() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.message) {
      toast.error("Please fill in required fields.");
      return;
    }

    setLoading(true);

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      console.log("Submitted data:", formData);
      toast.success("Message sent successfully!");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" overflow-hidden">
      <div className="mt-10">
        <SmallSwiper />
      </div>

      <div className="md:max-w-4xl md:mx-auto mx-5 my-10">
        <div className="text-center my-7">
          <h1 className="md:text-4xl text-3xl font-bold ">Contact Us</h1>
          <p className="md:mx-20 my-3 md:text-xl">
            Have a question, suggestion, or want to partner with us? We'd love
            to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex">
                <MessageSquareIcon className="size-6 text-orange-400 my-1" />
                <h3 className="ml-2 text-2xl font-bold">Send us a Message</h3>
              </div>

              <div className="flex gap-6 mx-3">
                <div>
                  <label htmlFor="firstName" className="font-bold text-sm">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="block text-sm p-2 w-40 border my-1 border-gray-400 rounded-md text-[#3B82F6] outline-none focus:ring-2 focus:ring-[#0c5bd9]"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="font-bold text-sm">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="block text-sm p-2 w-40 border my-1 border-gray-400 rounded-md text-[#3B82F6] outline-none focus:ring-2 focus:ring-[#0c5bd9]"
                  />
                </div>
              </div>

              <div className="mx-3">
                <label htmlFor="email" className="font-bold text-sm">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@gmail.com"
                  className="block text-sm p-2 w-full border my-1 border-gray-400 rounded-md text-[#3B82F6] outline-none focus:ring-2 focus:ring-[#0c5bd9]"
                />
              </div>

              <div className="mx-3">
                <label htmlFor="subject" className="font-bold text-sm">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="block text-sm p-2 w-full border my-1 border-gray-400 rounded-md text-[#3B82F6] outline-none focus:ring-2 focus:ring-[#0c5bd9]"
                />
              </div>

              <div className="mx-3">
                <label htmlFor="message" className="font-bold text-sm">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter your message here..."
                  className="block p-2 w-full border my-1 text-sm border-gray-400 rounded-md text-[#3B82F6] outline-none focus:ring-2 focus:ring-[#0c5bd9] resize-none"
                />
              </div>

              <div className="flex justify-center ">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 w-90 rounded-xl font-bold text-white
          bg-linear-to-r from-blue-500 via-blue-600 to-emerald-700
          hover:from-blue-600 hover:via-blue-700 hover:to-emerald-800
          transition-all duration-300 shadow-md hover:shadow-lg
          disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          </div>
          <div className="space-y-5">
            <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md  p-6">
              <div className="flex ">
                <Mail className="text-blue-400 my-1" />
                <p className="ml-2 text-2xl font-bold">Get in Touch</p>
              </div>

              <div className="flex items-center gap-5 my-3 ">
                <div>
                  {" "}
                  <Mail className="size-5" />
                </div>
                <div>
                  <h2 className="font-bold">Email</h2>
                  <p className="text-sm text-gray-400">Hello.Topaitool.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 my-3 ">
                <div>
                  {" "}
                  <Phone className="size-5" />
                </div>
                <div>
                  <h2 className="font-bold">Phone</h2>
                  <p className="text-sm text-gray-400">23984723894</p>
                </div>
              </div>

              <div className="flex items-center gap-5 my-3 ">
                <div>
                  {" "}
                  <Locate className="size-5" />
                </div>
                <div>
                  <h2 className="font-bold">Location</h2>
                  <p className="text-sm text-gray-400">Mexico</p>
                </div>
              </div>
            </div>
            <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md  p-6 space-y-2">
              <div className=" ">
                <p className=" text-2xl font-bold">Parnerships</p>
              </div>
              <p className="text-gray-400 text-sm">
                Interested in partnering with us? We're always looking for
                collaboration opportunities with AI tool creators, developers,
                and industry leaders.
              </p>
              <div className="flex items-center justify-center ">
                <button className="border text-sm border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-2  my-2">
                  Partnership Inquiries
                </button>
              </div>
            </div>
            <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md  p-6 ">
              <div className="flex ">
                <p className=" text-2xl font-bold">Support</p>
              </div>

              <p className="text-gray-400 text-sm">
                Need help with our platform? Check out our help center or reach
                out to our support team.
              </p>
              <div className="flex items-center justify-center ">
                <button className="border text-sm border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-2  my-2">
                  Visit Help Center
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
