"use client";
import React from "react";
import Image from "next/image";
import { Bookmark, Star, Eye } from "lucide-react";
import { SquareArrowOutUpRight } from "lucide-react";
import { CardData01 } from "@/Data/CardData";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "@/lib/features/BookMarkSlicer";

const Card01 = () => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CardData01.map((item, key) => (
          <div
            key={key}
            className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <Image
                  src="/05.png"
                  alt=""
                  width={40}
                  height={40}
                  className="rounded-md"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 font-bold text-white">
                    {item.name}
                    <Image src="/tick.png" alt="" width={20} height={20} />
                  </div>
                  <p className="text-gray-300 text-sm">{item.category}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  const isBookmarked = bookmarks.some((b) => b.id === item.id);

                  if (isBookmarked) {
                    dispatch(removeBookmark(item.id));
                  } else {
                    dispatch(addBookmark(item));
                  }
                }}
              >
                <Bookmark
                  className={`cursor-pointer ${
                    bookmarks.some((b) => b.id === item.id)
                      ? "fill-[#3B82F6] text-[#3B82F6]"
                      : "text-[#3B82F6]"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {item.featured && (
                <span className="border border-[#3B82F6] text-[#3B82F6] px-2 py-1 rounded-full text-xs">
                  Featured
                </span>
              )}
              {item.Forsales && (
                <span className="border border-yellow-400 text-yellow-400 px-2 py-1 rounded-full text-xs">
                  For Sales
                </span>
              )}
            </div>

            <p className="text-gray-300 text-sm mt-3">{item.description}</p>

            <div className="flex justify-between items-center mt-4 text-gray-300">
              <span className="font-semibold">{item.pricing_model}</span>
              <div className="flex gap-3 items-center">
                <div className="flex items-center gap-1">
                  <Star className="text-yellow-400" width={18} height={18} />
                  <span>{item.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye width={18} height={18} />
                  <span>{item.reviews}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Bookmark width={18} height={18} className="text-[#3B82F6]" />
                  <span>{item.saves}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Link
                href={`/tools/${item.slug}`}
                className="flex-1 text-center py-2 rounded-lg bg-[#3B82F6] text-black font-semibold hover:bg-blue-400 transition-colors duration-300"
              >
                {" "}
                <button>View Details</button>
              </Link>

              <button className="w-12 flex justify-center items-center rounded-lg border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-black transition-colors duration-300">
                <SquareArrowOutUpRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card01;
