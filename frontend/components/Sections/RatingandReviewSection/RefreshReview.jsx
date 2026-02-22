"use client";
import React, { useState } from "react";
import Review from "@/components/Sections/RatingandReviewSection/Review";
import ShowReview from "@/components/Sections/RatingandReviewSection/ShowReview";
import { MessageSquare } from "lucide-react";

function RefreshReview({ toolData }) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-6">
      {/* Reviews Section */}
      <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 hover:border-[#3B82F6]/30 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
            <MessageSquare className="w-5 h-5 text-[#3B82F6]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Reviews & Ratings</h2>
            <p className="text-sm text-[#9CA3AF]">
              Share your experience with {toolData.tool_name}
            </p>
          </div>
        </div>

        {/* Review Form */}
        <Review
          data={toolData}
          onReviewAdded={() => setRefreshKey((prev) => prev + 1)}
        />
      </div>

      {/* Show Reviews */}
      <ShowReview toolId={toolData._id} refreshKey={refreshKey} />
    </div>
  );
}

export default RefreshReview;