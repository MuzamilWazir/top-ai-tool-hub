import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { LuShield } from "react-icons/lu";
import Link from "next/link";
import { ArrowRight, Check, Rocket, Star, Users } from "lucide-react";
import ShortPricingSection from "@/components/Sections/ShortPricingSection";

const FAQS = [
  {
    question: "How does approval work?",
    answer:
      "After submitting, your listing enters pending status for a quick review. Upon payment and approval, it becomes active and discoverable across our surfaces.",
  },
  {
    question: "What assets are required?",
    answer:
      "Provide a logo URL, a website screenshot URL, and optionally analytics and income screenshots. This helps prospective buyers evaluate your tool quickly.",
  },
  {
    question: "What metrics do you track?",
    answer:
      "We track views, contact clicks, and bookmark saves to help you understand buyer engagement.",
  },
];

const Data = [
  {
    title: "High-Intent Traffic",
    description:
      "Your listing appears alongside AI categories and searches where buyers are comparing tools.",
  },
  {
    title: "Featured Visibility",
    description:
      "Upgrade to featured placements to surface your tool in hero slots and sidebars.",
  },
  {
    title: "Fast, Guided Submission",
    description:
      "Submit in minutes with URLs for your logo and screenshots. We'll handle the rest.",
  },
];

const PricingData = [
  {
    title: "Basic",
    price: "$25",
    duration: "for 90 days",
    features: [
      "Listing for 90 days",
      "Auto-renew enabled",
      "Site-wide visibility",
      "Analytics tracking (views + clicks)",
    ],
    notes: "Auto-renew applies standard rate",
  },
  {
    title: "Featured",
    price: "$50",
    duration: "for 90 days",
    popularity: "Most Popular",
    features: [
      "Featured spots across pages",
      "Listing for 90 days",
      "Auto-renew for $0",
      "Priority placement",
      "Higher discovery potential",
    ],
    notes: "Auto-renew for $0",
  },
  {
    title: "Featured + Social",
    price: "$75",
    duration: "for 90 days",
    features: [
      "Featured spots across pages",
      "Social media posts",
      "Listing for 90 days",
      "Auto-renew for $0",
      "Maximum exposure",
    ],
    notes: "Auto-renew for $0",
  },
];

const page = () => {
  return (
    <div className="overflow-hidden bg-[#0A0E1A] text-text-light min-h-screen">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        <div>
          <SmallSwiper />
        </div>
        <div className="my-10 mx-auto max-w-4xl">
          <div className="flex justify-center items-center flex-col gap-6 text-center">
            <div className="flex justify-center items-center border border-[#3B82F6] text-[#3B82F6] bg-bg-dark-secondary rounded-full p-2 px-4 text-sm font-semibold gap-2">
              <Star className="w-4 h-4" /> Sell Your Ai Tool
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-tight">
              Get Your AI Tool in Front of Ready Buyers
            </h1>
            <p className="text-base md:text-xl text-text-light-secondary max-w-3xl">
              List your AI SaaS, scripts, or agents. Our audience of founders,
              developers, and business owners is actively searching for AI
              solutions. Choose your plan, submit your details, and we’ll
              showcase your tool across the site with tracking for views,
              clicks, and saves.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-text-light-secondary">
              <span className="flex items-center">
                <LuShield className="w-5 h-5 mr-2 text-[#3B82F6]" />
                Trusted Marketplace
              </span>
              <span className="flex items-center">
                <Rocket className="w-5 h-5 mr-2 text-[#3B82F6]" />
                Fast Approval
              </span>
              <span className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-[#3B82F6]" />
                Audience: Founders, Devs, & Business Owners
              </span>
            </div>
            <Link href="#pricing">
              <button className="flex items-center bg-[#3B82F6] rounded-lg p-3 px-8 text-base font-semibold text-text-light hover:bg-blue-600 transition-colors mt-4 space-x-2">
                <span>View Pricing</span> <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mx-auto max-w-6xl my-16 p-4 md:p-0">
          {Data.map((item, index) => (
            <div
              key={index}
              className="bg-bg-dark-secondary border border-gray-700 rounded-xl p-6 space-y-2 
                         transition-all duration-300 transform 
                         hover:border-[#3B82F6] 
                         hover:shadow-lg 
                         hover:shadow-[#3B82F6]/30 
                         hover:scale-[1.02]"
            >
              <h3 className="text-xl font-bold text-text-light">
                {item.title}
              </h3>
              <p className="text-sm text-text-light-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 mx-auto max-w-6xl my-20 p-4 md:p-0">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">
              Who Should List Their AI Tool?
            </h2>
            <p className="text-text-light-secondary">
              We serve AI creators who want serious visibility: solo founders
              with promising MVPs, bootstrapped businesses with traction,
              open-source maintainers offering hosted plans, and AI agents
              solving niche workflows. Our buyers include technical founders,
              product leaders, growth marketers, and SMB owners.
            </p>
            <p className="text-text-light-secondary">
              If your product delivers value and has a clear pitch—whether it's
              an AI writer, research assistant, automation agent, content
              engine, data tool, or vertical SaaS—you'll benefit from targeted
              exposure within a marketplace curated for AI-first software.
            </p>
          </div>

          <div className="bg-bg-dark-secondary border-2 border-[#3B82F6] p-6 rounded-lg shadow-2xl space-y-4">
            <h2 className="text-3xl font-bold">What You Get</h2>
            <p className="text-text-light-secondary">
              Clarity and reach, without the noise.
            </p>

            <ul className="space-y-3">
              <li className="flex items-start text-base">
                <Check className="shrink-0 w-5 h-5 mr-3 text-green-500 mt-1" />
                <span>90-day listing with clear pricing and status.</span>
              </li>
              <li className="flex items-start text-base">
                <Check className="shrink-0 w-5 h-5 mr-3 text-green-500 mt-1" />
                <span>Featured slots (optional) for elevated reach.</span>
              </li>
              <li className="flex items-start text-base">
                <Check className="shrink-0 w-5 h-5 mr-3 text-green-500 mt-1" />
                <span>Social media posts on top tier.</span>
              </li>
              <li className="flex items-start text-base">
                <Check className="shrink-0 w-5 h-5 mr-3 text-green-500 mt-1" />
                <span>Metrics tracking: views, clicks, bookmark saves.</span>
              </li>
              <li className="flex items-start text-base">
                <Check className="shrink-0 w-5 h-5 mr-3 text-green-500 mt-1" />
                <span>Cross-surface placements where relevant.</span>
              </li>
            </ul>
          </div>
        </div>

        <section id="pricing" className="my-20 p-4 md:p-0">
          <div className="space-y-6">
            <div className="flex justify-center items-center flex-col space-y-3 text-center text-text-light">
              <h2 className="text-4xl font-extrabold">Choose Your Plan</h2>
              <p className="text-lg text-text-light-secondary">
                Simple pricing. Strong exposure. All plans include a 90-day
                listing and auto-renew.
              </p>
            </div>

            <ShortPricingSection pricingData={PricingData} />
          </div>
        </section>

        <section className="my-20 mx-auto max-w-4xl text-text-light p-4 md:p-0">
          <h2 className="text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div
                key={index}
                className="bg-bg-dark-secondary p-5 rounded-lg border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-text-light-secondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default page;
