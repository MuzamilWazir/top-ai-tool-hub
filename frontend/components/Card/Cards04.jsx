import React from "react";
import Data from "../../Data/MostSaveAiData";
import Image from "next/image";
import { Bookmark, Star } from "lucide-react";

const Cards04 = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-5 py-7">
      {Data.map((item, key) => (
        <div
          key={key}
          className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-4 hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          <div className="flex items-center space-x-4">
            <div>
              <Image
                src={item.image}
                alt={item.name}
                width={48}
                height={48}
                className="bg-black rounded-lg p-1"
              />
            </div>

            <div className="flex-1">
              <div className="text-white text-lg font-semibold">
                {item.name}
              </div>
              <div className="text-gray-400 text-sm">{item.category}</div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center text-white text-sm">
                <Bookmark className="w-4 h-4 mr-1 text-[#3B82F6]" />
                {item.installs}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center text-yellow-400 text-sm font-medium">
                  <Star className="w-4 h-4" />
                  {item.rating}
                </div>
                <div className="px-3 py-0.5 text-xs font-semibold rounded-full bg-gray-700 text-white border border-gray-600">
                  {item.model}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards04;
