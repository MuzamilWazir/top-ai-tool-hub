"use client";
import React, { useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { pricingData } from "@/Data/PricingData";
import Link from "next/link";
import { useRouter } from "next/navigation";

function PricingSection() {
  const [showModal, setShowModal] = useState(false);
  const HandleClick = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setShowModal(true);
      return;
    }

    router.push("/SubmitTools/Form");
  };
  const router = useRouter();

  return (
    <div >
      {" "}
      <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-1 gap-9 relative ">
        {pricingData.map((plan, key) => (
          <div
            key={key}
            className="bg-[rgb(10,14,26)] h-130 border relative border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            <div className={`  my-10 mx-5  space-y-4`}>
              <div className="flex items-center justify-center flex-col gap-3">
                <plan.icon
                  className={`w-10 h-10 `}
                  style={{ color: plan.icon_color }}
                />{" "}
                <h2 className="text-xl font-bold ">{plan.name}</h2>
                {plan.most_popular ? (
                  <p className=" absolute  -top-4 mx-3 px-3 border-[#3B82F6] border rounded-full py-1 font-bold  bg-[#0A0E1A]">
                    Most Popular
                  </p>
                ) : (
                  ""
                )}
                <div className="price text-3xl font-bold">{plan.price}</div>
                <p className="tagline">{plan.tagline}</p>
              </div>

              <ul className="space-y-3 pl-11 ">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="">
                    {" "}
                    <FaCheck className="inline text-blue-500 mx-2" /> {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={HandleClick}
                className={` ${
                  plan.most_popular ? " bg-[#3B82F6] " : "bg-[#3B82F6] "
                }  absolute left-10 bottom-3 rounded-md w-80  md:m-3 px-6  py-2 font-semibold text-[#F3F4F6] hover:bg-[#60A5FA] transition-colors`}
              >
                {plan.button_text}
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-6 w-[90%] max-w-md shadow-xl">
            <h2 className="text-xl font-bold text-center mb-3">
              Authentication Required
            </h2>

            <p className="text-gray-300 text-center mb-6">
              You are not signed in. Please sign in first.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => router.push("/login")}
                className="bg-[#3B82F6] px-5 py-2 rounded-md font-semibold hover:bg-[#60A5FA]"
              >
                Sign In
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="border border-gray-500 px-5 py-2 rounded-md text-gray-300 hover:bg-[#3B82F6]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PricingSection;
