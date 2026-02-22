import React, { useState } from "react";

const ReviewAndSubmitForm = ({
  Tool_Name,
  Category,
  Description,
  Pricing_Model,
  Website_URL,
  Logo_URL,
  Your_Name,
  Your_Email,
  Company_Name,
  Additional_Information,
  isAgreed,
  UpdateFields,
}) => {
  return (
    <div>
      <div className="flex justify-center items-center flex-col mb-10">
        <h2 className="text-xl font-bold">Review & Submit</h2>
        <p className="text-sm text-[#9CA3AF] font-semibold">
          Confirm your submission
        </p>
      </div>
      <div className="space-y-8 max-w-4xl mx-auto w-full border-2 my-3 border-[#9CA3AF] p-5 rounded-3xl hover:border-[#3B82F6]">
        <div className="border-[#5d6168] py-3 px-10 rounded-3xl border-2">
          <h1 className="text-2xl font-bold my-1">Review Your Submission</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div>
              <label className="block text-sm font-semibold text-[#9CA3AF] mb-2">
                Tool Name:
              </label>
              <p className="text-white font-medium  rounded-lg">
                {Tool_Name || "Not provided"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#9CA3AF] mb-2">
                Category:
              </label>
              <p className="text-white font-medium  rounded-lg">
                {Category || "Not provided"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#9CA3AF] mb-2">
                Pricing Model:
              </label>
              <p className="text-white font-medium  rounded-lg">
                {Pricing_Model || "Not provided"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#9CA3AF] mb-2">
                Website:
              </label>
              <p className="text-white font-medium  rounded-lg break-all">
                {Website_URL || "Not provided"}
              </p>
            </div>
          </div>

          <div className="my-6">
            <label className="block text-sm font-semibold text-[#9CA3AF] mb-2">
              Description:
            </label>
            <p className="text-white p-4 rounded-lg whitespace-pre-line">
              {Description || "Not provided"}
            </p>
          </div>
          <div className="hidden">
            {Logo_URL || ""}
            {Your_Name || ""}
            {Your_Email || ""}
            {Company_Name || ""}
            {Additional_Information || ""}
          </div>
        </div>

        <div className="border-[#5d6168] py-6 px-10 rounded-3xl border-2 my-3 space-y-2">
          <h5 className="text-xl font-bold">Selected Plan: Free Listing</h5>
          <h1 className="text-2xl font-bold">Free</h1>
          <p className="text-sm text-gray-300">
            Your tool will be listed within 30 days at no cost.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4  rounded-lg">
          <input
            id="terms-checkbox"
            type="checkbox"
            checked={isAgreed || false}
            onChange={(e) => UpdateFields({ isAgreed: e.target.checked })}
            className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-600 focus:ring-2"
            required
          />
          <label
            htmlFor="terms-checkbox"
            className="select-none text-sm font-medium text-gray-300 cursor-pointer"
          >
            I agree to the terms and conditions and privacy policy.{" "}
            <span className="text-red-500">*</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ReviewAndSubmitForm;
