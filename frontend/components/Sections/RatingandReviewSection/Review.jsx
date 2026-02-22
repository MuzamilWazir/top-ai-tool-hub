"use client";
import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const Review = ({ data, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [finalAverage, setFinalAverage] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const now = Date.now() / 1000;
        if (decoded.exp && decoded.exp < now) {
          localStorage.removeItem("token");
          setUser(null);
        } else {
          setUser(decoded);
        }
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        setUser(null);
      }
    }
  }, []);

  const handleRating = async (selectedRating) => {
    if (isSubmitted || !selectedRating) return;

    if (!user) {
      setShowModal(true);
      return;
    }
    const toolRatingFromBackend = data?.rating || 0;
    const calculatedAverage = (
      (toolRatingFromBackend + selectedRating) /
      2
    ).toFixed(1);

    setRating(selectedRating);
    setFinalAverage(calculatedAverage);
    setIsSubmitted(true);

    const payload = {
      toolId: data?._id,
      userId: user?.id || user?._id,
      username: user?.username,
      rating: selectedRating,
      comment: comment,
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/toolreviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Server Error:", errorData);
        throw new Error("Failed");
      }

      toast.success("Review submitted successfully");
      onReviewAdded();
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
      setIsSubmitted(false);
    }
  };
  
  const router = useRouter();
  
  return (
    <>
      <div className="space-y-5">
        {/* Rating Stars */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            {isSubmitted ? "Your Rating" : "Rate this tool"}
          </label>
          <div
            className={`flex gap-2 ${
              isSubmitted ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={isSubmitted}
                className={`transition-transform ${
                  !isSubmitted ? "hover:scale-110" : ""
                }`}
                onClick={() => setRating(star)}
                onMouseEnter={() => !isSubmitted && setHover(star)}
                onMouseLeave={() => !isSubmitted && setHover(0)}
              >
                <Star
                  className={`w-7 h-7 transition-colors ${
                    (hover || rating) >= star
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-[#374151]"
                  }`}
                />
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-2 text-sm font-semibold text-white">
                {rating}.0
              </span>
            )}
          </div>
        </div>

        {/* Comment Section */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            Your Review
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={isSubmitted}
            placeholder="Share your experience with this tool..."
            className={`w-full bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 text-[#E5E7EB] placeholder-[#6B7280] outline-none transition-all resize-none
              ${
                isSubmitted
                  ? "opacity-50 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-[#3B82F6] focus:border-[#3B82F6]"
              }
            `}
            rows="4"
          />
        </div>

        {/* Submit Button */}
        {!isSubmitted && (
          <button
            onClick={() => handleRating(rating)}
            disabled={!rating}
            className={`w-full py-3 rounded-xl font-semibold transition-all ${
              rating
                ? "bg-linear-to-r from-[#3B82F6] to-[#2563eb] hover:from-[#2563eb] hover:to-[#1d4ed8] text-white shadow-lg shadow-[#3B82F6]/25"
                : "bg-[#1F2937] text-[#6B7280] cursor-not-allowed"
            }`}
          >
            Submit Review
          </button>
        )}

        {isSubmitted && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <p className="text-sm font-semibold text-green-400 text-center">
              ✓ Thank you for your review!
            </p>
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#111827] border border-[#3B82F6]/50 rounded-2xl p-6 w-[90%] max-w-md shadow-2xl">
            <h2 className="text-xl font-bold text-white text-center mb-3">
              Authentication Required
            </h2>

            <p className="text-[#9CA3AF] text-center mb-6">
              You need to be signed in to leave a review. Please sign in or create an account.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => router.push("/login")}
                className="flex-1 bg-linear-to-r from-[#3B82F6] to-[#2563eb] hover:from-[#2563eb] hover:to-[#1d4ed8] px-5 py-2.5 rounded-lg font-semibold text-white transition-all shadow-lg shadow-[#3B82F6]/25"
              >
                Sign In
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-[#1F2937] px-5 py-2.5 rounded-lg text-[#9CA3AF] hover:border-[#3B82F6] hover:text-white transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Review;