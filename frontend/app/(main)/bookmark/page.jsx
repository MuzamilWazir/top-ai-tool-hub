"use client";
import SmallSwiper from "@/components/Swiper/SmallSwiper";
import {
  Bookmark,
  Dot,
  Heart,
  Trash2,
  SquareArrowOutUpRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeBookmark, clearBookmarks } from "@/lib/features/BookMarkSlicer";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
const Page = () => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);
  const [view, setView] = useState("bookmark");
  const [tools, setTools] = useState([]);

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

  const handleClearAll = async () => {
    try {
      const clearPromises = bookmarks.map((item) =>
        fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/bookmarks/bookmark/${item._id}`,
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
      );

      await Promise.all(clearPromises);
    } catch (error) {
      console.error("Failed to clear bookmarks from database", error);
      alert("Something went wrong while clearing bookmarks.");
    }
  };
  useEffect(() => {
    const fetchTools = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("You must be logged in to view your tools.");
        return;
      }

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tools/UserTools`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch tools.");
        }

        const data = await res.json();
        setTools(data.data || []);
      } catch (err) {
        console.error(err, "Something Went Wrong");
      }
    };

    fetchTools();
  }, []);

  const hasBookmarks = bookmarks.length > 0;

  const isValidImageUrl = (url) => {
    if (!url) return false;
    try {
      const parsedUrl = new URL(url);
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".webp",
        ".svg",
      ];
      return imageExtensions.some((ext) =>
        parsedUrl.pathname.toLowerCase().endsWith(ext)
      );
    } catch {
      return url.startsWith("/");
    }
  };
  const Bookmarkview = () => (
    <div>
      {hasBookmarks && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => {
              dispatch(clearBookmarks());
              handleClearAll();
            }}
            className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-md text-white text-sm font-semibold"
          >
            <Trash2 size={16} />
            Clear All Bookmarks
          </button>
        </div>
      )}

      {!hasBookmarks ? (
        <div className="flex flex-col justify-center items-center my-10">
          <div className="space-y-3 border-[#3B82F6] border rounded-md flex flex-col justify-center items-center p-10">
            <Heart className="w-10 h-10 text-[#3B82F6]" />
            <h2 className="text-2xl font-bold text-white">No Bookmarks yet</h2>
            <p className="text-[#9CA3AF] my-4 text-center">
              Start exploring AI tools and bookmark your favourites to see them
              here
            </p>
            <Link href="/">
              <button className="bg-[#0A0E1A] rounded-md px-4 py-2 border-[#3B82F6] border font-semibold text-[#F3F4F6] text-sm">
                Discover AI Tools
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {bookmarks.map((item) => (
            <div
              key={item._id}
              className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      isValidImageUrl(item.logo_url)
                        ? item.logo_url
                        : item.logo_url
                    }
                    alt={item.tool_name}
                    width={40}
                    height={40}
                    className="rounded-md object-cover bg-white p-1"
                    onError={(e) => {
                      e.target.src = "/05.png";
                    }}
                  />
                  <div>
                    <h3 className="font-bold text-white">{item.tool_name}</h3>
                    <p className="text-gray-400 text-sm">{item.category}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    dispatch(removeBookmark(item._id));
                    handleBookmarkToggle(item);
                  }}
                >
                  <Bookmark className="fill-[#3B82F6] text-[#3B82F6]" />
                </button>
              </div>

              <p className="text-gray-300 text-sm mt-3">
                {item.description.slice(0, 120)}...
              </p>

              <div className="mt-4">
                <Link
                  href={`/tools/${item.slug}`}
                  className="block text-center py-2 rounded-lg bg-[#3B82F6] text-black font-semibold"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const SubmitTools = () => (
    <div>
      {tools.length === 0 ? (
        <div className="flex flex-col justify-center items-center my-10">
          <div className="space-y-3 border-[#3B82F6] border rounded-md flex flex-col justify-center items-center p-10">
            <Heart className="w-10 h-10 text-[#3B82F6]" />
            <h2 className="text-2xl font-bold text-white">
              No Tool Submitted Yet
            </h2>
            <p className="text-[#9CA3AF] my-4 text-center">
              Start exploring AI tools and Add Tools your favourites to see them
              here
            </p>
            <Link href="/">
              <button className="bg-[#0A0E1A] rounded-md px-4 py-2 border-[#3B82F6] border font-semibold text-[#F3F4F6] text-sm">
                Discover AI Tools
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="my-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((item, key) => (
              <div
                key={key}
                className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
              >
                <span className="flex items-center gap-2 border bg-[#3B82F6] border-[#3B82F6] text-black font-bold text-xs rounded-full w-20 px-1 mb-1">
                  {item.status === "Active" && (
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  )}

                  {item.status === "Pending" && (
                    <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                  )}

                  {item.status === "Rejected" && (
                    <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  )}
                  {item.status}
                </span>

                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        isValidImageUrl(item.logo_url)
                          ? item.logo_url
                          : "/tool.png"
                      }
                      alt={item.tool_name}
                      width={40}
                      height={40}
                      className="rounded-md object-cover bg-white"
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
                </div>
                <p className="text-gray-300 text-sm mt-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex justify-between items-center mt-4 text-gray-300">
                  <span className="font-semibold">{item.pricing_model}</span>
                  <div className="flex items-center text-sm text-gray-400">
                    {" "}
                    Submitted : {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link
                    href={`${item.website_url}`}
                    className="flex-1 text-center py-2 rounded-lg hover:bg-[#3B82F6] text-white  hover:text-black border-[#3B82F6] border font-semibold transition-colors"
                  >
                    Visit Website
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="overflow-hidden bg-[#0A0E1A] p-4 md:p-8 w-full min-h-screen">
      <SmallSwiper />

      <div className="my-10">
        <div className="flex justify-center items-center gap-7">
          <Bookmark className="w-12 h-12 text-[#3B82F6]" />

          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-white">Your Collection</h1>

            <div className="text-gray-300">
              <span>
                <span>{bookmarks.length}</span> bookmarked
              </span>
              <Dot className="inline h-10" />
              <span>
                <span>{tools.length}</span> Submitted
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center mt-6">
          <button
            onClick={() => setView("bookmark")}
            className={` ${
              view == "bookmark" ? "bg-[#3B82F6]" : "border border-[#3B82F6]"
            }  rounded-md mx-1 px-4 py-2 font-semibold text-[#F3F4F6] text-sm`}
          >
            Bookmarked Tools <span>({bookmarks.length})</span>
          </button>

          <button
            onClick={() => setView("SubmitTools")}
            className={` ${
              view == "SubmitTools" ? "bg-[#3B82F6]" : "border border-[#3B82F6]"
            }  rounded-md mx-1 px-4 py-2 font-semibold text-[#F3F4F6] text-sm`}
          >
            My Submission <span>({tools.length})</span>
          </button>
        </div>
        {view == "bookmark" ? <Bookmarkview /> : <SubmitTools />}
      </div>
    </div>
  );
};

export default Page;
