import React from "react";
import { MoveRight, Sparkles } from "lucide-react";
import Card02 from "../../Card/Card02";
import Link from "next/link";

const BestAiToolsSection = () => {
  return (
    <div className=" py-7">
      <div className="flex md:justify-between justify-center flex-col md:flex-row items-center mb-1">
        <div className="flex items-center  ">
          <Sparkles className="text-green-400" width={30} height={40} />{" "}
          <h2 className=" text-2xl md:text-4xl font-bold md:ml-3">
            Best AI Tools for Everyday Life
          </h2>
        </div>
        <Link
          href="/categories"
          className="flex items-center gap-1 text-[#3B82F6] cursor-pointer"
        >
          <p>Browse All</p>
          <MoveRight />
        </Link>
      </div>
      <div>
        <Card02 />
      </div>
    </div>
  );
};

export default BestAiToolsSection;
