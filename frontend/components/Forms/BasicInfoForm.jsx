import React from "react";

const BasicInfoForm = ({
  Tool_Name,
  Category,
  Description,
  Pricing_Model,
  UpdateFields,
}) => {
  return (
    <div className="">
      <div className="flex justify-center items-center flex-col mb-10">
        <h2 className="text-xl font-bold">Basic Information</h2>
        <p className=" text-sm text-[#9CA3AF] font-semibold">
          Tell us about your tool
        </p>
      </div>
      <div className="space-y-8 max-w-4xl mx-auto w-full  border-2 my-3 border-[#9CA3AF] p-10 rounded-3xl hover:border-[#3B82F6] ">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Tool Name <span className="text-red-500">*</span>
            </label>
            <input
              onChange={(e) => UpdateFields({ Tool_Name: e.target.value })}
              value={Tool_Name}
              type="text"
              placeholder="Women Clothing"
              className="{w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200}"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Category <span className="text-red-500">*</span>
            </label>
            <div className="relative z-10 ">
              <select
                onChange={(e) => UpdateFields({ Category: e.target.value })}
                value={Category}
                placeholder="A/B Testing"
                className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                       appearance-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent 
                       focus:outline-none cursor-pointer transition-all duration-200 "
                required
              >
                <option className="bg-[#111827] text-[#F3F4F6]">
                  A/B Testing
                </option>
                <option className="bg-[#111827] text-[#F3F4F6]">
                  Content Creation
                </option>
                <option className="bg-[#111827] text-[#F3F4F6]">
                  Image Generation
                </option>
                <option className="bg-[#111827] text-[#F3F4F6]">
                  Video Editing
                </option>
                <option className="bg-[#111827] text-[#F3F4F6]">
                  Productivity
                </option>
                <option className="bg-[#111827] text-[#F3F4F6]">
                  Other Category
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
                <svg
                  className="h-5 w-5 text-[#9CA3AF]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            onChange={(e) => UpdateFields({ Description: e.target.value })}
            value={Description}
            rows={5}
            placeholder="Describe what your AI tool does and its key features..."
            className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6]
                   placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent
                   focus:outline-none resize-none transition-all duration-200"
            required
          />
          <p className="text-xs text-[#9CA3AF] mt-2">
            Provide a clear and compelling description to attract users
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
            Pricing Model <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              onChange={(e) => UpdateFields({ Pricing_Model: e.target.value })}
              value={Pricing_Model}
              placeholder=" Select pricing model"
              className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     appearance-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent 
                     focus:outline-none cursor-pointer transition-all duration-200"
              required
            >
              <option value="" disabled className="bg-[#111827] text-[#9CA3AF]">
                Select pricing model
              </option>
              <option className="bg-[#111827] text-[#F3F4F6]">Free</option>
              <option className="bg-[#111827] text-[#F3F4F6]">Freemium</option>
              <option className="bg-[#111827] text-[#F3F4F6]">Paid</option>
              <option className="bg-[#111827] text-[#F3F4F6]">
                Subscription
              </option>
              <option className="bg-[#111827] text-[#F3F4F6]">
                One-time Purchase
              </option>
              <option className="bg-[#111827] text-[#F3F4F6]">
                Contact for pricing
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4">
              <svg
                className="h-5 w-5 text-[#9CA3AF]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#9CA3AF] mt-2">
            Choose the pricing model that best fits your tool
          </p>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoForm;
