import { MoveRight, Eye } from "lucide-react";
import React from "react";
import CardMostView from "@/components/Card/CardMostView";
import Link from "next/link";

const MostView = async () => {
  let data = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/tools/mostviewtools`
    );
    if (res.ok) {
      const response = await res.json();
      data = response.data || [];
    }
  } catch (error) {
    console.error("Failed to fetch most view tools:", error);
  }
  return (
    <div>
      {" "}
      <div className="flex justify-between mx-2 my-3">
        <div className="flex  justify-center items-center mx-4">
          <Eye className="text-cyan-600" />
          <h2 className="text-xl md:text-4xl font-bold mx-3">
            Most View AI Tools
          </h2>
        </div>
        <Link href="/browser">
          <div className="flex items-center gap-1 text-[#3B82F6] cursor-pointer">
            <p className="md:text-xl text-sm ">Browse All</p>
            <MoveRight />
          </div>
        </Link>
      </div>
      <div>
        <div>
          <CardMostView Data={data} />
        </div>
      </div>
    </div>
  );
};

export default MostView;
