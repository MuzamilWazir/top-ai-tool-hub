import React from "react";

const PlanForm01 = () => {
  return (
    <div className=" sm:w-full md:w-200  my-5 bg-[#0C0F1A] p-8 md:p-10 rounded-xl border border-[#2A2F45] shadow-[0_0_40px_-5px_rgba(140,96,255,0.35)]">
      <h2 className="text-xl font-medium text-white mb-6">
        Tell us about your tool
      </h2>

      <form className="space-y-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tool Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              defaultValue="Women Clothing"
              className="w-full p-3 rounded-lg bg-[#1A1E2D] text-white focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              defaultValue="A/B Testing"
              className="w-full p-3 rounded-lg bg-[#1A1E2D] text-white appearance-none focus:ring-2 focus:ring-[#8B5CF6] cursor-pointer"
              required
            >
              <option className="bg-[#1A1E2D] text-white">A/B Testing</option>
              <option className="bg-[#1A1E2D] text-white">
                Other Category
              </option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="4"
            placeholder="Describe what your AI tool does and its key features..."
            className="w-full p-3 rounded-lg bg-[#1A1E2D] text-white placeholder-gray-400 focus:ring-2 focus:ring-[#8B5CF6] resize-none focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Pricing Model <span className="text-red-500">*</span>
          </label>
          <select
            defaultValue=""
            className="w-full p-3 rounded-lg bg-[#1A1E2D] text-white appearance-none focus:ring-2 focus:ring-[#8B5CF6] cursor-pointer"
            required
          >
            <option value="" disabled className="bg-[#1A1E2D] text-gray-300">
              Select pricing model
            </option>
            <option className="bg-[#1A1E2D] text-white">Free</option>
            <option className="bg-[#1A1E2D] text-white">Freemium</option>
            <option className="bg-[#1A1E2D] text-white">Paid</option>
            <option className="bg-[#1A1E2D] text-white">
              Contact for pricing
            </option>
          </select>
        </div>

        <div className="flex justify-between items-center pt-4">
          <button
            type="button"
            className="flex items-center gap-1 text-gray-400 text-sm font-medium hover:text-white transition-colors duration-300"
          >
            ← Previous
          </button>

          <button
            type="submit"
            className="px-6 py-2 rounded-lg text-white font-medium text-sm transition-all duration-300 bg-linear-to-r from-[#6D6AFF] to-[#A855F7] shadow-[0_0_20px_4px_rgba(138,92,246,0.45)] hover:shadow-[0_0_25px_6px_rgba(138,92,246,0.6)]  border-[#8B5CF6]"
          >
            Next →
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlanForm01;
