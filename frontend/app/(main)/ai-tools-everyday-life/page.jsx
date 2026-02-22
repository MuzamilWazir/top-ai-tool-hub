import Card05 from "@/components/Card/Card05";
import DotGrid from "@/components/Sections/HeroSection/DotGrid";
import React from "react";

function page() {
  return (
    <div className="">
      <div className="relative w-full  h-[830px] md:h-[550px]  overflow-hidden">
        <DotGrid
          className="absolute inset-0 z-0"
          dotSize={2}
          gap={15}
          baseColor="#111827"
          activeColor="#F3F4F6"
          proximity={60}
          shockRadius={50}
          shockStrength={5}
          resistance={750}
          returnDuration={1}
        />

        <div className="absolute  inset-0 z-10 flex items-center justify-center flex-col gap-5 p-4">
          <div className="h-auto w-auto max-w-xs">
            <h2 className="text-[#F3F4F6] text-center text-xs md:text-sm border-[#111827] bg-[#111827] border-2 rounded-full px-4 py-1 font-semibold">
              Practice AI Solutions
            </h2>
          </div>

          <h1 className="text-[#9CA3AF] text-3xl sm:text-5xl md:text-5xl font-extrabold max-w-3xl mx-auto text-center leading-tight">
            AI Tools for Everyday Life
          </h1>
          <p className="  text-[#9CA3AF] text-xs md:text-xl md:mx-60 text-center">
            Discover AI-powered solutions that enhance your daily routine, from
            cooking and fitness to home automation and personal finance.
          </p>
          <div className="flex text-xs md:text-sm">
            {" "}
            <div className="">Practical Use Cases</div>
            <div>Real-World Applications</div>{" "}
          </div>
          <div className="space-y-4   text-center grid md:grid-cols-3 grid-col-1  ">
            <div className="space-x-3 md:text-right ">
              <span className=" border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]  ">
                Music
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Health & Fitness
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Meditation
              </span>
            </div>
            <div className="space-x-4 ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Parenting
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                SEO
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Marketing
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Email
              </span>
            </div>
            <div className="space-x-3 md:text-left">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Software Engineering
              </span>

              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Speech Recognition
              </span>
            </div>
            <div className="space-x-3 md:text-right ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Developer Tools
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Analytics
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Global Nomad
              </span>
            </div>
            <div className="space-x-4 ">
              {" "}
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Legal
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Education
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Messaging
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Languages
              </span>
            </div>

            <div className="space-x-3 md:text-left ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Hiring{" "}
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Task Management
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Travel
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                API
              </span>
            </div>
            <div className="space-x-3 md:text-right ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Audio Generation
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Meetings
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Writing
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Pets
              </span>
            </div>
            <div className="space-x-4 ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Productivity
              </span>

              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Investing
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Web App
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                SaaS
              </span>
            </div>
            <div className="space-x-3 md:text-left ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Design Tools
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Customer Communication
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Fashion
              </span>
            </div>
            <div className="space-x-3 md:text-right ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Kids
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Photography{" "}
              </span>

              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Word Games
              </span>
            </div>
            <div className="space-x-3   md:text-left mx-3 ">
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Sales
              </span>
              <span className="border border-[#3B82F6] text-xs rounded-3xl p-2 bg-[#111827] text-[#F3F4F6]">
                Social Media
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-white my-10">
        <h2 className="text-3xl font-bold">Explore AI Use Cases</h2>
        <p className="text-xl">
          Find the perfect AI tools for your specific needs and lifestyle
        </p>
      </div>
      <div>
        <Card05 />
      </div>
    </div>
  );
}

export default page;
