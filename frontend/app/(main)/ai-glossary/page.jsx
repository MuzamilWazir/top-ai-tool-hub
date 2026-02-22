'use client';

import React, { useState, useMemo } from 'react';
import { Search, Sparkles, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';
import { glossaryTerms } from '@/Data/glossaryTerms';

const categories = [
  'All Categories',
  'AI Accelerators',
  'AI Components and Robotics',
  'AI Fundamentals',
  'AI Governance',
  'AI & Society',
  'Artificial Intelligence',
  'Compute Vision',
  'Data Science',
  'Deep Learning',
  'Ethics & Safety',
  'Generative AI and Multimedia',
  'Language Models and Natural Language Processing',
  'Machine Learning',
  'Natural Language Processing',
  'Robotics',
  'User Testing & Concepts'
];

export default function AIGlossary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLetter, setSelectedLetter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter(term => {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           term.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || 
                             term.category === selectedCategory;
      const matchesLetter = selectedLetter === 'All' || 
                           term.term.charAt(0).toUpperCase() === selectedLetter;
      
      return matchesSearch && matchesCategory && matchesLetter;
    });
  }, [searchTerm, selectedCategory, selectedLetter]);

  const totalPages = Math.ceil(filteredTerms.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTerms = filteredTerms.slice(startIndex, endIndex);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedLetter]);

  const getBadgeColor = (badge) => {
    const colors = {
      'Popular': 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      'Trending': 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      'Essential': 'bg-green-500/10 text-green-400 border-green-500/30',
      'New': 'bg-pink-500/10 text-pink-400 border-pink-500/30',
      'Legal': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
    };
    return colors[badge] || 'bg-gray-500/10 text-gray-400 border-gray-500/30';
  };

  const getBadgeIcon = (badge) => {
    switch(badge) {
      case 'Trending': return <TrendingUp className="w-3 h-3" />;
      case 'Popular': return <Zap className="w-3 h-3" />;
      case 'Essential': return <Sparkles className="w-3 h-3" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white">
      {/* Hero Header */}
      <div className="relative border-b border-[#111827] px-4 py-16 overflow-hidden">
        {/* Background linear */}
        <div className="absolute inset-0 bg-linear-to-b from-[#3B82F6]/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block mb-4">
            <span className="text-[#F3F4F6] text-xs md:text-sm border-[#111827] bg-[#111827] border-2 rounded-full px-4 py-1 font-semibold">
              AI Knowledge Base
            </span>
          </div>
          
          <h1 className="bg-linear-to-r from-[#0a45a4] via-[#60A5FA] to-[#b3c8ea] bg-clip-text text-transparent text-4xl md:text-6xl font-extrabold mb-4">
            AI Glossary
          </h1>
          
          <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto mb-8">
            Explore comprehensive definitions and explanations of artificial intelligence terms and concepts
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" />
              <input
                type="text"
                placeholder="Search AI terms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#111827] border border-[#1F2937] rounded-lg pl-12 pr-4 py-4 text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories Filter */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold mb-4 text-[#9CA3AF] uppercase tracking-wider">
            Filter by Category
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20 scale-105'
                    : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Alphabet Filter */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold mb-4 text-[#9CA3AF] uppercase tracking-wider">
            Filter by Letter
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedLetter('All')}
              className={`w-12 h-12 rounded-lg text-sm font-bold transition-all ${
                selectedLetter === 'All'
                  ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20'
                  : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-white'
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`w-12 h-12 rounded-lg text-sm font-bold transition-all ${
                  selectedLetter === letter
                    ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20'
                    : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-white'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-sm text-[#9CA3AF]">
            Showing <span className="text-white font-semibold">{startIndex + 1}-{Math.min(endIndex, filteredTerms.length)}</span> of <span className="text-white font-semibold">{filteredTerms.length}</span> terms
          </p>
          <p className="text-sm text-[#9CA3AF]">
            Page <span className="text-white font-semibold">{currentPage}</span> of <span className="text-white font-semibold">{totalPages || 1}</span>
          </p>
        </div>

        {/* Terms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentTerms.map((term) => (
            <Link
              href={`/ai-glossary/${term.slug}`}
              key={term.id}
              className="group relative bg-[#111827] border border-[#1F2937] rounded-xl p-6 hover:border-[#3B82F6] hover:shadow-xl hover:shadow-[#3B82F6]/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* linear overlay on hover */}
              <div className="absolute inset-0 bg-linear-to-br from-[#3B82F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors pr-2">
                    {term.term}
                  </h3>
                  {term.badge && (
                    <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${getBadgeColor(term.badge)}`}>
                      {getBadgeIcon(term.badge)}
                      {term.badge}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-[#9CA3AF] mb-4">
                  <span className="text-[#3B82F6] font-medium">{term.category}</span>
                </p>
                
                <p className="text-sm text-[#9CA3AF] line-clamp-3 leading-relaxed mb-4">
                  {term.description}
                </p>
                
                <div className="flex items-center text-[#3B82F6] text-sm font-medium">
                  Learn more
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {currentTerms.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-block p-4 bg-[#111827] rounded-full mb-4">
              <Search className="w-8 h-8 text-[#9CA3AF]" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No terms found</h3>
            <p className="text-[#9CA3AF]">Try adjusting your filters or search query</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-5 py-2.5 bg-[#111827] border border-[#1F2937] rounded-lg hover:border-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm disabled:hover:border-[#1F2937]"
            >
              Previous
            </button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`w-11 h-11 rounded-lg font-semibold transition-all ${
                        currentPage === pageNumber
                          ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20'
                          : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-white'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                } else if (
                  pageNumber === currentPage - 2 ||
                  pageNumber === currentPage + 2
                ) {
                  return <span key={pageNumber} className="px-2 text-[#9CA3AF]">...</span>;
                }
                return null;
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-5 py-2.5 bg-[#111827] border border-[#1F2937] rounded-lg hover:border-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm disabled:hover:border-[#1F2937]"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}