import React from "react";

const DetailsAndLinksForm = ({
  Website_URL,
  Logo_URL,
  Your_Name,
  Your_Email,
  Company_Name,
  Additional_Information,
  UpdateFields,
}) => {
  return (
    <div className="">
      <div className="flex justify-center items-center flex-col mb-10">
        <h2 className="text-xl font-bold">Details & Links</h2>
        <p className=" text-sm text-[#9CA3AF] font-semibold">
          Provide URLs and additional info
        </p>
      </div>
      <div className="space-y-8 max-w-4xl mx-auto w-full  border-2 my-3 border-[#9CA3AF] p-10 rounded-3xl hover:border-[#3B82F6] ">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Website URL <span className="text-red-500">*</span>
            </label>
            <input
              onChange={(e) => UpdateFields({ Website_URL: e.target.value })}
              value={Website_URL}
              type="text"
              placeholder="https:www.Your-Url.com"
              className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Logo URL <span className="text-red-500">*</span>
            </label>
            <input
              onChange={(e) => UpdateFields({ Logo_URL: e.target.value })}
              value={Logo_URL}
              type="text"
              placeholder="https:www.Your-Url.com/log.png"
              className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200"
              required
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              onChange={(e) => UpdateFields({ Your_Name: e.target.value })}
              value={Your_Name}
              type="text"
              placeholder="John elia"
              className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
              Your Email <span className="text-red-500">*</span>
            </label>
            <input
              onChange={(e) => UpdateFields({ Your_Email: e.target.value })}
              value={Your_Email}
              type="text"
              placeholder="xyz@gmail.com"
              className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
            Company Name (Optional)
          </label>
          <input
            onChange={(e) => UpdateFields({ Company_Name: e.target.value })}
            value={Company_Name}
            type="text"
            placeholder="Your Company Inc."
            className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6] 
                     focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent focus:outline-none
                     placeholder:text-[#9CA3AF] transition-all duration-200"
          />
          <p className="text-xs text-[#9CA3AF] mt-2"></p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#F3F4F6] mb-3">
            Additional Information (Optional){" "}
          </label>
          <textarea
            onChange={(e) =>
              UpdateFields({ Additional_Information: e.target.value })
            }
            value={Additional_Information}
            rows={5}
            placeholder="Add any Additional information about your tool ..."
            className="w-full p-4 rounded-xl bg-[#111827] border border-[#374151] text-[#F3F4F6]
                   placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent
                   focus:outline-none resize-none transition-all duration-200"
          />
          <p className="text-xs text-[#9CA3AF] mt-2">
            Provide a clear and compelling description to attract users
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetailsAndLinksForm;
