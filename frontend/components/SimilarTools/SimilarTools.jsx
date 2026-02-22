"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, Eye, Bookmark, SquareArrowOutUpRight, Loader2 } from 'lucide-react';

const getVisitUrl = (websiteUrl) => {
  try {
    const url = new URL(websiteUrl);
    url.searchParams.set("utm_source", "topaitoolhub.com");
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("ref", "topaitoolhub.com");
    return url.toString();
  } catch (e) {
    const separator = websiteUrl && websiteUrl.includes("?") ? "&" : "?";
    return `${websiteUrl || ""}${separator}utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com`;
  }
};

function SimilarTools({ toolData }) {
  const [similarTools, setSimilarTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimilarTools = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tools/GetAllTools`
        );
        const data = await response.json();

        if (data.success) {
          // Filter tools by same category, excluding current tool
          const filtered = data.data
            .filter(
              (tool) =>
                tool.category === toolData.category &&
                tool._id !== toolData._id
            )
            .slice(0, 6); // Limit to 6 similar tools

          setSimilarTools(filtered);
        }
      } catch (error) {
        console.error('Error fetching similar tools:', error);
      } finally {
        setLoading(false);
      }
    };

    if (toolData?.category) {
      fetchSimilarTools();
    }
  }, [toolData]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 text-white">Similar Tools</h2>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-blue-500" size={40} />
        </div>
      </div>
    );
  }

  if (similarTools.length === 0) {
    return null; // Don't show section if no similar tools
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-white">
        Similar Tools in {toolData.category}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {similarTools.map((tool) => (
          <div
            key={tool._id}
            className="relative bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-5 hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={tool.logo_url}
                alt={tool.tool_name}
                width={40}
                height={40}
                className="rounded-md object-cover bg-white"
              />
              <div className="flex flex-col flex-1">
                <h3 className="font-bold text-white text-lg line-clamp-1">
                  {tool.tool_name}
                </h3>
                <p className="text-gray-400 text-sm">{tool.category}</p>
              </div>
            </div>

            <p className="text-gray-300 text-sm mt-2 mb-4 line-clamp-2 min-h-10">
              {tool.description}
            </p>

            <div className="flex justify-between items-center mb-4 text-gray-300 text-sm">
              <span className="font-semibold bg-blue-500/10 px-2 py-1 rounded">
                {tool.pricing_model}
              </span>
              <div className="flex gap-2 items-center">
                <div className="flex items-center gap-1">
                  <Star className="text-yellow-400" size={16} />
                  <span>{tool.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye size={16} />
                  <span>{tool.reviews}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/tools/${tool.slug}`}
                className="flex-1 text-center py-2 rounded-lg bg-[#3B82F6] text-white font-semibold hover:bg-blue-400 transition-colors"
              >
                View Details
              </Link>
              <button
                className="w-12 flex justify-center items-center rounded-lg border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-colors"
                onClick={() => window.open(getVisitUrl(tool.website_url), '_blank')}
              >
                <SquareArrowOutUpRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SimilarTools;