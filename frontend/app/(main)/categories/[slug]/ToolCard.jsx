"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Eye, Bookmark, SquareArrowOutUpRight } from "lucide-react";

const ToolCard = ({ item }) => {
  const isValidImageUrl = (url) => {
    if (!url) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <img
            src={item.logo_url}
            alt={item.tool_name}
            width={40}
            height={40}
            className="rounded-md object-cover bg-white p-1"
            onError={(e) => {
              e.target.src = "/05.png";
            }}
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-2 font-bold text-white">
              {item.tool_name.slice(0, 20)}
              <Image src="/tick.png" alt="Verified" width={20} height={20} />
            </div>
            <p className="text-gray-300 text-sm">{item.category}</p>
          </div>
        </div>
      </div>

      <p className="text-gray-300 text-sm mt-3 line-clamp-2">
        {item.description}
      </p>

      <div className="flex justify-between items-center mt-4 text-gray-300 text-sm">
        <span className="font-semibold">{item.pricing_model}</span>
        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-1">
            <Star className="text-yellow-400" size={18} />
            <span>{item.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye size={18} />
            <span>{item.reviews}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bookmark size={18} className="text-[#3B82F6]" />
            <span>{item.saves}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <Link
          href={`/tools/${item.slug}`}
          className="flex-1 text-center py-2 rounded-lg bg-[#3B82F6] text-black font-semibold hover:bg-blue-400 transition-colors"
        >
          View Details
        </Link>
        <button
          className="w-12 flex justify-center items-center rounded-lg border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-black transition-colors"
          onClick={() => window.open(item.website_url, "_blank")}
          aria-label="Visit website"
        >
          <SquareArrowOutUpRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ToolCard;
