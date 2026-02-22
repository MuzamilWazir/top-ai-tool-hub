"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Star,
  Eye,
  Bookmark,
  SquareArrowOutUpRight,
  Loader2,
  Filter,
  X,
  ChevronDown,
  Search,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "@/lib/features/BookMarkSlicer";

const Page = () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const handleBookmarkToggle = async (tool) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/bookmarks/bookmark/${tool._id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );
  };

  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);
  const [tools, setTools] = useState([]);
  const [filteredTools, setFilteredTools] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [totalTools, setTotalTools] = useState(0);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Predefined categories
  const allCategories = [
    "All",
    "Image Generation",
    "Developer Tools",
    "Productivity",
    "Music",
    "Health & Fitness",
    "Meditation",
    "Parenting",
    "SEO",
    "Marketing",
    "Email",
    "Writing",
    "Education",
 

  
  ];

  const allPricingModels = ["All", "Free", "Freemium", "Paid", "Trial"];

  const fetchTools = async (pageNum = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append("page", pageNum);
      params.append("limit", 9);

      if (selectedCategory && selectedCategory !== "All") {
        params.append("category", selectedCategory);
      }
      if (selectedPricing && selectedPricing !== "All") {
        params.append("pricing_model", selectedPricing);
      }
      if (minRating && Number(minRating) > 0) {
        params.append("minRating", minRating);
      }
      if (searchQuery && searchQuery.trim() !== "") {
        params.append("search", searchQuery.trim());
      }

      const url = `${process.env.NEXT_PUBLIC_API_URL}/api/tools/ActiveTools?${params.toString()}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        if (pageNum === 1) {
          setTools(data.data);
          setFilteredTools(data.data);
        } else {
          setTools((prev) => [...prev, ...data.data]);
          setFilteredTools((prev) => [...prev, ...data.data]);
        }

        setTotalPages(data.pagination?.pages || 0);
        setTotalTools(data.pagination?.total || 0);
        setCurrentPage(pageNum);
      }
    } catch (error) {
      console.error("Error fetching tools:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTools(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced fetch when filters/search change
  useEffect(() => {
    const t = setTimeout(() => {
      fetchTools(1);
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedPricing, minRating, searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedPricing("All");
    setMinRating(0);

    // Reset to first page and refetch all tools
    setCurrentPage(1);
    setTools([]);
    fetchTools(1);
  };

  const loadMore = () => {
    if (currentPage < totalPages && !loading) {
      fetchTools(currentPage + 1);
    }
  };

  const activeFiltersCount = [
    searchQuery !== "",
    selectedCategory !== "All",
    selectedPricing !== "All",
    minRating > 0,
  ].filter(Boolean).length;

  const hasMore = currentPage < totalPages && filteredTools.length > 0;

  const FilterSection = () => (
    <div className="relative mx-5 mb-8">
      {/* Glassmorphism Container */}
      <div className="relative bg-linear-to-br from-blue-950/40 via-blue-900/30 to-blue-800/20 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 shadow-2xl overflow-hidden">
        {/* Animated Background linear */}
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/5 via-cyan-600/5 to-blue-600/5 animate-linear-shift"></div>

        {/* Header */}
        <div className="relative flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-linear-to-br from-blue-500 to-cyan-600 rounded-lg shadow-lg">
              <SlidersHorizontal size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Smart Filters
                <Sparkles size={16} className="text-cyan-400 animate-pulse" />
              </h2>
              <p className="text-xs text-gray-400">
                {activeFiltersCount > 0
                  ? `${activeFiltersCount} active filter${activeFiltersCount > 1 ? "s" : ""}`
                  : "Refine your search"}
              </p>
            </div>
          </div>
        
        </div>

        {/* Filter Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {/* Category Filter */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-300">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
              Category
            </label>
            <div className="relative group">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full appearance-none bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all cursor-pointer hover:bg-white/10 hover:border-white/20 shadow-lg"
              >
                {allCategories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="bg-[#1E293B] text-white"
                  >
                    {category}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown
                  size={18}
                  className="text-gray-400 group-hover:text-blue-400 transition-colors"
                />
              </div>
              {selectedCategory !== "All" && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              )}
            </div>
          </div>

          {/* Pricing Model Filter */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-300">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
              Pricing Model
            </label>
            <div className="relative group">
              <select
                value={selectedPricing}
                onChange={(e) => setSelectedPricing(e.target.value)}
                className="w-full appearance-none bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all cursor-pointer hover:bg-white/10 hover:border-white/20 shadow-lg"
              >
                {allPricingModels.map((pricing) => (
                  <option
                    key={pricing}
                    value={pricing}
                    className="bg-[#1E293B] text-white"
                  >
                    {pricing}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown
                  size={18}
                  className="text-gray-400 group-hover:text-cyan-400 transition-colors"
                />
              </div>
              {selectedPricing !== "All" && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
              )}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-300">
              <div className="w-1.5 h-1.5 bg-sky-400 rounded-full"></div>
              Minimum Rating
            </label>
            <div className="relative group">
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full appearance-none bg-white/5 backdrop-blur-sm border border-white/10 text-white text-sm rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500/50 transition-all cursor-pointer hover:bg-white/10 hover:border-white/20 shadow-lg"
              >
                <option value={0} className="bg-[#1E293B] text-white">
                  All Ratings
                </option>
                <option value={1} className="bg-[#1E293B] text-white">
                  ⭐ 1+ Stars
                </option>
                <option value={2} className="bg-[#1E293B] text-white">
                  ⭐ 2+ Stars
                </option>
                <option value={3} className="bg-[#1E293B] text-white">
                  ⭐ 3+ Stars
                </option>
                <option value={4} className="bg-[#1E293B] text-white">
                  ⭐ 4+ Stars
                </option>
                <option value={5} className="bg-[#1E293B] text-white">
                  ⭐ 5 Stars
                </option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown
                  size={18}
                  className="text-gray-400 group-hover:text-sky-400 transition-colors"
                />
              </div>
              {minRating > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-sky-500 rounded-full animate-pulse"></div>
              )}
            </div>
          </div>
        </div>

        {/* Active Filters Tags */}
        {activeFiltersCount > 0 && (
          <div className="relative pt-5 border-t border-white/10">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Filter size={14} />
                Active Filters:
              </span>
              {searchQuery && (
                <span className="group inline-flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg hover:shadow-blue-500/50 transition-all">
                  <Search size={12} />"{searchQuery.slice(0, 20)}
                  {searchQuery.length > 20 ? "..." : ""}"
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="hover:bg-white/20 rounded-full p-1 transition-all"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
              {selectedCategory !== "All" && (
                <span className="group inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg hover:shadow-blue-600/50 transition-all">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  {selectedCategory}
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="hover:bg-white/20 rounded-full p-1 transition-all"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
              {selectedPricing !== "All" && (
                <span className="group inline-flex items-center gap-2 bg-linear-to-r from-cyan-500 to-cyan-600 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg hover:shadow-cyan-500/50 transition-all">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  {selectedPricing}
                  <button
                    type="button"
                    onClick={() => setSelectedPricing("All")}
                    className="hover:bg-white/20 rounded-full p-1 transition-all"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
              {minRating > 0 && (
                <span className="group inline-flex items-center gap-2 bg-linear-to-r from-sky-500 to-sky-600 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg hover:shadow-sky-500/50 transition-all">
                  ⭐ {minRating}+ Stars
                  <button
                    type="button"
                    onClick={() => setMinRating(0)}
                    className="hover:bg-white/20 rounded-full p-1 transition-all"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );

  const GridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-5">
      {filteredTools.map((item, key) => (
        <div
          key={key}
          className="relative bg-[#0A0E1A] h-55 border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <img
                src={item.logo_url}
                alt={item.tool_name}
                width={40}
                height={40}
                className="rounded-md object-cover bg-white"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-2 font-bold text-white">
                  {item.tool_name.slice(0, 20)}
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
                    (b) => b._id === item._id,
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
          <div className="flex gap-2 mt-4 absolute bottom-4 w-[90%]">
            <Link
              href={`/tools/${item.slug}`}
              className="flex-1 text-center py-2 rounded-lg bg-[#3B82F6] text-black font-semibold hover:bg-blue-400 transition-colors"
            >
              View Details
            </Link>
            <button
              className="w-12 flex justify-center items-center rounded-lg border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-black transition-colors"
              onClick={() => window.open(item.website_url, "_blank")}
            >
              <SquareArrowOutUpRight size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0E1A] ">
      <div className="flex items-center justify-center flex-col p-10">
        <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-3">
          Browse AI Tools
        </h1>
        <p className="text-gray-400 text-base mb-6">
          Discover {totalTools} AI tools across different categories
        </p>

        {/* Enhanced Search Bar */}
        <div className="w-full max-w-2xl px-5">
          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-30 blur-xl transition-all"></div>
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-400 transition-colors z-10"
                size={20}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI tools by name, category, or description..."
                className="w-full bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-2xl pl-14 pr-12 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all placeholder:text-gray-500 shadow-2xl hover:bg-white/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-all"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="md:hidden mx-5 mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-linear-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 hover:border-white/20 text-white rounded-2xl font-medium hover:bg-white/10 transition-all shadow-xl"
        >
          <Filter size={20} />
          {showFilters ? "Hide Filters" : "Show Filters"}
          {activeFiltersCount > 0 && (
            <span className="px-2.5 py-0.5 bg-blue-500 text-white text-xs font-bold rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter Section */}
      <div className={`${showFilters ? "block" : "hidden md:block"}`}>
        <FilterSection />
      </div>

      {/* Results Count */}
      {filteredTools.length > 0 && (
        <div className="mx-5 mb-6">
          <p className="text-gray-400 text-sm">
            Showing{" "}
            <span className="text-white font-semibold">
              {filteredTools.length}
            </span>{" "}
            of <span className="text-white font-semibold">{totalTools}</span>{" "}
            tools
            {activeFiltersCount > 0 && " (filtered)"}
          </p>
        </div>
      )}

      {/* Results */}
      {filteredTools.length === 0 ? (
        <div className="text-center py-20">
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
            <Search size={64} className="mx-auto text-blue-500/50 relative" />
          </div>
          <p className="text-white text-xl font-bold mb-2">No tools found</p>
          <p className="text-gray-400 text-sm mb-8">
            Try adjusting your search or filters to find what you're looking for
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-8 py-3 bg-linear-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-cyan-700 shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <GridView />
      )}

      {hasMore && (
        <div className="flex justify-center mt-10 mb-16">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="group flex items-center gap-3 px-8 py-3.5 bg-linear-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 hover:border-white/20 text-white rounded-2xl font-medium hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Loading more tools...
              </>
            ) : (
              <>
                Load More Tools
                <ChevronDown
                  size={20}
                  className="group-hover:translate-y-1 transition-transform"
                />
              </>
            )}
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes linear-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-linear-shift {
          background-size: 200% 200%;
          animation: linear-shift 15s ease infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Page;
