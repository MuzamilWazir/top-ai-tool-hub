import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { Eye, Heart, Lock, Shield, Target, UserCheck } from "lucide-react";
import React from "react";
const privacyData = [
  {
    id: 1,
    category: "Personal Information",
    items: [
      {
        label: "Email address",
        detail: "(when you subscribe to our newsletter)",
      },
      {
        label: "Name and contact information",
        detail: "(when you submit a tool or contact us)",
      },
      { label: "User preferences and bookmarks", detail: "" },
    ],
  },
  {
    id: 2,
    category: "Usage Information",
    items: [
      { label: "Pages visited and time spent on our site", detail: "" },
      { label: "Search queries and tool interactions", detail: "" },
      { label: "Device information and browser type", detail: "" },
      { label: "IP address and location data", detail: "" },
    ],
  },
  {
    id: 3,
    category: "Cookies and Tracking",
    items: [
      { label: "Essential cookies for site functionality", detail: "" },
      { label: "Analytics cookies to improve our service", detail: "" },
      { label: "Preference cookies to remember your settings", detail: "" },
    ],
  },
];

const howWeUseData = [
  {
    id: 1,
    purpose: "Service Maintenance",
    description: "To provide and maintain our service",
  },
  {
    id: 2,
    purpose: "Communication",
    description: "To send you newsletters and updates (with your consent)",
  },
  {
    id: 3,
    purpose: "UX Improvements",
    description: "To improve our website and user experience",
  },
  {
    id: 4,
    purpose: "Customer Support",
    description: "To respond to your inquiries and provide customer support",
  },
  {
    id: 5,
    purpose: "Analytics",
    description: "To analyze usage patterns and optimize our content",
  },
];

const privacyRights = [
  {
    id: 1,
    title: "Right to access your data",
  },
  {
    id: 2,
    title: "Right to rectify inaccurate data",
  },
  {
    id: 3,
    title: "Right to erase your data",
  },
  {
    id: 4,
    title: "Right to restrict processing",
  },
  {
    id: 5,
    title: "Right to data portability",
  },
  {
    id: 6,
    title: "Right to object to processing",
  },
];
const page = () => {
  return (
    <div className=" overflow-hidden">
      <div className="mt-10">
        <SmallSwiper />
      </div>

      <div className="md:max-w-4xl md:mx-auto mx-5 my-10">
        <div className="text-center my-7">
          <h1 className="md:text-4xl text-3xl font-bold ">Privacy Policy</h1>
          <p className="md:mx-20 my-3 md:text-xl">
            Your privacy is important to us. This policy explains how we
            collect, use, and protect your information.
          </p>
        </div>

        <div className="space-y-10">
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Shield className="text-green-400   size-7" />
              <h2 className="text-2xl font-bold">Overview</h2>
            </div>
            <div className="space-y-2">
              <p>
                At My AI Tool Hub, we are committed to protecting your privacy
                and ensuring the security of your personal information. This
                Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you visit our website or use our
                services.
              </p>
            </div>
          </div>{" "}
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Eye className="text-red-400   size-7" />
              <h2 className="text-2xl font-bold">Information We Collect</h2>
            </div>
            <div className="grid grid-cols-1 gap-1 ">
              {privacyData.map((Data, index) => (
                <div key={index} className=" gap-4 my-1">
                  <div>
                    <h3 className="text-base font-bold ">{Data.category}</h3>

                    {Data.items.map((Data, index) => (
                      <li
                        className="text-gray-400 text-sm mx-4 my-1"
                        key={index}
                      >
                        {Data.label}
                        {Data.detail}{" "}
                      </li>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <UserCheck className="text-blue-400   size-7" />
              <h2 className="text-2xl font-bold">
                How We Use Your Information
              </h2>
            </div>
            <div className="grid  grid-cols-1 ">
              {howWeUseData.map((Data, index) => (
                <div key={index}>
                  <li className="text-gray-400 text-sm mx-4 my-1">
                    {Data.description}
                  </li>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Lock className="text-red-400   size-7" />
              <h2 className="text-2xl font-bold">
                Data Protection & Security
              </h2>{" "}
            </div>
            <p className="text-gray-400 text-sm my-1">
              We implement appropriate technical and organizational security
              measures to protect your personal information against unauthorized
              access, alteration, disclosure, or destruction.
            </p>

            <div className="grid  grid-cols-1 ">
              {howWeUseData.map((Data, index) => (
                <div key={index}>
                  <li className="text-gray-400 text-sm mx-4 my-1">
                    {Data.description}
                  </li>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className=" gap-1">
              <h2 className="text-2xl font-bold">Your Rights</h2>
              <p className="text-gray-400 my-2">
                Under applicable data protection laws, you have the following
                rights:
              </p>
            </div>
            <div className="grid  grid-cols-2 ">
              {privacyRights.map((Data, index) => (
                <div key={index}>
                  <li className="text-gray-400 text-sm mx-4 my-1">
                    {Data.title}
                  </li>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className=" gap-1">
              <h2 className="text-2xl font-bold">Contact Us</h2>
              <p className="text-gray-400 my-2">
                If you have any questions about this Privacy Policy or our data
                practices, please contact us:
              </p>
            </div>

            <div>
              <p>Email: </p>
              <p>Address:</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
