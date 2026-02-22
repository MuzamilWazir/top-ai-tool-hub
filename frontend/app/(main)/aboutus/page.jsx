import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { Award, Heart, Target, Users } from "lucide-react";
import React from "react";
const toDo = [
  {
    id: 1,
    title: "Curate Quality Tools",
    description:
      "We carefully review and verify each AI tool to ensure quality, reliability, and value for our users.",
    icon: "quality_check",
  },
  {
    id: 2,
    title: "Provide Detailed Information",
    description:
      "Each listing includes comprehensive details about features, pricing, use cases, and user ratings.",
    icon: "info_details",
  },
  {
    id: 3,
    title: "Foster Community",
    description:
      "We build a community where AI enthusiasts can discover, share, and discuss the latest innovations.",
    icon: "community_group",
  },
  {
    id: 4,
    title: "Stay Current",
    description:
      "Our team continuously monitors the AI landscape to bring you the newest and most innovative tools.",
    icon: "latest_updates",
  },
];
const coreValues = [
  {
    id: 1,
    category: "Quality",
    title: "Quality Over Quantity",
    description:
      "We prioritize featuring high-quality, reliable AI tools that deliver real value to users.",
  },
  {
    id: 2,
    category: "Transparency",
    title: "Honest Reviews",
    description:
      "We provide unbiased, honest information about each tool, including both strengths and limitations.",
  },
  {
    id: 3,
    category: "Accessibility",
    title: "AI for Everyone",
    description:
      "We believe AI should be accessible to users of all technical backgrounds and experience levels.",
  },
  {
    id: 4,
    category: "Innovation",
    title: "Embracing the Future",
    description:
      "We're passionate about showcasing cutting-edge AI innovations that push the boundaries of what's possible.",
  },
];

const statistics = [
  {
    id: 1,
    value: "1300+",
    label: "AI Tools Listed",
    color: "text-orange-500",
  },
  {
    id: 2,
    value: "150K+",
    label: "Monthly Visitors",
    color: "text-blue-400",
  },
  {
    id: 3,
    value: "15+",
    label: "Categories",
    color: "text-emerald-400",
  },
  {
    id: 4,
    value: "100%",
    label: "User Satisfaction",
    color: "text-purple-500",
  },
];

function page() {
  return (
    <div className=" overflow-hidden">
      <div className="mt-10">
        <SmallSwiper />
      </div>

      <div className="md:max-w-4xl md:mx-auto mx-4 my-10">
        <div className="text-center my-7">
          <h1 className="md:text-4xl text-3xl font-bold ">About My AI Tool Hub</h1>
          <p className="md:mx-20 my-3 md:text-xl text-sm mx-8">
            Your trusted destination for discovering the best AI tools,
            automations, and innovations that are shaping the future.
          </p>
        </div>

        <div className="space-y-10">
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Target className="text-orange-400   size-7" />
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <div className="space-y-2">
              <p>
                At My AI Tool Hub, we believe that artificial intelligence
                should be accessible to everyone. Our mission is to democratize
                AI by providing a comprehensive, curated directory of the best
                AI tools available today.
              </p>
              <p>
                We help individuals, businesses, and organizations discover AI
                solutions that can transform their work, boost productivity, and
                unlock new possibilities. From content creation to data
                analysis, from design to automation we've got you covered.
              </p>
            </div>
          </div>

          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Users className="text-blue-400   size-7" />
              <h2 className="text-2xl font-bold">What We Do</h2>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-7">
              {toDo.map((Data, index) => (
                <div key={index}>
                  <h3 className="text-base font-bold my-1 ">{Data.title}</h3>
                  <p className="text-gray-400 text-sm">{Data.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Heart className="text-red-400   size-7" />
              <h2 className="text-2xl font-bold">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 ">
              {coreValues.map((Data, index) => (
                <div key={index} className="flex gap-4 my-1">
                  <div>
                    <h3 className="text-sm font-bold  rounded-full p-1 px-3 border border-gray-500">
                      {Data.category}
                    </h3>
                  </div>
                  <div>
                    <h3 className="text-base font-bold  ">{Data.title}</h3>
                    <p className="text-gray-400 text-sm">{Data.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Award className="text-purple-500   size-7" />
              <h2 className="text-2xl font-bold">By the Numbers</h2>
            </div>
            <div className="grid md:grid-cols-4 grid-cols-1 gap-3 my-2">
              {statistics.map((stat) => (
                <div key={stat.id} className="flex flex-col items-center">
                  <h3 className={`text-3xl font-bold ${stat.color}`}>
                    {stat.value}
                  </h3>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default page;
