"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";

const getCategoryColor = (category) => {
  const colors = {
    Tutorial: "bg-orange-500/20 text-orange-400",
    "Machine Learning": "bg-[#3B82F6]/20 text-[#3B82F6]",
    "Computer Vision": "bg-purple-500/20 text-purple-400",
    Tools: "bg-green-500/20 text-green-400",
    News: "bg-red-500/20 text-red-400",
  };
  return colors[category] || "bg-gray-500/20 text-gray-400";
};

const renderContent = (content) => {
  if (typeof content === "string") {
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  }

  if (Array.isArray(content)) {
    return content.map((block, index) => {
      switch (block.type) {
        case "paragraph":
          return (
            <p
              key={index}
              className="mb-6 text-[#9CA3AF] text-lg leading-relaxed"
            >
              {block.text}
            </p>
          );
        case "heading":
          const HeadingTag = `h${block.level || 2}`;
          return (
            <HeadingTag
              key={index}
              className="font-bold font-serif mb-4 mt-10 text-[#F3F4F6]"
            >
              {block.text}
            </HeadingTag>
          );
        case "image":
          return (
            <img
              key={index}
              src={block.url}
              alt={block.alt}
              className="my-8 rounded-2xl max-w-full"
            />
          );
        case "code":
          return (
            <pre
              key={index}
              className="my-8 p-6 bg-[#111827] border border-[#1B262C] rounded-2xl overflow-x-auto"
            >
              <code className="text-[#60A5FA] text-sm">{block.text}</code>
            </pre>
          );
        case "callout":
          return (
            <div
              key={index}
              className="my-8 p-6 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-2xl"
            >
              <p className="text-[#9CA3AF]">{block.text}</p>
            </div>
          );
        default:
          return <p key={index}>{block.text}</p>;
      }
    });
  }

  return null;
};

export default function BlogSlugPage() {
  const params = useParams();
  const slug = params.slug;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/blogs/${slug}`);
        const response = await res.json();
        if (response.success && response.data) {
          setPost(response.data);
        } else {
          setPost(null);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0E1A] text-[#F3F4F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Image
            src="/logo-image.png"
            alt="Loading..."
            width={40}
            height={40}
            className="mx-auto mb-4 animate-pulse"
          />
          <div className="absolute inset-0 -z-10 blur-xl opacity-30 bg-linear-to-r from-purple-600 to-blue-600 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-[#0A0E1A] text-[#F3F4F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Blog not found</h1>
          <Link
            href="/blogs"
            className="inline-block px-6 py-3 bg-[#3B82F6] hover:bg-[#60A5FA] rounded-xl transition-all"
          >
            Return to blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-[#F3F4F6]">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-[#3B82F6]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-[#60A5FA]/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Article */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article>
          {/* Header */}
          <div className="mb-12">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide mb-6 ${getCategoryColor(post.category)}`}
            >
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-8 leading-tight text-[#F3F4F6]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 py-6 border-t border-b border-[#1B262C]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-[#3B82F6] to-[#60A5FA]">
                  <img
                    src={post.author?.image || "/logo-image.png"}
                    alt={post.author?.name || "Author"}
                    className="w-full h-full rounded-full object-cover p-1"
                  />
                </div>
                <div>
                  <div className="font-semibold text-[#F3F4F6]">
                    {typeof post.author === "string"
                      ? post.author
                      : post.author?.name}
                  </div>
                  <div className="text-sm text-[#6B7280]">
                    {post.authorTitle || post.author?.title}
                  </div>
                </div>
              </div>
              <div className="text-[#9CA3AF]">
                📅{" "}
                {post.date ||
                  new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
              </div>
              <div className="text-[#9CA3AF]">
                ⏱️ {post.readTime ? `${post.readTime} min read` : "5 min read"}
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-80 md:h-96 bg-linear-to-br from-[#1B262C] to-[#111827] rounded-3xl mb-12 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-[#3B82F6]/30 via-[#60A5FA]/30 to-transparent">
              <img
                src={post.thumbnail?.url || "/default-thumbnail.png"}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            {renderContent(post.content)}
          </div>

          {/* Footer */}
          <div className="mt-16 pt-8 border-t-2 border-[#1B262C]">
            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-[#111827] border border-[#1B262C] rounded-full text-sm text-[#9CA3AF] hover:bg-[#1B262C] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-all cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Share Section */}
            <div className="text-center p-8 bg-[#111827] rounded-2xl border border-[#1B262C]">
              <h3 className="text-2xl font-bold font-serif mb-2 text-[#F3F4F6]">
                Enjoyed this article?
              </h3>
              <p className="text-[#9CA3AF] mb-6">Share it with your network</p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#"
                  className="px-6 py-3 bg-[#1B262C] border border-[#111827] rounded-xl hover:bg-[#111827] hover:border-[#3B82F6] hover:-translate-y-1 transition-all text-[#F3F4F6]"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="px-6 py-3 bg-[#1B262C] border border-[#111827] rounded-xl hover:bg-[#111827] hover:border-[#3B82F6] hover:-translate-y-1 transition-all text-[#F3F4F6]"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="px-6 py-3 bg-[#1B262C] border border-[#111827] rounded-xl hover:bg-[#111827] hover:border-[#3B82F6] hover:-translate-y-1 transition-all text-[#F3F4F6]"
                >
                  Facebook
                </a>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      window.location.href +
                        "?utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com",
                    );
                    toast.success("Link copied to clipboard!");
                  }}
                  className="px-6 py-3 bg-[#1B262C] border border-[#111827] rounded-xl hover:bg-[#111827] hover:border-[#3B82F6] hover:-translate-y-1 transition-all text-[#F3F4F6]"
                >
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
