"use client";
import React from "react";
import { MoveRight } from "lucide-react";
import Swiper from "./Swiper";
import Link from 'next/link'

function SwiperSection() {
  return (
    <div className="overflow-hidden bg-[#0A0E1A] p-4 md:p-8 w-full z-0">
      <div className="flex justify-between mx-2 mb-2 items-center text-[#F3F4F6]">
        <h2 className="text-xl md:text-2xl font-bold">Just Listed</h2>
        <Link href="/browser"> <div className="flex gap-1 items-center text-[#3B82F6] hover:text-[#60A5FA] cursor-pointer transition-colors">
          <p className="text-sm md:text-base font-semibold"> Browse All</p>
          <MoveRight size={20} />
        </div>
        </Link>
       
      </div>

      <Swiper />
    </div>
  );
}

export default SwiperSection;
