import React from "react";
import SmallSwiper from "@/components/Swiper/SmallSwiper";
import FeaturesTools from "@/components/Sections/FeaturesTools/FeaturesTools";
import ToolsDetail from "@/components/Card/ToolsDetail";
import { notFound } from "next/navigation";
import TrackView from "./TrackView";
import RefreshReview from "@/components/Sections/RatingandReviewSection/RefreshReview";
import EmbaddedCode from "@/components/EmbaddedCode/EmbaddedCode";
import SimilarTools from "@/components/SimilarTools/SimilarTools";
import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import { Share } from "next/font/google";
import ShareToolSection from "@/components/ShareToolSection/ShareToolSection";

const Detailpage = async ({ params }) => {
  const { slug } = await params;
  if (!slug) {
    notFound();
  }
  console.log("Fetching tool with slug:", slug);
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/tools/GetToolBySlug/${slug}`,
    );
    if (!res.ok) {
      notFound();
    }
    const result = await res.json();
    if (!result.data) {
      notFound();
    }
    const toolData = result.data;
    return (
      <div className="min-h-screen bg-[#0A0E1A] text-white ">
        <div className="my-3 px-2 py-2 sm:px-4 overflow-hidden">
          <SmallSwiper />
        </div>

        <TrackView toolId={toolData._id} />

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <ToolsDetail data={toolData} />
              {/* About Section */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 hover:border-[#3B82F6]/50 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
                    <Info className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    About {toolData.tool_name}
                  </h2>
                </div>
                <p className="text-[#9CA3AF] leading-relaxed">
                  {toolData.description}
                </p>
              </div>
              <div className="mt-12">
                <EmbaddedCode toolData={toolData} />
              </div>{" "}
              <div className="mt-12">
                <ShareToolSection toolData={toolData} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <FeaturesTools />
              </div>
            </div>
          </div>

          {/* Similar Tools Section */}
          <div className="mt-12">
            <SimilarTools toolData={toolData} />
          </div>

          {/* Reviews Section */}
          <div className="mt-12">
            <RefreshReview toolData={toolData} />
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching tool:", error);
    notFound();
  }
};

export default Detailpage;
