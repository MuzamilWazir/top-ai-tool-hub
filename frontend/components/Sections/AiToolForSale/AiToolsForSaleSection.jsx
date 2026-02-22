import React from "react";
import { Tag, Bookmark, Star, Eye } from "lucide-react";
import { SquareArrowOutUpRight, MoveRight } from "lucide-react";
import Image from "next/image";

const apps = [
  {
    name: "Recrootiq AI",
    category: "Hiring",
    type: "SaaS",
    description:
      "Recrootiq is an AI-powered SaaS platform that revolutionizes the hiring process by conducting live video interviews with an...",
    pricing_model: "Sale Price: $599",
    featured: true,
    Forsales: true,
    rating: 4.6,
    reviews: 131,
    saves: 206,
  },
  {
    name: "Frederick AI",
    category: "SaaS",
    type: "AI Team",
    description:
      "Imagine having a dedicated AI team driving your startup's success. Meet Nova, Ewe, Leo, and Frederick—your AI-powers...",
    pricing_model: "Sale Price: $350",
    featured: false,
    Forsales: true,
    rating: 4.8,
    reviews: 470,
    saves: 2,
  },
  {
    name: "Pakora AI",
    category: "Productivity",
    type: "Personal Assistant",
    description:
      "Pakora AI is your personal assistant that transforms your raw meeting notes into valuable insights. It transcribes your audio...",
    pricing_model: "Sale Price: $350",
    featured: false,
    Forsales: true,
    rating: 3.9,
    reviews: 1188,
    saves: 40,
  },
];

const AiToolsForSaleSection = () => {
  return (
    <div className="px-5 py-7">
      <div className="flex md:justify-between flex-col md:flex-row items-center mb-7">
        <div className="flex gap-1 items-center">
          <Tag width={30} height={40} className="text-[#3B82F6]" />
          <h2 className="text-xl  md:text-4xl font-bold text-white">
            Best AI Tools for Everyday Life
          </h2>
        </div>
        <div className="flex items-center gap-2 text-[#3B82F6] cursor-pointer">
          <p>Browse All</p>
          <MoveRight width={18} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((item, key) => (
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
                  className="rounded-md bg-[#EFECE3] p-1"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 font-bold text-white">
                    {item.name}
                    <Image src="/tick.png" alt="" width={20} height={20} />
                  </div>
                  <p className="text-gray-400 text-sm">{item.category}</p>
                </div>
              </div>
              <Bookmark className="text-[#3B82F6] hover:text-white cursor-pointer" />
            </div>

            <div className="flex gap-2 mt-3">
              {item.featured && (
                <span className="border border-[#3B82F6] text-[#3B82F6] rounded-full px-2 py-1 text-xs font-semibold">
                  Featured
                </span>
              )}
              {item.Forsales && (
                <span className="border border-yellow-400 text-yellow-400 rounded-full px-2 py-1 text-xs font-semibold">
                  For Sale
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
                  <Bookmark className="text-[#3B82F6]" width={18} height={18} />
                  <span>{item.saves}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 rounded-lg bg-[#3B82F6] text-black font-semibold hover:bg-blue-400 transition-colors duration-300">
                View Details
              </button>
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

export default AiToolsForSaleSection;
