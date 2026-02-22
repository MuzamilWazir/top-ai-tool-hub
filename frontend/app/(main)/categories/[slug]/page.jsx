import React from "react";
import { categories } from "@/Data/CatagoriesData";
import { Dot } from "lucide-react";
import ToolCard from "./ToolCard";

const page = async (props) => {
  const params = await props.params;
  const slug = params.slug;

  // Find category data from local categories
  const Data = categories.find((item) => item.id === slug);

  // Handle case where category is not found
  if (!Data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Category not found</h1>
          <p className="text-gray-400 mt-2">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const categoryName = Data.category;

  let tools = [];
  let error = null;

  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/tools/category/${encodeURIComponent(categoryName)}`;

    console.log("Fetching from:", apiUrl);

    const res = await fetch(apiUrl, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("Response status:", res.status);

    if (res.ok) {
      const responseData = await res.json();
      console.log(
        "Response data type:",
        typeof responseData,
        Array.isArray(responseData)
      );

      if (responseData.success && Array.isArray(responseData.data)) {
        tools = responseData.data;
        console.log("Tools fetched:", tools.length, "for category:", categoryName);
      } else {
        console.error("Unexpected response format:", responseData);
        error = "Invalid response format from server";
      }
    } else {
      const errorText = await res.text();
      console.error("API Error:", res.status, errorText);
      error = `Failed to fetch tools (${res.status})`;
    }
  } catch (err) {
    console.error("Error fetching tools:", err.message);
    error = err.message || "Error loading tools";
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex items-center justify-center">
        <span className="border px-10 border-[#3B82F6] rounded-full text-sm p-2 font-bold hover:bg-[#3B82F6] hover:text-black shadow-sm shadow-[#3B82F6]">
          {Data.category}
        </span>
      </div>

      <h1 className="text-3xl text-center font-bold mt-5">{Data.heading}</h1>

      <p className="text-gray-400 mt-4 text-center max-w-4xl mx-auto">
        {Data.description}
      </p>

      <div className="mt-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center">Key Features:</h2>
        <ul className="space-y-3">
          {Data.key_features.map((feature, index) => (
            <li key={index} className="text-gray-300 flex items-start">
              <Dot size={50} className="text-[#3B82F6] shrink-0" />
              <span className="mt-2">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Available {Data.category} Tools
        </h2>

        {error && (
          <div className="text-center mb-6">
            <p className="text-red-400 mb-2">{error}</p>
            <p className="text-gray-400 text-sm">
              Make sure your backend is running at{" "}
              {process.env.NEXT_PUBLIC_API_URL}
            </p>
          </div>
        )}

        {!error && tools.length === 0 && (
          <p className="text-center text-gray-400">
            No tools available for this category yet.
          </p>
        )}

        {!error && tools.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((item) => (
              <ToolCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default page;
