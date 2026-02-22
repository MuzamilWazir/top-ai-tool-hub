import React from "react";
import Image from "next/image";
import { Bot, Mail, Linkedin, Heart } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="bg-[#0A0E1A] text-white pt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Image src="/footerImage.png" alt="Logo" width={150} height={40} />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Discover the best AI tools, automation, and innovation. Your gateway
            to the future of artificial intelligence.
          </p>
          <div className="flex gap-4 mt-4 text-[#3B82F6]">
            <Bot className="w-6 h-6 hover:text-blue-400 transition-colors duration-300 cursor-pointer" />
            <Linkedin className="w-6 h-6 hover:text-blue-400 transition-colors duration-300 cursor-pointer" />
            <Mail className="w-6 h-6 hover:text-blue-400 transition-colors duration-300 cursor-pointer" />
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 border-b border-[#3B82F6] pb-1 inline-block">
            Navigation
          </h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>
              <Link href="/" className="hover:text-[#3B82F6] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/browser"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Browse Tools
              </Link>
            </li>
            <li>
              <Link
                href="/bookmark"
                className="hover:text-[#3B82F6] transition-colors"
              >
                My Bookmarks
              </Link>
            </li>
            <li>
              <Link
                href="/SubmitTools"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Submit Tool
              </Link>
            </li>

            <li>
              <Link
                href="/ai-tools-everyday-life"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 border-b border-[#3B82F6] pb-1 inline-block">
            Best AI Tools
          </h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>
              <Link
                href="/categories/audio-with-ai-composition"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI for Music Composotion
              </Link>
            </li>
            <li>
              <Link
                href="/categories/ai-driven-culinary-intelligence-and-meal-planning"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI for Health and Fitness
              </Link>
            </li>
            <li>
              <Link
                href="/categories/mindfulness-and-neural-adaptive-meditation"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI for Digital Mindfulness
              </Link>
            </li>
            <li>
              <Link
                href="/categories/ai-powered-parenting-support-and-family-logistics"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI for Family Logistics
              </Link>
            </li>
            <li>
              <Link
                href="/categories/strategic-seo-intelligence-and-keyword-dominance"
                className="hover:text-[#3B82F6] transition-colors"
              >
                SEO Keyword Analysis
              </Link>
            </li>
            <li>
              <Link
                href="/categories/ai-brand-identity-and-linguistic-naming-engines"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI Brand Identity and Product
              </Link>
            </li>
            <li>
              <Link
                href="/categories/ai-enhanced-code-integrity-and-automated-debugging"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Creating Development Tools
              </Link>
            </li>
            <li>
              <Link
                href="/categories/predictive-server-health-and-infrastructure-monitoring"
                className="hover:text-[#3B82F6] transition-colors"
              >
                AI for Software Engineer
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 border-b border-[#3B82F6] pb-1 inline-block">
            Support
          </h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>
              <Link
                href="/aboutus"
                className="hover:text-[#3B82F6] transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/termofservice"
                className="hover:text-[#3B82F6] transition-colors"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/help-center" className="hover:text-[#3B82F6] transition-colors">
                Help Center
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 py-6 px-6 md:px-16 flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm">
        <p>© 2026 Top AI Tool Hub. All rights reserved.</p>
        <p>
          Made for the AI community with{" "}
          <Heart className="inline size-4 text-red-500 fill-red-500" />
        </p>
      </div>
    </div>
  );
};

export default Footer;
