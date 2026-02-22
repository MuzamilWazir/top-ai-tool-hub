import React from "react";
import { IoTimeOutline } from "react-icons/io5";
import { AiFillThunderbolt } from "react-icons/ai";
import { FaCheck } from "react-icons/fa6";
import { pricingData } from "@/Data/PricingData";
import Link from "next/link";

const ShortPricingSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-4 md:mx-10 my-8 max-w-7xl lg:mx-auto">
      {pricingData.map((plan, key) => (
        <div
          key={key}
          className="bg-bg-dark-secondary border border-[#3B82F6] rounded-xl p-6 relative 
                     hover:scale-[1.03] hover:shadow-2xl hover:shadow-[#3B82F6]/40 
                     transition-all duration-300 flex flex-col"
        >
          <div className="flex flex-col items-center text-center space-y-4 mb-8">
            <plan.icon
              className="w-10 h-10"
              style={{ color: plan.icon_color }}
            />
            <h2 className="text-xl font-bold text-text-light">{plan.name}</h2>
            {plan.most_popular ? (
              <p className="absolute right-5 -top-4 px-4 py-1 border bg-[#3B82F6] border-[#3B82F6] rounded-full font-bold bg-bg-dark-[#3B82F6] text-text-light text-sm shadow-md">
                Most Popular
              </p>
            ) : (
              ""
            )}
            <div className="text-4xl font-extrabold text-text-light">
              {plan.price}
            </div>
            <p className="text-text-light-secondary">{plan.tagline}</p>
          </div>

          <ul className="space-y-3 grow mb-16 px-4">
            {plan.features.map((feature, featureIndex) => (
              <li
                key={featureIndex}
                className="text-text-light-secondary flex items-start"
              >
                <FaCheck className="shrink-0 w-4 h-4 text-blue-500 mr-3 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Link href="" className="mt-auto w-full">
            <button
              className={`w-[calc(100%-2rem)] mx-4 py-3 font-semibold text-text-light rounded-lg 
                ${
                  plan.most_popular
                    ? "bg-[#3B82F6] hover:bg-blue-600"
                    : "bg-[#3B82F6] hover:bg-blue-600"
                } 
                transition-colors text-base`}
            >
              {plan.button_text}
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ShortPricingSection;
