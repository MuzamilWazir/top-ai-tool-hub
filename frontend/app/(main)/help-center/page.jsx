import React from "react";
import { Search, MessageSquare, Headphones, Mail } from "lucide-react";
import { CircleQuestionMark } from "lucide-react";
import { Book } from "lucide-react";
import { Star } from "lucide-react";
import SmallSwiper from "@/components/Swiper/SmallSwiper";

export default function HelpCenter() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-white">
      <div className=" py-8 overflow-hidden">
        <SmallSwiper />
      </div>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Help Center</h2>
          <p className="text-gray-400 mb-8">
            Find answers to common questions and learn how to make the most of
            <br />
            My AI Tool Hub.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full bg-[#162236] border border-[#2D3B54] rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 text-center hover:border-[#3B82F6] transition-colors cursor-pointer">
            <MessageSquare className="w-8 h-8 mx-auto mb-3 text-[#3B82F6]" />
            <h3 className="font-semibold mb-2">Send a Text</h3>
            <p className="text-sm text-gray-400">
              Get quick text-based support
            </p>
          </div>

          <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 text-center hover:border-[#3B82F6] transition-colors cursor-pointer">
            <Headphones className="w-8 h-8 mx-auto mb-3 text-[#3B82F6]" />
            <h3 className="font-semibold mb-2">Reserve Call backs</h3>
            <p className="text-sm text-gray-400">
              Arrange a call with our team
            </p>
          </div>

          <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 text-center hover:border-[#3B82F6] transition-colors cursor-pointer">
            <Mail className="w-8 h-8 mx-auto mb-3 text-[#3B82F6]" />
            <h3 className="font-semibold mb-2">Contact Support</h3>
            <p className="text-sm text-gray-400">Send us an email</p>
          </div>
        </div>

        <section className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-[#f6483b] mr-3">
              <Book />
            </span>
            Getting Started
          </h3>
          <div className="space-y-4">
            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                How do I create to Article?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Learn about article features, easy navigation, and how to
                effectively use the search function. You'll also learn to pin
                favorites, bookmark, and sign up to AI AI Tool Hub.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                How do I Extend a Tool?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Extending tool in My AI Tool Hub is easy! Select the tool you
                want for your businesses. You can view offer and extend mode on
                tool.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                Is My AI Tool Hub free to use?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                My AI Tool Hub offers a free community plan. However, tools
                vary: some allow free guest passes, pricing tools and plans.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-[#3B82F6] mr-3">
              <Book />
            </span>
            Tool Subscriptions
          </h3>
          <div className="space-y-4">
            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                How do I switch my tool?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                You can easily switch between different and add and the
                subscriptions from each tool in My AI Tool Hub. Within the tool
                you see different, easily.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                What are the requirements for using?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Basic internet connection for uploading, videos and audio files
                for transcription, API simply quality tools.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                How long does file review process take?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Most submissions are processed within 24 business days. You
                become an email notification once your tool is approved or
                declined.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-[#3B82F6] mr-3">
              <Book />
            </span>
            Account & Features
          </h3>
          <div className="space-y-4">
            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                Do I need an account to use the site?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                While you can browse freely, creating an account in our
                browsers. When you're ready to my tool, benefits & exclusive
                content and join our AI Tool Hub subscribe.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                How do ratings work?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Ratings are community-driven, offering transparency and informed
                assessment. We have a safe, network's trust you promote tools.
              </p>
            </div>

            <div className="bg-[#162236] border border-[#2D3B54] rounded-lg p-6 hover:border-[#3B82F6] transition-colors cursor-pointer">
              <h4 className="font-semibold mb-2 flex items-center">
                <span className="text-[#f6483b] mr-3">
                  <CircleQuestionMark />
                </span>
                Can I suggest new categories?
              </h4>
              <p className="text-sm text-gray-400 ml-7">
                Absolutely! If you have suggestions for improving it My AI Tool
                Hub, if a content ideas and all feedback and ideas.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-[#f2e420] mr-3">
              <Star />
            </span>
            Popular Topics
          </h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Get started
            </button>
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Tutorials
            </button>
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Account
            </button>
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Tools
            </button>
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Subscription
            </button>
            <button className="px-4 py-2 bg-[#162236] border border-[#2D3B54] rounded-full text-sm hover:border-[#3B82F6] transition-colors">
              Templates
            </button>
          </div>
        </section>

        <section className="text-center bg-[#162236] border border-[#2D3B54] rounded-lg p-12">
          <div className="w-16 h-16 mx-auto mb-6 bg-linear-to-br from-[#3B82F6] to-[#1D4ED8] rounded-full flex items-center justify-center">
            <Headphones className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Still need help?</h3>
          <p className="text-gray-400 mb-6">
            Can't find what you're looking for? Our support team is here to
            help.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg font-semibold transition-colors">
              Contact Support
            </button>
            <button className="px-6 py-3 bg-[#1E293B] hover:bg-[#334155] border border-[#2D3B54] rounded-lg font-semibold transition-colors">
              Send Feedback
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
