import { Star, Eye, Bookmark, Award, ExternalLink } from "lucide-react";
import React from "react";
import Image from "next/image";
import ShareButton from "../Share/ShareButton";

const getVisitUrl = (websiteUrl) => {
  try {
    const url = new URL(websiteUrl);
    url.searchParams.set("utm_source", "topaitoolhub.com");
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("ref", "topaitoolhub.com");
    return url.toString();
  } catch (e) {
    const separator = websiteUrl.includes("?") ? "&" : "?";
    return `${websiteUrl}${separator}utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com`;
  }
};

const ToolsDetail = ({ data }) => {
  return (
    <div className="w-full">
      {/* Main Tool Card */}
      <div className="relative">
        {/* Gradient background glow */}
        <div className="absolute inset-0 bg-linear-to-r from-[#3B82F6]/10 to-transparent rounded-2xl blur-3xl" />

        <div className="relative bg-linear-to-br from-[#3B82F6]/10 to-transparent  border border-[#1F2937] rounded-2xl p-6 sm:p-8">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
            {/* Left: Logo + Title */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 w-full">
              {/* Logo - Shows first and centered on mobile */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#111827] border border-[#1F2937] flex items-center justify-center shrink-0 p-2">
                <img
                  src={data.logo_url}
                  alt={data.tool_name || "Tool Logo"}
                  className="w-full h-full rounded-lg object-cover"
                />
              </div>

              {/* Title & Category - Shows below logo on mobile, centered */}
              <div className="flex-1 w-full text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
                    {data.tool_name}
                  </h1>
                  <Image
                    src="/tick.png"
                    alt="Verified"
                    width={24}
                    height={24}
                    className="w-6 h-6 mt-1 shrink-0"
                  />
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-4 flex-wrap">
                  <span className="px-3 py-1.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg text-[#3B82F6] text-sm font-medium">
                    {data.category}
                  </span>
                  {data.featured && (
                    <span className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-400 text-sm font-semibold flex items-center gap-1.5">
                      <Award className="w-4 h-4" />
                      Featured
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex gap-3 w-full lg:w-auto lg:shrink-0">
              <a
                href={getVisitUrl(data.website_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-initial flex items-center justify-center gap-2 bg-[#111827] hover:bg-[#3B82F6]/10 border border-[#1F2937] hover:border-[#3B82F6] rounded-xl px-6 py-3 font-semibold text-white transition-all duration-200"
              >
                Visit Website
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Stats Section */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-[#1F2937]">
            {/* Pricing Model */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0A0E1A] border border-[#1F2937] rounded-lg">
              <span className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">
                Pricing
              </span>
              <span className="text-sm font-bold text-green-400">
                {data.pricing_model}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0A0E1A] border border-[#1F2937] rounded-lg">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-bold text-white">
                {data.rating}
              </span>
              <span className="text-xs text-[#9CA3AF]">Rating</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0A0E1A] border border-[#1F2937] rounded-lg">
              <Eye className="w-5 h-5 text-[#3B82F6]" />
              <span className="text-sm font-bold text-white">
                {data.reviews || 0}
              </span>
              <span className="text-xs text-[#9CA3AF]">Views</span>
            </div>

            {/* Saves */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0A0E1A] border border-[#1F2937] rounded-lg">
              <Bookmark className="w-5 h-5 text-[#3B82F6]" />
              <span className="text-sm font-bold text-white">
                {data.saves || 0}
              </span>
              <span className="text-xs text-[#9CA3AF]">Saves</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolsDetail;