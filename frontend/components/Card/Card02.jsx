import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { categories } from "@/Data/CatagoriesData";
import Link from "next/link";

const Card02 = () => {
  return (
    <div className="px-5 py-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.slice(0, 6).map((item, key) => (
          <Link key={key} href={`/categories/${item.id}`}>
            <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <item.icon
                    src="/05.png"
                    alt=""
                    width={10}
                    height={10}
                    className="rounded-md w-10 h-10 border-2 p-2 border-[#3B82F6] text-emerald-600"
                  />
                  <div className="flex flex-col">
                    <h2 className="text-white font-semibold ">
                      {item.heading.slice(0, 20)}...
                    </h2>
                    <p className="text-gray-400 text-xs">{item.category}</p>
                  </div>
                </div>
                <span className="text-[#3B82F6] font-bold text-xs px-2 py-1 border border-[#3B82F6] rounded-full">
                  {item.status}
                </span>
              </div>

              <p className="text-gray-300 text-sm mt-3">
                {item.description.slice(0, 120)}...
              </p>

              <div className="flex justify-between items-center mt-4 text-gray-300">
                <span className="font-semibold">{item.tool_count}+ Tools</span>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400" width={18} height={18} />
                  <span>{item.rating}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Card02;
