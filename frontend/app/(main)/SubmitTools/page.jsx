"use client";
import SmallSwiper from "@/components/Swiper/SmallSwiper";
import React, { useEffect } from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuShield } from "react-icons/lu";
import { IoTimeOutline } from "react-icons/io5";
import { featuresData, keyMetrics } from "@/Data/featuresData";
import AnalyticsChart from "@/components/Charts/AnalyticsChart";
import { useRouter } from "next/navigation";

import PricingSection from "@/components/Sections/PricingSection";

const page = () => {
  const router = useRouter();

  useEffect(() => {
   // const token = localStorage.getItem("token");
    //if (!token) router.replace("/login");
  }, []);

  return (
    <div className="overflow-hidden bg-[#0A0E1A] p-4 md:p-8 w-full">
      <div className="">
        <SmallSwiper />
      </div>
      <div className="my-20 mx-10 md:mx-60">
        <div className="flex justify-center items-center flex-col gap-6 text-center text-white">
          <h1 className=" text-4xl md:text-5xl font-bold  ">
            Get Your AI Tool Discovered
          </h1>
          <p className="rext-sm md:text-xl text-[#9CA3AF]">
            Join thousands of AI tools in our directory and reach users actively
            searching for solutions like yours.
          </p>

          <div className="space-x-5 text-[#9CA3AF]">
            <span className="space-x-4 block md:inline">
              <FaArrowTrendUp className=" mx-2 inline" />
              150K+ Monthly Visitors
            </span>
            <span className="">
              {" "}
              <LuShield className="  mx-2  inline" />
              Trusted Platform
            </span>
            <span className="">
              <IoTimeOutline className="inline mx-2" />
              Fast Approval
            </span>
          </div>
        </div>
      </div>

      <div>
        <PricingSection />
      </div>

      <div className="my-10">
        <div className="flex justify-center  items-center">
          <h1 className="font-bold text-4xl">Why Choose Featured Listings?</h1>
        </div>
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
          <div className="my-4">
            <div className=" border border-gray-600 hover:border-[#3B82F6] p-6 rounded-lg text-white">
              {" "}
              <h1 className="text-2xl font-bold">
                The Founder's Advantage
              </h1>{" "}
              <p className="text-sm  my-3 ">
                In today's competitive AI landscape, visibility is everything.
                Featured listings give founders and developers the edge needed
                to stand out in a crowded market.
              </p>
              {featuresData.map((data, key) => (
                <div key={key} className="my-4 ">
                  <div className="flex items-center  gap-2 ">
                    {" "}
                    <data.icon
                      className=" flex justify-center items-center "
                      size={20}
                    />{" "}
                    <h3 className="text-xl font-bold ">{data.title}</h3>
                  </div>
                  <p className="my-2">{data.description}</p>
                </div>
              ))}
            </div>
            <div className="my-4 border border-gray-600 hover:border-[#3B82F6] p-9 rounded-lg text-white shadow-2xl">
              <h2 className="text-2xl font-bold">
                What Our Featured Partners Say
              </h2>
              <div className=" border-l-6 border-[#3B82F6]  ">
                <p className="px-5 italic my-2 ">
                  "Our featured listing generated over 2,000 new users in the
                  first month alone. The ROI was incredible compared to other
                  marketing channels we tried."
                </p>
                <p className="px-5 text-gray-400">
                  — Alex Chen, Founder of AI Writer Pro
                </p>
              </div>
            </div>
          </div>

          <div className=" my-4 border border-gray-600 hover:border-[#3B82F6] p-12  md:h-171 rounded-lg text-white shadow-2xl">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-bold text-2xl">Massive Traffic Growth</h2>
                <p>160K+ monthly visitors actively searching for AI tools</p>
              </div>{" "}
              <p className="border border-gray-300 md:text-sm  rounded-3xl  md:rounded-full text-xs p-2 hover:border-[#3B82F6] shadow-2xl">
                +28% Growth
              </p>
            </div>
            <div>
              <AnalyticsChart />
            </div>

            <div className="my-1">
              <div className="grid grid-cols-2 gap-2 ">
                {keyMetrics.map((metric, index) => (
                  <div
                    key={index}
                    className=" p-4 border-2 rounded-lg "
                    style={{
                      borderColor: metric.trendColor,
                    }}
                  >
                    <h3
                      className={`font-bold md:text-2xl text-xl  `}
                      style={{
                        color: metric.trendColor,
                      }}
                    >
                      {metric.value}
                    </h3>
                    <p className="text-gray-400 md:text-sm text-xs">
                      {metric.type}
                    </p>
                    <p
                      className=" md:text-sm  text-xs"
                      style={{
                        color: metric.trendColor,
                      }}
                    >
                      {metric.trend}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center border  border-gray-600 hover:border-[#3B82F6] my-2 rounded-lg p-4 text-white shadow-2xl">
                <div>
                  {" "}
                  <h3 className="md:text-xl text-sm font-bold">
                    Your tool could be seen by
                  </h3>
                  <h2 className=" md:text-2xl text-xl font-bold text-[#3B82F6]">
                    13,000+ users/month
                  </h2>
                  <p className="text-sm">with a featured listing</p>
                </div>
                <div className="md:text-4xl md:mr-10  text-2xl">🚀</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
