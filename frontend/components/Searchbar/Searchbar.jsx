"use client";
import { useState } from "react";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";

export default function SearchComponent() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setHasSearched(true);

    try {
      const res = await fetch(
        `${
          process.env.NEXT_PUBLIC_API_URL
        }/api/tools/search?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setResults([]);
      setHasSearched(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="max-w-xl mx-auto md:w-[600px] px-4 relative">
      <div className="relative flex items-center bg-[#111827] border border-[#3B82F6] rounded-xl">
        <SearchIcon className="absolute left-4 text-gray-400" size={18} />

        <input
          type="text"
          placeholder="Search AI tools..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent text-[#F3F4F6] pl-11 pr-4 py-3 outline-none"
        />

        <button
          onClick={handleSearch}
          className="bg-[#3B82F6] text-[#F3F4F6] px-6 py-2 m-1 rounded-lg font-semibold"
        >
          Search
        </button>
      </div>

      <div className="relative w-full">
        {results.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 z-999 w-full max-h-[300px] overflow-y-auto bg-[#111827] border border-[#1F2937] rounded-xl shadow-2xl pr-1 scrollbar-thin scrollbar-thumb-gray-700">
            <div className="p-2 space-y-2">
              {results.map((tool) => (
                <Link
                  key={tool._id}
                  href={`/tools/${tool.slug}`}
                  className="block"
                  onClick={() => {
                    setResults([]);
                    setQuery("");
                  }}
                >
                  <div className="bg-[#1F2937]/50 border border-transparent rounded-lg p-3 hover:border-[#3B82F6] hover:bg-[#1F2937] transition-all">
                    <h3 className="text-[#F3F4F6] font-medium">
                      {tool.tool_name}
                    </h3>
                    <p className="text-[#9CA3AF] text-xs line-clamp-1">
                      {tool.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {hasSearched && query.trim() !== "" && results.length === 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 z-999 bg-[#111827] border border-[#1F2937] rounded-xl p-4 text-center text-[#9CA3AF] shadow-xl">
            No tools found
          </div>
        )}
      </div>
    </div>
  );
}
