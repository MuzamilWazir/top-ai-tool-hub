import React from "react";
import { Zap, MoveRight } from "lucide-react";
import Card01 from "@/components/Card/Card01";
import SpotlightCard from "@/components/Card/SpotlightCard";

const SpotlightSection = () => {
  return (
    <div className="px-5 py-7">
      <div className="flex items-center mb-7">
        <div className="flex items-center">
          <Zap width={30} height={40} className="text-[#3B82F6]" />
          <h2 className=" text-2xl md:text-4xl font-bold ml-3">Spotlight</h2>
        </div>
      </div>
      <div>
        <SpotlightCard />
      </div>
    </div>
  );
};

export default SpotlightSection;
