"use client";
import React, { useState } from "react";
import { Mail, Sparkles } from "lucide-react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [msg, setMsg] = useState("");

  const subscribe = async () => {
    if (!email) return;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/newsletter/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setMsg(data.message);
    setShowModal(true);
  };
  return (
    <div className="flex flex-col justify-center items-center bg-[#0A0E1A] py-16 px-4">
      <div className="max-w-3xl w-full bg-[#1A2332] border-2 border-[#3B82F6] rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <div className="flex flex-col justify-center items-center gap-5">
          <div className="rounded-full bg-[#0A0E1A] border-4 border-[#3B82F6] p-4 flex items-center justify-center animate-bounce">
            <Mail className="text-[#3B82F6] w-6 h-6" />
          </div>

          <div className="flex items-center gap-3 text-center">
            <Sparkles className="text-[#3B82F6] w-6 h-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Stay Ahead of AI Innovation
            </h2>
            <Sparkles className="text-[#3B82F6] w-6 h-6 animate-pulse" />
          </div>

          <p className="text-gray-300 text-center text-sm md:text-base">
            Get the latest AI tools, exclusive insights, and weekly updates
            delivered straight to your inbox. Join thousands of AI enthusiasts
            and professionals.
          </p>

          <div className="relative w-full max-w-md mt-5">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3B82F6]" />
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email Address"
              className="w-full border border-[#3B82F6] rounded-full pl-12 pr-4 py-3 text-sm bg-[#0A0E1A] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] transition-all duration-300"
            />
          </div>

          <button
            onClick={subscribe}
            className="mt-4 w-full max-w-md bg-[#3B82F6] hover:bg-[#60A5FA] text-black font-bold py-3 rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Subscribe to Newsletter
          </button>

          <p className="text-gray-400 text-xs text-center mt-2">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-6 w-[90%] max-w-md shadow-xl">
            <h3 className="text-xl font-bold text-center mb-3">
                {msg==='Server error' ? "" : "Congratulations!"}
            </h3>

            <p className="text-gray-300 text-center mb-6">{msg}</p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="border border-gray-500 px-5 py-2 rounded-md text-gray-300 hover:bg-[#3B82F6]"
              >
                close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsLetter;
