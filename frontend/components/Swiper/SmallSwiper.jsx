"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const SmallSwiper = () => {
  const [Data, setData] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tools/ActiveTools`)
      .then((res) => res.json())
      .then((data) => {
        setData(data.data);
      });
  }, []);
  return (
    <div>
      <motion.div
        className="flex gap-4 md:gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease: "linear",
        }}
      >
        {Data.map((items, index) => (
          <Link href={`/tools/${items.slug}`} key={index}>
            <div
              className="flex items-center bg-[#111827] border border-[#3B82F6] rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300 hover:scale-[1.02] min-w-[200px] md:min-w-[250px] p-2"
              key={index}
            >
              <div className="flex justify-center items-center rounded-md bg-[#F3F4F6] border-2 border-[#3B82F6] w-8 h-8 md:w-8 md:h-8 shrink-0 mr-2">
                <img
                  src={items.logo_url}
                  alt={items.tool_name}
                  width={20}
                  height={20}
                  className="rounded-md w-6 h-6  object-cover bg-white "
                  onError={(e) => {
                    e.target.src = "/05.png";
                  }}
                />
              </div>

              <div className="flex flex-col text-[#F3F4F6] overflow-hidden">
                <h5 className="font-bold text-sm truncate">
                  {items.tool_name.slice(0, 15)}
                </h5>
                <p className="text-xs text-[#9CA3AF] truncate">
                  {items.description.slice(0, 30)}...
                </p>
              </div>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

export default SmallSwiper;
