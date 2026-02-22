"use client";
import React, { useState } from "react";
import DotGrid from "@/components/Sections/HeroSection/DotGrid";
import {
  Award,
  Gift,
  Zap,
  PenTool,
  Search,
  Tag,
  BarChart,
  FileText,
  Target,
  Link,
  Shield,
  ClipboardList,
  Key,
  Palette,
  Rainbow,
  Brain,
  Mail,
  Send,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import SmallSwiper from "@/components/Swiper/SmallSwiper";

// Tool Configuration with Form Structures
const Data = [
  {
    id: 1,
    title: "Article Rewriter",
    subtitle: "Transform your content with AI-powered rewriting",
    description:
      "Rewrite articles while maintaining original meaning and improving readability.",
    category: "Content Creation",
    badge: "Content Creation",
    color: "blue",
    icon: "PenTool",
    formFields: [
      {
        id: "content",
        label: "Content",
        type: "textarea",
        placeholder: "Paste original article or text you want to rewrite...",
        required: true,
        rows: 6,
      },
      {
        id: "tone",
        label: "Tone",
        type: "select",
        options: [
          "Professional",
          "Casual",
          "Academic",
          "Creative",
          "Technical",
        ],
        placeholder: "Desired tone for the rewritten content",
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Rewrite the following content in a ${data.tone} tone while maintaining the original meaning:\n\n${data.content}`,
  },
  {
    id: 2,
    title: "Plagiarism Checker",
    subtitle: "Detect duplicate content with AI analysis",
    description:
      "Advanced plagiarism detection using AI analysis and pattern recognition.",
    category: "Content Verification",
    badge: "Content Verification",
    color: "green",
    icon: "Search",
    formFields: [
      {
        id: "content",
        label: "Content to Check",
        type: "textarea",
        placeholder: "Paste the content you want to check for plagiarism...",
        required: true,
        rows: 8,
      },
    ],
    promptTemplate: (data) =>
      `Analyze the following content for potential plagiarism patterns, common phrases, and originality:\n\n${data.content}`,
  },
  {
    id: 3,
    title: "Meta Tag Generator",
    subtitle: "Generate SEO-optimized meta tags instantly",
    description:
      "Create compelling meta titles and descriptions for better search rankings.",
    category: "SEO Tools",
    badge: "SEO Tools",
    color: "purple",
    icon: "Tag",
    formFields: [
      {
        id: "pageContent",
        label: "Page Content",
        type: "textarea",
        placeholder: "Describe your page content or paste the main content...",
        required: true,
        rows: 4,
      },
      {
        id: "keywords",
        label: "Target Keywords",
        type: "text",
        placeholder: "e.g., AI tools, content writing, SEO optimization",
        required: true,
      },
      {
        id: "businessType",
        label: "Business Type",
        type: "text",
        placeholder: "e.g., SaaS, E-commerce, Blog",
        required: false,
      },
    ],
    promptTemplate: (data) =>
      `Generate SEO-optimized meta title and description for a ${data.businessType || "website"} with the following details:
      
Content: ${data.pageContent}
Target Keywords: ${data.keywords}

Provide:
1. Meta Title (50-60 characters)
2. Meta Description (150-160 characters)
3. Focus Keywords`,
  },
  {
    id: 4,
    title: "Meta Tags Analyzer",
    subtitle: "Analyze and optimize existing meta tags",
    description:
      "Get expert analysis and recommendations for your website's meta tags.",
    category: "SEO Tools",
    badge: "SEO Tools",
    color: "purple",
    icon: "BarChart",
    formFields: [
      {
        id: "url",
        label: "Website URL",
        type: "url",
        placeholder: "https://example.com",
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Analyze the meta tags for the website: ${data.url}
      
Provide analysis on:
1. Meta title effectiveness
2. Meta description quality
3. Keyword usage
4. Recommendations for improvement`,
  },
  {
    id: 5,
    title: "Word Counter",
    subtitle: "Detailed text analysis and statistics",
    description:
      "Get comprehensive text statistics and AI-powered readability analysis.",
    category: "Text Analysis",
    badge: "Text Analysis",
    color: "orange",
    icon: "FileText",
    formFields: [
      {
        id: "content",
        label: "Text to Analyze",
        type: "textarea",
        placeholder: "Paste your text here for detailed analysis...",
        required: true,
        rows: 8,
      },
    ],
    promptTemplate: (data) =>
      `Provide detailed text analysis for the following content:

${data.content}

Include:
1. Word count
2. Character count
3. Sentence count
4. Paragraph count
5. Reading time estimate
6. Readability score
7. Suggestions for improvement`,
  },
  {
    id: 6,
    title: "Keyword Density Checker",
    subtitle: "Optimize keyword usage for better SEO",
    description:
      "Get AI-powered analysis of your keyword density and SEO optimization tips.",
    category: "SEO Tools",
    badge: "SEO Tools",
    color: "purple",
    icon: "Target",
    formFields: [
      {
        id: "content",
        label: "Content",
        type: "textarea",
        placeholder: "Paste your content here...",
        required: true,
        rows: 6,
      },
      {
        id: "targetKeywords",
        label: "Target Keywords (comma-separated)",
        type: "text",
        placeholder: "e.g., AI tools, machine learning, automation",
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Analyze keyword density for the following content with target keywords: ${data.targetKeywords}

Content:
${data.content}

Provide:
1. Keyword density percentages
2. Keyword distribution analysis
3. SEO recommendations
4. Suggested keyword placement improvements`,
  },
  {
    id: 7,
    title: "URL Encoder / Decoder",
    subtitle: "Encode and decode URLs with expert guidance",
    description:
      "Convert URLs safely with AI-powered explanations and best practices.",
    category: "Developer Tools",
    badge: "Developer Tools",
    color: "cyan",
    icon: "Link",
    formFields: [
      {
        id: "url",
        label: "URL",
        type: "text",
        placeholder: "Enter URL to encode/decode...",
        required: true,
      },
      {
        id: "action",
        label: "Action",
        type: "select",
        options: ["Encode", "Decode"],
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `${data.action} the following URL and explain the process: ${data.url}`,
  },
  {
    id: 8,
    title: "Privacy Policy Generator",
    subtitle: "Generate compliant privacy policies instantly",
    description:
      "Create comprehensive, legally compliant privacy policies with AI.",
    category: "Legal Tools",
    badge: "Legal Tools",
    color: "red",
    icon: "Shield",
    formFields: [
      {
        id: "companyName",
        label: "Company Name",
        type: "text",
        placeholder: "Your Company Name",
        required: true,
      },
      {
        id: "website",
        label: "Website URL",
        type: "url",
        placeholder: "https://yourwebsite.com",
        required: true,
      },
      {
        id: "dataCollection",
        label: "Types of Data Collected",
        type: "textarea",
        placeholder: "e.g., Email addresses, usage data, cookies...",
        required: true,
        rows: 3,
      },
    ],
    promptTemplate: (data) =>
      `Generate a comprehensive privacy policy for:

Company: ${data.companyName}
Website: ${data.website}
Data Collected: ${data.dataCollection}

Include sections on:
1. Information Collection
2. Use of Information
3. Data Protection
4. User Rights
5. Cookie Policy
6. Third-party Services
7. Policy Updates`,
  },
  {
    id: 9,
    title: "Terms & Conditions Generator",
    subtitle: "Create comprehensive legal terms and conditions",
    description:
      "Generate professional terms and conditions tailored to your business.",
    category: "Legal Tools",
    badge: "Legal Tools",
    color: "red",
    icon: "ClipboardList",
    formFields: [
      {
        id: "companyName",
        label: "Company Name",
        type: "text",
        placeholder: "Your Company Name",
        required: true,
      },
      {
        id: "website",
        label: "Website URL",
        type: "url",
        placeholder: "https://yourwebsite.com",
        required: true,
      },
      {
        id: "businessType",
        label: "Business Type",
        type: "select",
        options: [
          "E-commerce",
          "SaaS",
          "Blog/Content",
          "Service Provider",
          "Marketplace",
        ],
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Generate comprehensive Terms and Conditions for:

Company: ${data.companyName}
Website: ${data.website}
Business Type: ${data.businessType}

Include sections on:
1. Terms of Use
2. User Obligations
3. Intellectual Property
4. Liability Limitations
5. Dispute Resolution
6. Termination
7. Governing Law`,
  },
  {
    id: 10,
    title: "Keywords Suggestion Tool",
    subtitle: "Discover high-impact keywords for SEO",
    description:
      "AI-powered keyword research with comprehensive suggestions and analysis.",
    category: "SEO Tools",
    badge: "SEO Tools",
    color: "purple",
    icon: "Key",
    formFields: [
      {
        id: "seedKeyword",
        label: "Seed Keyword",
        type: "text",
        placeholder: "e.g., AI tools",
        required: true,
      },
      {
        id: "industry",
        label: "Industry/Niche",
        type: "text",
        placeholder: "e.g., Technology, Healthcare, Finance",
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Generate keyword suggestions for the seed keyword "${data.seedKeyword}" in the ${data.industry} industry.

Provide:
1. 20 related keywords
2. Long-tail keyword variations
3. Question-based keywords
4. Competitor keywords
5. Search intent analysis
6. Difficulty estimates`,
  },
  {
    id: 11,
    title: "RGB to Hex Converter",
    subtitle: "Convert RGB colors to hex with design insights",
    description:
      "Convert RGB values to hex format with AI-powered color analysis.",
    category: "Design Tools",
    badge: "Design Tools",
    color: "pink",
    icon: "Palette",
    formFields: [
      {
        id: "r",
        label: "Red (0-255)",
        type: "number",
        placeholder: "0-255",
        required: true,
        min: 0,
        max: 255,
      },
      {
        id: "g",
        label: "Green (0-255)",
        type: "number",
        placeholder: "0-255",
        required: true,
        min: 0,
        max: 255,
      },
      {
        id: "b",
        label: "Blue (0-255)",
        type: "number",
        placeholder: "0-255",
        required: true,
        min: 0,
        max: 255,
      },
    ],
    promptTemplate: (data) =>
      `Convert RGB(${data.r}, ${data.g}, ${data.b}) to hex and provide:
1. Hex color code
2. Color name/description
3. Color psychology
4. Suggested complementary colors
5. Usage recommendations`,
  },
  {
    id: 12,
    title: "Hex to RGB Converter",
    subtitle: "Convert hex colors to RGB with expert analysis",
    description:
      "Convert hex color codes to RGB values with AI-powered design insights.",
    category: "Design Tools",
    badge: "Design Tools",
    color: "pink",
    icon: "Rainbow",
    formFields: [
      {
        id: "hex",
        label: "Hex Color Code",
        type: "text",
        placeholder: "#FF5733 or FF5733",
        required: true,
        pattern: "^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$",
      },
    ],
    promptTemplate: (data) =>
      `Convert hex color ${data.hex} to RGB and provide:
1. RGB values
2. Color name/description
3. Color psychology
4. Suggested complementary colors
5. Usage recommendations`,
  },
  {
    id: 13,
    title: "Semantic Keyword Expander",
    subtitle: "Expand keywords using AI semantic analysis",
    description:
      "Discover semantically related keywords using advanced AI analysis.",
    category: "SEO Tools",
    badge: "SEO Tools",
    color: "purple",
    icon: "Brain",
    formFields: [
      {
        id: "keyword",
        label: "Primary Keyword",
        type: "text",
        placeholder: "e.g., artificial intelligence",
        required: true,
      },
      {
        id: "context",
        label: "Context/Topic",
        type: "textarea",
        placeholder: "Provide context about your content topic...",
        required: false,
        rows: 3,
      },
    ],
    promptTemplate: (data) =>
      `Generate semantically related keywords for "${data.keyword}"${data.context ? ` in the context of: ${data.context}` : ""}.

Provide:
1. Semantically related keywords
2. LSI (Latent Semantic Indexing) keywords
3. Entity-based keywords
4. Topic clusters
5. Intent variations`,
  },
  {
    id: 14,
    title: "Auto-Email Sequence Composer",
    subtitle: "Create engaging email sequences with AI",
    description:
      "Generate complete email marketing sequences with strategic content and timing.",
    category: "Marketing Tools",
    badge: "Marketing Tools",
    color: "yellow",
    icon: "Mail",
    formFields: [
      {
        id: "productService",
        label: "Product/Service",
        type: "text",
        placeholder: "What are you promoting?",
        required: true,
      },
      {
        id: "targetAudience",
        label: "Target Audience",
        type: "text",
        placeholder: "Who are you targeting?",
        required: true,
      },
      {
        id: "sequenceLength",
        label: "Number of Emails",
        type: "number",
        placeholder: "3-7 emails recommended",
        required: true,
        min: 1,
        max: 10,
      },
      {
        id: "goal",
        label: "Campaign Goal",
        type: "select",
        options: [
          "Sales",
          "Engagement",
          "Onboarding",
          "Re-engagement",
          "Education",
        ],
        required: true,
      },
      {
        id: "tone",
        label: "Tone",
        type: "select",
        options: [
          "Professional",
          "Casual",
          "Friendly",
          "Authoritative",
          "Conversational",
        ],
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Create a ${data.sequenceLength}-email sequence for:

Product/Service: ${data.productService}
Target Audience: ${data.targetAudience}
Goal: ${data.goal}
Tone: ${data.tone}

For each email provide:
1. Subject line
2. Preview text
3. Email body
4. Call-to-action
5. Recommended send timing`,
  },
  {
    id: 15,
    title: "Smart Subject Line Generator",
    subtitle: "Generate high-converting email subject lines",
    description:
      "AI-powered subject lines optimized for maximum open rates and engagement.",
    category: "Marketing Tools",
    badge: "Marketing Tools",
    color: "yellow",
    icon: "Send",
    formFields: [
      {
        id: "emailPurpose",
        label: "Email Purpose",
        type: "text",
        placeholder: "e.g., Product launch, Newsletter, Promotion",
        required: true,
      },
      {
        id: "targetAudience",
        label: "Target Audience",
        type: "text",
        placeholder: "Who are you emailing?",
        required: true,
      },
      {
        id: "keyMessage",
        label: "Key Message",
        type: "textarea",
        placeholder: "What's the main point of your email?",
        required: true,
        rows: 2,
      },
    ],
    promptTemplate: (data) =>
      `Generate 10 high-converting email subject lines for:

Purpose: ${data.emailPurpose}
Audience: ${data.targetAudience}
Key Message: ${data.keyMessage}

Include:
1. Various styles (curiosity, urgency, value-based, personalized)
2. A/B testing recommendations
3. Predicted open rate potential
4. Best practices applied`,
  },
  {
    id: 16,
    title: "Product Description Generator",
    subtitle: "Create compelling product descriptions that convert",
    description:
      "Generate persuasive, conversion-optimized product descriptions with AI.",
    category: "E-commerce Tools",
    badge: "E-commerce Tools",
    color: "indigo",
    icon: "ShoppingBag",
    formFields: [
      {
        id: "productName",
        label: "Product Name",
        type: "text",
        placeholder: "Enter product name",
        required: true,
      },
      {
        id: "features",
        label: "Key Features",
        type: "textarea",
        placeholder: "List main features (one per line or comma-separated)",
        required: true,
        rows: 4,
      },
      {
        id: "targetAudience",
        label: "Target Audience",
        type: "text",
        placeholder: "Who is this product for?",
        required: true,
      },
    ],
    promptTemplate: (data) =>
      `Generate a compelling product description for:

Product: ${data.productName}
Features: ${data.features}
Target Audience: ${data.targetAudience}

Include:
1. Attention-grabbing headline
2. Persuasive description (150-200 words)
3. Feature highlights with benefits
4. Strong call-to-action
5. SEO-optimized keywords`,
  },
];

const categories = [
  {
    id: 1,
    label: "All",
    value: "all",
    borderColor: "border-white",
    textColor: "text-white",
    bgColor: "bg-white",
    active: true,
    activeBgColor: "bg-white",
  },
  {
    id: 2,
    label: "Content Creation",
    value: "content-creation",
    borderColor: "border-blue-500",
    textColor: "hover:text-blue-400",
    activeBgColor: "bg-blue-500",
  },
  {
    id: 3,
    label: "Content Verification",
    value: "content-verification",
    borderColor: "border-green-500",
    textColor: "hover:text-green-400",
    activeBgColor: "bg-green-500",
  },
  {
    id: 4,
    label: "SEO Tools",
    value: "seo-tools",
    borderColor: "border-purple-500",
    textColor: "hover:text-purple-400",
    activeBgColor: "bg-purple-500",
  },
  {
    id: 5,
    label: "Text Analysis",
    value: "text-analysis",
    borderColor: "border-orange-500",
    textColor: "hover:text-orange-400",
    activeBgColor: "bg-orange-500",
  },
  {
    id: 6,
    label: "Developer Tools",
    value: "developer-tools",
    borderColor: "border-cyan-500",
    textColor: "hover:text-cyan-400",
    activeBgColor: "bg-cyan-500",
  },
  {
    id: 7,
    label: "Legal Tools",
    value: "legal-tools",
    borderColor: "border-red-500",
    textColor: "hover:text-red-400",
    activeBgColor: "bg-red-500",
  },
  {
    id: 8,
    label: "Design Tools",
    value: "design-tools",
    borderColor: "border-pink-500",
    textColor: "hover:text-pink-400",
    activeBgColor: "bg-pink-500",
  },
  {
    id: 9,
    label: "Marketing Tools",
    value: "marketing-tools",
    borderColor: "border-yellow-500",
    textColor: "hover:text-yellow-400",
    activeBgColor: "bg-yellow-500",
  },
  {
    id: 10,
    label: "E-commerce Tools",
    value: "ecommerce-tools",
    borderColor: "border-indigo-500",
    textColor: "hover:text-indigo-400",
    activeBgColor: "bg-indigo-500",
  },
];

const Card = [
  {
    id: 1,
    value: "16+",
    title: "AI-Powered Tools",
  },
  {
    id: 2,
    value: "100%",
    title: "Free to Use",
  },
  {
    id: 3,
    value: "24/7",
    title: "Available",
  },
];

// Icon mapping object
const iconMap = {
  PenTool,
  Search,
  Tag,
  BarChart,
  FileText,
  Target,
  Link,
  Shield,
  ClipboardList,
  Key,
  Palette,
  Rainbow,
  Brain,
  Mail,
  Send,
  ShoppingBag,
};

// Color mapping for dynamic theming
const colorMap = {
  blue: {
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    icon: "text-blue-400 bg-blue-500/10",
    hover: "hover:border-blue-500/50 hover:shadow-blue-500/20",
    button: "bg-blue-500 hover:bg-blue-600",
  },
  green: {
    badge: "border-green-500/30 bg-green-500/10 text-green-400",
    icon: "text-green-400 bg-green-500/10",
    hover: "hover:border-green-500/50 hover:shadow-green-500/20",
    button: "bg-green-500 hover:bg-green-600",
  },
  purple: {
    badge: "border-purple-500/30 bg-purple-500/10 text-purple-400",
    icon: "text-purple-400 bg-purple-500/10",
    hover: "hover:border-purple-500/50 hover:shadow-purple-500/20",
    button: "bg-purple-500 hover:bg-purple-600",
  },
  orange: {
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    icon: "text-orange-400 bg-orange-500/10",
    hover: "hover:border-orange-500/50 hover:shadow-orange-500/20",
    button: "bg-orange-500 hover:bg-orange-600",
  },
  cyan: {
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    icon: "text-cyan-400 bg-cyan-500/10",
    hover: "hover:border-cyan-500/50 hover:shadow-cyan-500/20",
    button: "bg-cyan-500 hover:bg-cyan-600",
  },
  red: {
    badge: "border-red-500/30 bg-red-500/10 text-red-400",
    icon: "text-red-400 bg-red-500/10",
    hover: "hover:border-red-500/50 hover:shadow-red-500/20",
    button: "bg-red-500 hover:bg-red-600",
  },
  pink: {
    badge: "border-pink-500/30 bg-pink-500/10 text-pink-400",
    icon: "text-pink-400 bg-pink-500/10",
    hover: "hover:border-pink-500/50 hover:shadow-pink-500/20",
    button: "bg-pink-500 hover:bg-pink-600",
  },
  yellow: {
    badge: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
    icon: "text-yellow-400 bg-yellow-500/10",
    hover: "hover:border-yellow-500/50 hover:shadow-yellow-500/20",
    button: "bg-yellow-500 hover:bg-yellow-600",
  },
  indigo: {
    badge: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
    icon: "text-indigo-400 bg-indigo-500/10",
    hover: "hover:border-indigo-500/50 hover:shadow-indigo-500/20",
    button: "bg-indigo-500 hover:bg-indigo-600",
  },
};

// ============================================
// GPT API Integration Function
// ============================================
const callGPTAPI = async (prompt) => {
  try {
    const response = await fetch("/api/gpt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error("Failed to get response from GPT");
    }

    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error("GPT API Error:", error);
    throw error;
  }
};

const Page = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTool, setSelectedTool] = useState(null);
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCategoryClick = (value) => {
    setActiveCategory(value);
  };

  const handleToolClick = (item) => {
    setSelectedTool(item);
    setFormData({});
    setResult(null);
    setError(null);

    // Scroll to form smoothly
    setTimeout(() => {
      document.getElementById("tool-form-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleInputChange = (fieldId, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // Generate prompt using the tool's template
      const prompt = selectedTool.promptTemplate(formData);

      // Call GPT API
      const gptResult = await callGPTAPI(prompt);

      setResult(gptResult);
    } catch (err) {
      setError(
        err.message || "An error occurred while processing your request",
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Filter data based on active category
  const filteredData =
    activeCategory === "all"
      ? Data
      : Data.filter(
          (item) =>
            item.category ===
            categories.find((cat) => cat.value === activeCategory)?.label,
        );

  return (
    <div>
      {/* Hero Section */}
      <div className="relative w-full bg-[#0A0E1A] h-[430px] md:h-[360px] mt-10">
        <DotGrid
          className="absolute inset-0 z-0"
          dotSize={2}
          gap={15}
          baseColor="#111827"
          activeColor="#F3F4F6"
          proximity={60}
          shockRadius={50}
          shockStrength={5}
          resistance={750}
          returnDuration={1}
        />

        <div className="absolute inset-0 z-10 max-w-7xl mx-auto flex items-center justify-center flex-col gap-2 p-4">
          <div className="my-7 overflow-hidden w-full">
            <SmallSwiper />
          </div>
          <div className="h-auto w-auto max-w-xs">
            <h6 className="text-[#F3F4F6] text-center text-xs md:text-sm border-[#111827] bg-[#111827] border-2 rounded-full px-4 py-1 font-semibold">
              <p style={{ textIndent: "-1em", paddingLeft: "1em" }}>
                &bull; 16+ AI-Powered Tools Available
              </p>
            </h6>
          </div>

          <h1 className="text-[#9CA3AF] text-3xl sm:text-5xl md:text-6xl font-extrabold max-w-3xl mx-auto text-center leading-tight">
            Tools Stack for <br />{" "}
            <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              AI Founders
            </span>
          </h1>

          <h2 className="text-[#9CA3AF] text-sm md:text-xl max-w-2xl mx-auto text-center">
            Post‑Launch Tools Stack for AI Founders and Developers
          </h2>

          <p className="text-[#9CA3AF] text-sm md:text-base max-w-2xl mx-auto text-center">
            Transform your workflow with our comprehensive suite of AI-powered
            tools. From content creation to SEO optimization, everything you
            need to scale your business efficiently.
          </p>
          <div>
            <div className="space-x-3 text-[#9CA3AF] text-sm">
              <span>
                <Zap className="inline text-green-400 p-1" />
                All tools Supercharged by our Powerful AI
              </span>

              <span>
                <Gift className="inline text-blue-400 p-1" />
                Free to use
              </span>

              <span>
                <Award className="inline text-purple-400 p-1" />
                Professional results
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto my-15 flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 px-4">
        {Card.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center justify-center gap-2 p-6
                         w-full sm:w-[250px] md:w-[280px]
                         border border-[#111827] rounded-lg bg-[#111827] hover:border-[#1b58ad] transition-colors"
          >
            <h3 className="text-[#F3F4F6] text-2xl md:text-3xl font-bold">
              {item.value}
            </h3>
            <p className="text-[#9CA3AF] text-sm md:text-base text-center">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* Category Filters */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-10 px-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`${
              activeCategory === cat.value
                ? cat.activeBgColor + " text-black font-bold"
                : ""
            } p-2 rounded-lg border text-sm ${cat.borderColor} ${cat.textColor} transition`}
            onClick={() => handleCategoryClick(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10 px-4">
        {filteredData.map((item) => {
          const IconComponent = iconMap[item.icon];
          const colors = colorMap[item.color] || colorMap.purple;

          return (
            <div
              key={item.id}
              className={`relative bg-linear-to-br from-[#111827] to-[#0A0E1A] 
              border border-[#1F2937] rounded-2xl p-6 
              transition-all duration-300 ${colors.hover}
              hover:shadow-xl hover:-translate-y-1 
              group cursor-pointer overflow-hidden`}
              onClick={() => handleToolClick(item)}
            >
              <div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <span
                className={`absolute top-4 right-4 text-xs font-medium px-3 py-1.5 rounded-full 
                border backdrop-blur-sm ${colors.badge} z-10`}
              >
                {item.badge}
              </span>

              <div
                className={`mb-5 w-12 h-12 rounded-xl ${colors.icon} 
                flex items-center justify-center
                transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
              >
                {IconComponent ? (
                  <IconComponent size={24} strokeWidth={2} />
                ) : null}
              </div>

              <h3 className="text-white text-xl font-bold group-hover:text-gray-100 transition-colors">
                {item.title}
              </h3>
              <p className="text-white text-sm mb-6 leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors">
                {item.subtitle}
              </p>

              <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors">
                {item.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-[#1F2937] group-hover:border-gray-700 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-gray-400 transition-colors" />
                  <span className="text-gray-500 text-sm font-medium group-hover:text-gray-400 transition-colors">
                    {item.formFields?.length || 0} Input
                    {item.formFields?.length > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-gray-500 group-hover:text-gray-300 transition-all">
                  <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore
                  </span>
                  <ArrowRight
                    size={18}
                    className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Form Section */}
      {selectedTool && (
        <div
          id="tool-form-section"
          className="max-w-4xl mx-auto my-20 px-4 scroll-mt-10 "
        >
          <div className=" bg-linear-to-r from-[#1a1f2e] to-[#0f1419]  border border-[#1F2937]/50 rounded-2xl overflow-hidden shadow-2xl">
            {/* Form Header - Matching the image style */}
            <div className="bg-linear-to-r from-[#1a1f2e] to-[#0f1419] p-6 ">
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl ${colorMap[selectedTool.color].icon} ring-2 ring-white/10`}
                >
                  {React.createElement(iconMap[selectedTool.icon], {
                    size: 28,
                    strokeWidth: 2.5,
                  })}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-bold text-white">
                      {selectedTool.title}
                    </h2>
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                  </div>
                  <p className="text-gray-400 text-sm mb-2">
                    {selectedTool.subtitle}
                  </p>
                  <span
                    className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${colorMap[selectedTool.color].badge}`}
                  >
                    {selectedTool.badge}
                  </span>
                </div>
              </div>
            </div>

            {/* About This Tool Section - Like in the image */}
            <div className=" m-5 p-6 border border-[#1F2937]/50 rounded-lg bg-[#0A0E1A]">
              <h3 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
                <span className="text-lg">✨</span> About This Tool
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {selectedTool.description}
              </p>
            </div>

            {/* Configuration Section - Like in the image */}
            <div className="p-6">
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <span className="text-lg">⚙️</span> Configuration
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {selectedTool.formFields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      {field.label}{" "}
                      {field.required && (
                        <span className="text-red-400">*</span>
                      )}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        rows={field.rows || 4}
                        className="w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg p-3 text-white 
                                 placeholder-gray-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 
                                 outline-none transition text-sm resize-none"
                        placeholder={field.placeholder}
                        required={field.required}
                        value={formData[field.id] || ""}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                    ) : field.type === "select" ? (
                      <select
                        className="w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg p-3 text-white 
                                 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 
                                 outline-none transition text-sm"
                        required={field.required}
                        value={formData[field.id] || ""}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      >
                        <option value="" className="bg-[#0A0E1A]">
                          {field.placeholder || `Select ${field.label}`}
                        </option>
                        {field.options?.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#0A0E1A]"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        className="w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg p-3 text-white 
                                 placeholder-gray-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 
                                 outline-none transition text-sm"
                        placeholder={field.placeholder}
                        required={field.required}
                        min={field.min}
                        max={field.max}
                        pattern={field.pattern}
                        value={formData[field.id] || ""}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                    )}

                    {field.helpText && (
                      <p className="text-xs text-gray-500 mt-1">
                        {field.helpText}
                      </p>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 rounded-lg font-semibold text-black transition-all 
                           active:scale-[0.98] flex items-center justify-center gap-2
                           ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg"}
                           ${colorMap[selectedTool.color].button}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Complete Task
                    </>
                  )}
                </button>
              </form>

              {/* Error Display */}
              {error && (
                <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {/* Result Display */}
              {result && (
                <div className="mt-6 p-6 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <h4 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                    <Sparkles size={18} />
                    Result
                  </h4>
                  <div className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
                    {result}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
