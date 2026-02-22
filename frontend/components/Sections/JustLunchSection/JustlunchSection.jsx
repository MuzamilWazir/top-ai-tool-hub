import React from "react";
import { MoveRight, Rocket } from "lucide-react";
import Card03 from "../../Card/Card03";

function JustlunchSection() {
  return (
    <div className=" py-7">
      <div className="flex justify-between items-center md:mb-7 mb-2">
        <div className="flex items-center mx-4">
          <Rocket
            width={30}
            height={40}
            className="fill-red-400 text-red-500 "
          />{" "}
          <h2 className="text-2xl   md:text-4xl font-bold ">Just Lunch</h2>
        </div>
      </div>
      <div>
        <Card03 />
      </div>
    </div>
  );
}

export default JustlunchSection;
