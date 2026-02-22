"use client";
import { useState } from "react";
import {
  Share2,
  Twitter,
  Facebook,
  Linkedin,
  Link,
  Check,
  MessageCircle,
  Send,
  Mail,
} from "lucide-react";

const ShareToolSection = ({ toolData }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);


  // Get the tool URL with UTM parameters
  const baseUrl = `https://topaitoolshub.com/tools/${toolData.slug || toolData.id}`;
  const utmParams =
    "utm_source=topaitoolshub.com&utm_medium=referral&ref=topaitoolhub.com";
  const toolUrl = `${baseUrl}?${utmParams}`;



  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(toolUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleShare = (platform) => {
    const shareText = `Check out ${toolData.tool_name}: ${toolData.description}`;
    const encodedUrl = encodeURIComponent(toolUrl);
    const encodedText = encodeURIComponent(shareText);

    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      email: `mailto:?subject=${encodeURIComponent(`Check out ${toolData.tool_name}`)}&body=${encodeURIComponent(`${toolData.description}\n\nCheck it out here: ${toolUrl}`)}`,
    };

    if (platform === "email") {
      window.location.href = shareUrls[platform];
    } else {
      window.open(shareUrls[platform], "_blank", "width=600,height=400");
    }
  };

  return (
    <div className="w-full bg-[#0A0E1A] p-6 rounded-lg border border-[#1F2937]">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Share2 className="w-5 h-5 text-[#3B82F6]" />
        <h3 className="text-white text-lg font-semibold">Share this tool</h3>
      </div>

      {/* Tool Info */}
      <div className="mb-4 pb-4 border-b border-[#1F2937]">
        <p className="text-sm text-gray-400 mb-1">Listed on TopAIToolHub</p>
        <h4 className="text-white font-medium mb-1">{toolData.tool_name}</h4>
        
      </div>

      {/* Social Share Buttons */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <button
          onClick={() => handleShare("twitter")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <Twitter className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">Twitter</span>
        </button>

        <button
          onClick={() => handleShare("facebook")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <Facebook className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">Facebook</span>
        </button>

        <button
          onClick={() => handleShare("linkedin")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <Linkedin className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">LinkedIn</span>
        </button>

        <button
          onClick={() => handleShare("whatsapp")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <MessageCircle className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">WhatsApp</span>
        </button>

        <button
          onClick={() => handleShare("telegram")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <Send className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">Telegram</span>
        </button>

        <button
          onClick={() => handleShare("email")}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <Mail className="w-4 h-4 group-hover:text-[#3B82F6]" />
          <span className="text-sm">Email</span>
        </button>
      </div>

      {/* Copy URL and Embed */}
      <div className="space-y-3">
        <button
          onClick={handleCopyUrl}
          className="w-full flex items-center justify-between px-4 py-2.5 bg-[#111827] text-white rounded-lg border border-[#1F2937] hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all duration-200 group"
        >
          <div className="flex items-center gap-2">
            {copiedUrl ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Link className="w-4 h-4 group-hover:text-[#3B82F6]" />
            )}
            <span className="text-sm">
              {copiedUrl ? "Copied!" : "Copy URL"}
            </span>
          </div>
          <span className="text-xs text-gray-500 truncate max-w-[150px]">
            {toolUrl}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ShareToolSection;
