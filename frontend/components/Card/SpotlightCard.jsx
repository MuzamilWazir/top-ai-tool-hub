"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Eye, Bookmark, SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "@/lib/features/BookMarkSlicer";

const getVisitUrl = (websiteUrl) => {
  try {
    const url = new URL(websiteUrl);
    url.searchParams.set("utm_source", "topaitoolhub.com");
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("ref", "topaitoolhub.com");
    return url.toString();
  } catch (e) {
    const separator = websiteUrl && websiteUrl.includes("?") ? "&" : "?";
    return `${websiteUrl || ""}${separator}utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com`;
  }
};

const SpotlightCard = () => {
  const token = localStorage.getItem("token");
  const handleBookmarkToggle = async (tool) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/bookmarks/bookmark/${tool._id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
  };

  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);
  const [tools, setTools] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tools/ActiveTools`)
      .then((res) => res.json())
      .then((data) => {
        setTools(data.data || []);
      })
      .catch((err) => console.log(err));
  }, []);

  const GridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.slice(0, 9).map((item, key) => (
        <div
          key={key}
          className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          <div className="flex justify-between items-start">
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
                  {item.tool_name}
                  <Image
                    src="/tick.png"
                    alt="Verified"
                    width={20}
                    height={20}
                  />
                </div>
                <p className="text-gray-300 text-sm">{item.category}</p>
              </div>
            </div>
            <div>
              <button
                onClick={() => {
                  handleBookmarkToggle(item);
                  const isBookmarked = bookmarks.some(
                    (b) => b._id === item._id
                  );

                  if (isBookmarked) {
                    dispatch(removeBookmark(item._id));
                  } else {
                    dispatch(addBookmark(item));
                  }
                }}
              >
                <Bookmark
                  className={`cursor-pointer ${
                    bookmarks.some((b) => b._id === item._id)
                      ? "fill-[#3B82F6] text-[#3B82F6]"
                      : "text-[#3B82F6]"
                  }`}
                />
              </button>
            </div>
          </div>
          <p className="text-gray-300 text-sm mt-3 line-clamp-2">
            {item.description}
          </p>
          <div className="flex justify-between items-center mt-4 text-gray-300">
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
              onClick={() => window.open(getVisitUrl(item.website_url), "_blank")}
            >
              <SquareArrowOutUpRight size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <GridView />
    </div>
  );
};

export default SpotlightCard;
