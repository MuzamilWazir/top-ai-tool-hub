"use client";
import { useEffect, useState } from "react";
import { Star, User } from "lucide-react";

const ToolReviews = ({ toolId, refreshKey }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!toolId) return;

    const fetchReviews = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/toolreviews/${toolId}`
        );

        if (!res.ok) throw new Error("Failed to fetch reviews");

        const data = await res.json();
        setReviews(data.data || []);
      } catch (error) {
        console.error("Fetch reviews error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [toolId, refreshKey]);

  if (loading) {
    return (
      <div className="mt-8">
        <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#3B82F6]"></div>
          <p className="text-[#9CA3AF] mt-4">Loading reviews...</p>
        </div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="mt-8">
        <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-8 text-center">
          <div className="w-16 h-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-[#3B82F6]" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No reviews yet</h3>
          <p className="text-[#9CA3AF]">
            Be the first to review this tool and help others make informed decisions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">User Reviews</h2>
        <p className="text-[#9CA3AF]">
          {reviews.length} {reviews.length === 1 ? "review" : "reviews"} from our community
        </p>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review._id}
            className="bg-[#111827] border border-[#1F2937] rounded-xl p-6 hover:border-[#3B82F6]/30 transition-all duration-200"
          >
            {/* User Info & Rating */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-10 h-10 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-[#3B82F6]" />
                </div>
                
                {/* Name & Date */}
                <div>
                  <h4 className="text-white font-medium">
                    {review.username || "Anonymous"}
                  </h4>
                  <p className="text-xs text-[#9CA3AF]">
                    {new Date(review.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      review.rating >= star
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-[#1F2937]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Review Comment */}
            {review.comment && (
              <p className="text-[#9CA3AF] leading-relaxed">
                {review.comment}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolReviews;