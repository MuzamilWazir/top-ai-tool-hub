import React from "react";
import { BrickWall, MoveRight, Spotlight } from "lucide-react";
import Card03 from "../../Card/Card03";
import SpotlightCard from "@/components/Card/SpotlightCard";

const AllAiTools = () => {
  return (
    <div className="">
      <div className="flex justify-between mx-6 my-7">
        <div className="flex  justify-center items-center">
          <BrickWall className="text-amber-800"/>

          <h2 className=" text-2xl md:text-4xl font-bold my-2 mx-3">
            All AI Tools
          </h2>
        </div>

        <div className="flex items-center gap-1 text-[#3B82F6] cursor-pointer ">
          <p>Browse All</p>
          <MoveRight />
        </div>
      </div>

      <div className="mx-4 md:mx-7  my-10">
       <SpotlightCard/>
      </div>
    </div>
  );
};

export default AllAiTools;
