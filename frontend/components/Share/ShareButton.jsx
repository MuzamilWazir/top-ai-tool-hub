"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export default function ShareButton({ slug }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const baseUrl = window.location.origin;

    let shareUrl;
    try {
      const url = new URL(slug, baseUrl);
      url.searchParams.set("utm_source", "topaitoolhub.com");
      url.searchParams.set("utm_medium", "referral");
      url.searchParams.set("ref", "topaitoolhub.com");
      shareUrl = url.toString();
    } catch (e) {
      const separator = slug.includes("?") ? "&" : "?";
      shareUrl = `${baseUrl}${slug}${separator}utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com`;
    }

    if (navigator.share) {
      await navigator.share({
        title: "Check out this AI Tool",
        url: shareUrl,
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="block text-center bg-[#3B82F6] rounded-xl px-8 py-3 font-semibold text-[#F3F4F6] hover:bg-[#60A5FA] transition-colors w-full md:w-auto"
    >
      <Share2 size={20} className="inline-block mr-2" />
      {copied ? "Link Copied!" : "Share Tool"}
    </button>
  );
}
