import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { File, Hammer, TriangleAlert, Users } from "lucide-react";
import React from "react";

const UserAccountandConduct = [
  {
    id: 1,
    label: "Account Responsibilities",
    items: [
      {
        label:
          "You are responsible for maintaining the confidentiality of your account",
      },
      { label: "You agree to provide accurate and complete information" },
      {
        label:
          "You must notify us immediately of any unauthorized use of your account",
      },
    ],
  },
  {
    id: 2,
    label: "Prohibited Uses",
    items: [
      {
        label: "Violate any applicable laws or regulations",
      },
      { label: "Submit false or misleading information" },
      {
        label: "Engage in any form of harassment or abuse",
      },
      {
        label: "Attempt to gain unauthorized access to our systems",
      },
    ],
  },
];

const useLience = [
  {
    id: 1,
    title: "Modify or copy the materials",
  },
  {
    id: 2,
    title:
      "Use the materials for any commercial purpose or for any public display",
  },
  {
    id: 3,
    title: "Attempt to reverse engineer any software contained on the website",
  },

  {
    id: 4,
    title:
      "Remove any copyright or other proprietary notations from the materials",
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
          <h1 className="md:text-4xl text-3xl font-bold ">Terms of Service</h1>
          <p className="md:mx-20 my-3 md:text-xl">
            Please read these terms carefully before using our services.
          </p>
        </div>

        <div className="space-y-10">
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <File className="text-green-400   size-7" />
              <h2 className="text-2xl font-bold">Acceptance of Terms</h2>
            </div>
            <div className="space-y-2">
              <p>
                By accessing and using My AI Tool Hub, you accept and agree to
                be bound by the terms and provision of this agreement. If you do
                not agree to abide by the above, please do not use this service.
              </p>
            </div>
          </div>{" "}
          <div className="border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Hammer className="text-red-400   size-7" />
              <h2 className="text-2xl font-bold">Use License</h2>{" "}
            </div>
            <p>
              Permission is granted to temporarily download one copy of the
              materials on My AI Tool Hub for personal, non-commercial
              transitory viewing only.
            </p>
            <h3>
              This license shall automatically terminate if you violate any of
              these restrictions:
            </h3>
            <div className="grid grid-cols-1 gap-1 ">
              {useLience.map((Data, index) => (
                <div key={index} className=" gap-4 my-1">
                  <li className="text-gray-400 text-sm mx-4   ">
                    {Data.title}
                  </li>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <Users className="text-blue-400   size-7" />
              <h2 className="text-2xl font-bold">User Accounts & Conduct</h2>
            </div>
            <div className="grid  grid-cols-1 ">
              {UserAccountandConduct.map((Data, index) => (
                <div key={index}>
                  {Data.label}
                  <li className="text-gray-400 text-sm mx-4 my-1">
                    {Data.items.map((item, key) => (
                      <div key={key}>
                        {" "}
                        <li className="my-1">{item.label}</li>
                      </div>
                    ))}
                  </li>
                </div>
              ))}
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="flex gap-1">
              <h2 className="text-2xl font-bold">Content and Submissions</h2>{" "}
            </div>
            <div>
              <h3>User-Generated Content</h3>
              <p className="text-gray-400 text-sm my-1">
                By submitting content to our platform, you grant us a
                non-exclusive, worldwide, royalty-free license to use, modify,
                and display such content in connection with our services.
              </p>
            </div>
            <div>
              <h3>Content Standards</h3>
              <p className="text-gray-400 text-sm my-1">
                All submitted content must be accurate, lawful, and not infringe
                on any third-party rights. We reserve the right to remove any
                content that violates these standards.
              </p>
            </div>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className=" flex gap-1">
              <TriangleAlert className="text-yellow-400   size-7" />
              <h2 className="text-2xl font-bold">Contact Us</h2>
            </div>{" "}
            <p className="text-gray-400 my-2 text-sm">
              The materials on My AI Tool Hub are provided on an 'as is' basis.
              My AI Tool Hub makes no warranties, expressed or implied, and
              hereby disclaims and negates all other warranties including
              without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of
              rights.
            </p>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="  gap-1">
              <h2 className="text-2xl font-bold">Limitations</h2>
            </div>{" "}
            <p className="text-gray-400 my-2 text-sm">
              In no event shall My AI Tool Hub or its suppliers be liable for
              any damages (including, without limitation, damages for loss of
              data or profit, or due to business interruption) arising out of
              the use or inability to use the materials on My AI Tool Hub, even
              if My AI Tool Hub or an authorized representative has been
              notified orally or in writing of the possibility of such damage.
            </p>
          </div>
          <div className=" border border-gray-500 hover:border-[#3B82F6] hover:shadow-[#3B82F6] hover:shadow-sm rounded-md p-5 space-y-2">
            <div className="  gap-1">
              <h2 className="text-2xl font-bold">Revisions and Errata</h2>
            </div>{" "}
            <p className="text-gray-400 my-2 text-sm">
              My AI Tool Hub may revise these terms of service at any time
              without notice. By using this website, you are agreeing to be
              bound by the then current version of these terms of service.
              <span className="text-gray-500">
                For questions about these Terms of Service, please contact us at
                topaitoolhub.com
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
