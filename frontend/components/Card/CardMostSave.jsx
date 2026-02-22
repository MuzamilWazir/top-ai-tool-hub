import React from "react";
import { Bookmark, Eye, Star } from "lucide-react";

const CardMostSave = ({ Data }) => {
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
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-5 py-7">
      {Data.slice(0, 9).map((item, key) => (
        <div
          key={key}
          className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-4 hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          <div className="flex items-center space-x-4">
            <div>
              <img
                src={
                  isValidImageUrl(item.logo_url) ? item.logo_url : item.logo_url
                }
                alt={item.tool_name}
                width={40}
                height={40}
                className="rounded-md object-cover p-1 bg-white"
              />
            </div>

            <div className="flex-1">
              <div className="text-white text-lg font-semibold">
                {item.tool_name.slice(0, 15)}
              </div>
              <div className="text-gray-400 text-sm">{item.category}</div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center text-white text-sm">
                <Bookmark className="w-4 h-4 mr-1 text-[#3B82F6]" />
                {item.saves}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-sm font-medium text-yellow-300">
                  <Star className="w-4 h-4 " />
                  {item.rating}
                </div>
                <div className="px-3 py-0.5 text-xs font-semibold rounded-full bg-gray-700 text-white border border-gray-600">
                  {item.pricing_model}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardMostSave;
