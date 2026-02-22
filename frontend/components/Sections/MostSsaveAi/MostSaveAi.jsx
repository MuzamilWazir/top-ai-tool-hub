import React from "react";
import { Bookmark, MoveRight } from "lucide-react";
import CardMostSave from "@/components/Card/CardMostSave";
import Link from "next/link";
const MostSaveAi = async () => {
  let data = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/bookmarks/most-save-tools`
    );
    if (res.ok) {
      const response = await res.json();
      data = response.data || [];
    }
  } catch (error) {
    console.error("Failed to fetch most save tools:", error);
  }
  return (
    <div className=" py-7">
      <div className="flex justify-between items-center mb-7 mx-3">
        <div className="flex items-center">
          <Bookmark width={30} height={40} className="text-blue-700" />{" "}
          <h2 className="md:text-4xl font-bold ml-3 text-2xl">
            Most Saved AI Tools
          </h2>
        </div>
        <Link
          href="/browser"
          className="flex items-center gap-1 text-[#3B82F6] cursor-pointer"
        >
          <p className=" text-sm md:text-xl ">Browse All</p>
          <MoveRight />
        </Link>
      </div>
      <div>
        <CardMostSave Data={data} />
      </div>
    </div>
  );
};

export default MostSaveAi;
