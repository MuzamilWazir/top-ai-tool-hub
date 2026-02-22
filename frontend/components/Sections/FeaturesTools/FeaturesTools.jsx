import React from "react";
import Image from "next/image";
import { Bookmark, Star, ExternalLink, TrendingUp } from "lucide-react";
import Link from "next/link";

const FeaturesTools = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/tools/featured`,
    {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const featuredData = await res.json();
  const Data = featuredData.data || [];
  console.log("Fetched featured tools data:", Data);

  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
          <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Featured Tools</h2>
      </div>
      <p className="text-sm text-[#9CA3AF] mb-6">
        Discover top-rated AI tools handpicked for you
      </p>

      <div className="space-y-4">
        {Data.map((item, key) => (
          <Link href={`/tools/${item.slug}`} key={key}>
            <div className="bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 hover:border-[#3B82F6] hover:shadow-lg hover:shadow-[#3B82F6]/10 transition-all group my-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="shrink-0">
                  <img
                    src={item.logo_url}
                    alt={item.tool_name}
                    width={48}
                    height={48}
                    className="rounded-lg bg-white p-1.5 object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-base font-semibold group-hover:text-[#60A5FA] transition-colors line-clamp-1 mb-1">
                    {item.tool_name}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm">{item.category}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#3B82F6] shrink-0 mt-1" />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#1F2937]">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-yellow-400 text-sm font-medium">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    <span>{item.rating || 4.0}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#9CA3AF] text-sm">
                    <Bookmark className="w-4 h-4" />
                    <span>{item.Bookmarks || 0}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6]">
                  {item.pricing_model}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FeaturesTools;