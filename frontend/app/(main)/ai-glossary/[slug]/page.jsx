import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Lightbulb,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import { glossaryTerms } from "@/Data/glossaryTerms";
import { notFound } from "next/navigation";
import ShareButton from "@/components/Share/ShareButton";

async function page({ params }) {
  const { slug } = await params;
  const Data = glossaryTerms.find((term) => term.slug === slug);

  if (!Data) {
    notFound();
  }

  const relatedTermsData = Data.relatedTerms
    ? glossaryTerms.filter((t) => Data.relatedTerms?.includes(t.term))
    : [];

  const getBadgeColor = (badge) => {
    const colors = {
      Popular: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      Trending: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      Essential: "bg-green-500/10 text-green-400 border-green-500/30",
      New: "bg-pink-500/10 text-pink-400 border-pink-500/30",
      Legal: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    };
    return colors[badge] || "bg-gray-500/10 text-gray-400 border-gray-500/30";
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white">
      {/* Header with Back Button */}
      <div className="border-b border-[#111827] px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/ai-glossary"
            className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-br from-[#3B82F6]/10 to-transparent border border-[#3B82F6]/30  rounded-lg hover:border-[#3B82F6] hover:bg-[#111827]/80 transition-all text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Glossary
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title Section */}
            <div className="relative">
              {/* linear background */}
              <div className="absolute inset-0 bg-linear-to-r from-[#3B82F6]/10 to-transparent rounded-2xl blur-3xl" />

              <div className="relative bg-linear-to-br from-[#3B82F6]/10 to-transparent border border-[#3B82F6]/30  rounded-2xl p-8">
                <div className="flex items-start justify-between mb-4">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white pr-4">
                    {Data.term}
                  </h1>
                  {Data.badge && (
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap ${getBadgeColor(Data.badge)}`}
                    >
                      {Data.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg text-[#3B82F6] text-sm font-medium">
                    {Data.category}
                  </span>
                </div>

                <p className="text-[#9CA3AF] text-lg leading-relaxed">
                  {Data.description}
                </p>
              </div>
            </div>

            {/* Detailed Explanation */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 hover:border-[#3B82F6]/50 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
                  <BookOpen className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Detailed Explanation
                </h2>
              </div>

              <div className="text-[#9CA3AF] leading-relaxed space-y-4 whitespace-pre-line">
                {Data.detailedDescription}
              </div>
            </div>

            {/* Use Cases */}
            {Data.useCases && Data.useCases.length > 0 && (
              <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 hover:border-[#3B82F6]/50 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Use Cases</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Data.useCases.map((useCase, index) => (
                    <div
                      key={index}
                      className="bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 hover:border-[#3B82F6] transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                        <p className="text-[#9CA3AF] group-hover:text-white transition-colors">
                          {useCase}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Examples */}
            {Data.examples && Data.examples.length > 0 && (
              <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 hover:border-[#3B82F6]/50 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    Real-World Examples
                  </h2>
                </div>

                <ul className="space-y-4">
                  {Data.examples.map((example, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-4 bg-[#0A0E1A] border border-[#1F2937] rounded-xl hover:border-[#3B82F6] transition-all group"
                    >
                      <span className="text-[#3B82F6] font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
                        {index + 1}.
                      </span>
                      <span className="text-[#9CA3AF] group-hover:text-white transition-colors">
                        {example}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              {/* Quick Info Card */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  Quick Info
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">
                      Category
                    </p>
                    <p className="text-white font-semibold">{Data.category}</p>
                  </div>
                  {Data.badge && (
                    <div>
                      <p className="text-xs text-[#9CA3AF] uppercase tracking-wider mb-2">
                        Status
                      </p>
                      <span
                        className={`inline-block px-3 py-1.5 rounded-lg text-sm font-semibold border ${getBadgeColor(Data.badge)}`}
                      >
                        {Data.badge}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Related Terms */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  Related Terms
                </h3>
                <p className="text-sm text-[#9CA3AF] mb-6">
                  Explore related concepts in {Data.category}
                </p>

                <div className="space-y-3">
                  {relatedTermsData.map((relatedTerm) => (
                    <Link
                      key={relatedTerm.id}
                      href={`/ai-glossary/${relatedTerm.slug}`}
                      className="block bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 hover:border-[#3B82F6] hover:shadow-lg hover:shadow-[#3B82F6]/10 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-sm text-white group-hover:text-[#60A5FA] transition-colors pr-2">
                          {relatedTerm.term}
                        </h4>
                        <ExternalLink className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#3B82F6] shrink-0" />
                      </div>
                      <p className="text-xs text-[#9CA3AF] line-clamp-2">
                        {relatedTerm.description}
                      </p>
                    </Link>
                  ))}

                  {/* Related term names not in data */}
                  {Data.relatedTerms &&
                    Data.relatedTerms
                      .filter(
                        (rt) =>
                          !relatedTermsData.find((rtd) => rtd.term === rt),
                      )
                      .map((relatedTermName, index) => (
                        <div
                          key={`name-${index}`}
                          className="block bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 opacity-60"
                        >
                          <h4 className="font-semibold text-sm text-white mb-2">
                            {relatedTermName}
                          </h4>
                          <p className="text-xs text-[#9CA3AF]">Coming soon</p>
                        </div>
                      ))}

                  {/* Similar category terms if no related terms */}
                  {(!Data.relatedTerms || relatedTermsData.length === 0) && (
                    <>
                      {glossaryTerms
                        .filter(
                          (t) =>
                            t.category === Data.category && t.id !== Data.id,
                        )
                        .slice(0, 5)
                        .map((similarTerm) => (
                          <Link
                            key={similarTerm.id}
                            href={`/ai-glossary/${similarTerm.slug}`}
                            className="block bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 hover:border-[#3B82F6] hover:shadow-lg hover:shadow-[#3B82F6]/10 transition-all group"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-sm text-white group-hover:text-[#60A5FA] transition-colors pr-2">
                                {similarTerm.term}
                              </h4>
                              <ExternalLink className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#3B82F6] shrink-0" />
                            </div>
                            <p className="text-xs text-[#9CA3AF] line-clamp-2">
                              {similarTerm.description}
                            </p>
                          </Link>
                        ))}
                    </>
                  )}
                </div>
              </div>

              {/* Share Card */}
              <div className="bg-linear-to-br from-[#3B82F6]/10 to-transparent border border-[#3B82F6]/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  Found this helpful?
                </h3>
                <p className="text-sm text-[#9CA3AF] mb-4">
                  Share this term with others
                </p>

                <ShareButton slug={`/ai-glossary/${Data.slug}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
