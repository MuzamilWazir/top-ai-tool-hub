import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/Data/CatagoriesData";

const Card05 = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 md:mx-10 mx-5 my-10">
      {categories.map((item, key) => (
        <div
          className="group relative bg-[#111827] border border-[#1F2937] rounded-xl p-6 space-y-4 
      hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] 
      transition-all duration-300 overflow-hidden"
          key={key}
        >
          <div className="absolute inset-0 bg-linear-to-br from-[#3B82F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-block bg-[#1F2937] border border-[#3B82F6] rounded-full text-xs px-4 py-1.5 text-[#3B82F6] font-semibold uppercase tracking-wide">
              {item.category}
            </span>

            <div className="mt-4 space-y-2">
              <h2 className="text-xl font-bold text-[#F3F4F6] group-hover:text-[#60A5FA] transition-colors">
                {item.heading}
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {item.description.slice(0, 150)}...
              </p>
            </div>

            <div className="mt-4 bg-[#0A0E1A] rounded-lg p-3 border border-[#1F2937]">
              <h3 className="text-sm font-semibold text-[#F3F4F6] mb-1.5">
                Key Features:
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                {item.key_features[0].slice(0, 100)}...
              </p>
            </div>

            <div className="h-px bg-linear-to-r from-transparent via-[#3B82F6]/30 to-transparent my-5" />

            <Link href={`/catagories/${item.id}`} className="block">
              <button
                className="w-full flex items-center justify-center gap-2 font-semibold py-3 px-4 
          bg-[#0A0E1A] border border-[#3B82F6] rounded-lg text-[#3B82F6] 
          hover:bg-[#3B82F6] hover:text-[#F3F4F6] hover:scale-[1.02] 
          transition-all duration-300 group/btn"
              >
                <span>Explore Tools</span>
                <ArrowRight
                  size={18}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card05;
