import React from "react";
import DotGrid from "./DotGrid";
import { Search, ImagePlus } from "lucide-react";
import Searchbar from "@/components/Searchbar/Searchbar";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative w-full bg-[#0A0E1A] h-[430px] md:h-[420px] mt-10 ">
      <DotGrid
        className="absolute inset-0 z-0"
        dotSize={2}
        gap={15}
        baseColor="#111827"
        activeColor="#F3F4F6"
        proximity={60}
        shockRadius={50}
        shockStrength={5}
        resistance={750}
        returnDuration={1}
      />

      <div className="absolute inset-0 z-10 flex items-center justify-center flex-col gap-5 p-4">
        <div className="h-auto w-auto max-w-xs">
          <h6 className="text-[#F3F4F6] text-center text-xs md:text-sm border-[#111827] bg-[#111827] border-2 rounded-full px-4 py-1 font-semibold">
            Top AI TOOL HUB
          </h6>
        </div>

        <h1 className="text-[#9CA3AF] text-3xl sm:text-5xl md:text-6xl font-extrabold max-w-3xl mx-auto text-center leading-tight">
          Find Amazing AI For Your Everyday Life.
        </h1>

        <div>
          <Searchbar />
        </div>

        <div className="my-2 flex flex-wrap justify-center gap-3">
          <button className="bg-[#3B82F6] flex gap-2 items-center text-[#F3F4F6] hover:bg-[#60A5FA] hover:scale-105 transition-transform rounded-lg p-2 px-5">
            <ImagePlus size={20} /> Generate Image
          </button>
          <Link href="/SubmitTools">
            <button className="border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white hover:scale-105 transition-transform rounded-lg p-2 px-5">
              Submit AI Tools
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
