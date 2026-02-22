'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Calendar, Clock, User, ArrowRight } from 'lucide-react';

const getCategoryColor = (category) => {
  const colors = {
    'Tutorial': 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    'Machine Learning': 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/30',
    'Computer Vision': 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    'Tools': 'bg-green-500/10 text-green-400 border-green-500/30',
    'News': 'bg-red-500/10 text-red-400 border-red-500/30'
  };
  return colors[category] || 'bg-gray-500/10 text-gray-400 border-gray-500/30';
};

export default function BlogsPage() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [toolFilter, setToolFilter] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const authorName = typeof post.author === 'string' ? post.author : post.author?.name || '';
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         authorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !tagFilter || post.tags.includes(tagFilter);
    const matchesTool = !toolFilter || post.tools.includes(toolFilter);

    return matchesSearch && matchesTag && matchesTool;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setTagFilter('');
    setToolFilter('');
  };
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('/api/blogs');
        const response = await res.json();
        console.log("Fetched blogs:", response);
        setBlogPosts(Array.isArray(response.data) ? response.data : []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setBlogPosts([]);
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);
  return (
    <div className="min-h-screen bg-[#0A0E1A] text-[#F3F4F6]">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-[#3B82F6]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-[#60A5FA]/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-[#F3F4F6]">AI </span>
            <span className="bg-linear-to-r from-[#3B82F6] via-[#60A5FA] to-[#3B82F6] bg-clip-text text-transparent">
              Blogs
            </span>
          </h1>
          <p className="text-[#9CA3AF] text-base md:text-lg max-w-2xl mx-auto">
            Stay updated with the latest AI tools news, comprehensive guides, and tutorials
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 p-6 bg-[#111827] border border-[#1F2937] rounded-2xl">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
            <input 
              type="text" 
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#0A0E1A] border border-[#1F2937] rounded-xl text-[#F3F4F6] placeholder-[#6B7280] focus:outline-none focus:border-[#3B82F6] transition-all"
            />
          </div>
          <select 
            className="px-6 py-3 bg-[#0A0E1A] border border-[#1F2937] rounded-xl text-[#F3F4F6] focus:outline-none focus:border-[#3B82F6] transition-all cursor-pointer min-w-[200px]"
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          >
            <option value="" className="bg-[#111827]">All Tags</option>
            <option value="machine-learning" className="bg-[#111827]">Machine Learning</option>
            <option value="nlp" className="bg-[#111827]">Natural Language Processing</option>
            <option value="computer-vision" className="bg-[#111827]">Computer Vision</option>
            <option value="tools" className="bg-[#111827]">AI Tools</option>
            <option value="tutorial" className="bg-[#111827]">Tutorial</option>
            <option value="news" className="bg-[#111827]">News</option>
          </select>
          <select 
            className="px-6 py-3 bg-[#0A0E1A] border border-[#1F2937] rounded-xl text-[#F3F4F6] focus:outline-none focus:border-[#3B82F6] transition-all cursor-pointer min-w-[200px]"
            value={toolFilter}
            onChange={(e) => setToolFilter(e.target.value)}
          >
            <option value="" className="bg-[#111827]">All Tools</option>
            <option value="chatgpt" className="bg-[#111827]">ChatGPT</option>
            <option value="claude" className="bg-[#111827]">Claude</option>
            <option value="midjourney" className="bg-[#111827]">Midjourney</option>
            <option value="stable-diffusion" className="bg-[#111827]">Stable Diffusion</option>
            <option value="tensorflow" className="bg-[#111827]">TensorFlow</option>
          </select>
          <button 
            onClick={clearFilters}
            className="px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl font-semibold transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3B82F6]/30 flex items-center justify-center gap-2"
          >
            Clear Filters
          </button>
        </div>

        {/* Blogs Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-2 border-[#1F2937] border-t-[#3B82F6] rounded-full animate-spin" />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-[#111827] border border-[#1F2937] rounded-2xl">
            <h2 className="text-xl text-[#9CA3AF] mb-4">No blog posts found matching your criteria.</h2>
            <button 
              onClick={clearFilters}
              className="px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl font-semibold transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <Link href={`/blogs/${post.slug}`} key={index}>
                <div 
                  className="group bg-[#111827] border border-[#1F2937] rounded-xl overflow-hidden hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full flex flex-col"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image Area - Fixed Height */}
                  <div className="relative h-48 bg-[#0A0E1A] overflow-hidden shrink-0">
                    <img src={post.thumbnail.url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                    <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wide border ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                  </div>

                  {/* Content - Flexible Height */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs text-[#9CA3AF] mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime} min
                      </span>
                    </div>
                    <h2 className="text-lg font-bold mb-2 text-[#F3F4F6] group-hover:text-[#60A5FA] transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#1F2937] mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#0A0E1A] border border-[#1F2937] flex items-center justify-center overflow-hidden shrink-0">
                          {post.author?.image ? (
                            <img src={post.author.image} alt={post.author?.name || 'Author'} className="w-full h-full object-cover" />
                          ) : (
                            <User className="w-4 h-4 text-[#9CA3AF]" />
                          )}
                        </div>
                        <span className="font-medium text-sm text-[#F3F4F6]">{typeof post.author === 'string' ? post.author : post.author?.name}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#3B82F6] group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}