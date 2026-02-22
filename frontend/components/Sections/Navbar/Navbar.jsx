"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import { ChartBarStacked, Home, Search, User } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut } from "lucide-react";
import { Bookmark } from "lucide-react";
import { Plus } from "lucide-react";
import { BadgeDollarSign } from "lucide-react";
import { Menu } from "lucide-react";
import { useSelector } from "react-redux";
import { categories } from "@/Data/CatagoriesData";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const path = usePathname();

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const freeToolsRef = useRef(null);
  const categoriesRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  const freeToolsItems = [
    "3D Printer",
    "A/B Testing",
    "AI Assistants",
    "API",
    "Adult Coloring Books",
    "Advertising",
    "Analytics",
    "Animation",
    "App Builder",
    "Audio Editing",
    "Automation",
    "Blogging",
  ];

  const categoriesItems = [
    { id: "audio-with-ai-composition", category: "Music" },
    "Developer Tools",
    "Marketing",
    "Email",
    "Meditation",
    "SEO",
    "Health and Fitness",
    "Parrenting",
    "Software Enginerring",
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const now = Date.now() / 1000;
        if (decoded.exp && decoded.exp < now) {
          localStorage.removeItem("token");
          setUser(null);
        } else {
          setUser(decoded);
        }
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
      if (
        freeToolsRef.current &&
        !freeToolsRef.current.contains(e.target) &&
        categoriesRef.current &&
        !categoriesRef.current.contains(e.target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setOpen(false);
    window.location.href = "/";
  };

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const bookmarks = useSelector((state) => state.bookmarks.items);
  const bookmarkCount = bookmarks.length;

  const toggleMeanuBar = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setOpen(false);
  };
  return (
    <div className="bg-[#0B0F1F] shadow-[0_4px_12px_0_rgb(15_23_42/0.75)] font-bold text-[#E5E7EB] w-full sticky top-0 z-50">
      <div className="flex justify-between items-center py-4 max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image
              src="/Ai Tool Hub-02.png"
              alt="AI Tools Hub Logo"
              width={240}
              height={40}
              className="w-29 md:w-auto  h-5 md:h-10 "
            />
          </Link>
        </div>

        <div className="hidden lg:flex space-x-6 text-sm">
          <Link
            className={`hover:text-[#6D6AFF]   ${
              path === "/" && "text-[#6D6AFF]"
            } p-2 hover:bg-[#111827] rounded`}
            href="/"
          >
            Home
          </Link>
          <Link
            className={`hover:text-[#6D6AFF] p-2 hover:bg-[#111827] rounded  ${
              path === "/browser" && "text-[#6D6AFF]"
            }   `}
            href="/browser"
          >
            Browser
          </Link>

          <div className="relative" ref={freeToolsRef}>
            <button
              onClick={() => toggleDropdown("freeTools")}
              className="hover:text-[#41d7fd] p-2 hover:bg-[#111827] rounded flex items-center text-[#41d7fd]"
            >
              Free Tools
              <span
                className={`ml-1 transition-transform duration-300 ${
                  openDropdown === "freeTools" ? "rotate-180" : ""
                }`}
              >
                <ChevronDown size={18} />
              </span>
            </button>
            {/*   {openDropdown === "freeTools" && (
              <div className="absolute top-full mt-2 left-0 w-64 bg-[#0B0F1F] border-2 border-[#6D6AFF] rounded-xl shadow-2xl shadow-[#6D6AFF]/30 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gradient scrollbar-track-white/5">
                  {freeToolsItems.map((item, index) => (
                    <Link
                      key={index}
                      href="/bookmark"
                      className="block px-6 py-4 text-[#E5E7EB] border-b border-white/5 last:border-b-0 hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
                      onClick={() => setOpenDropdown(null)}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            )}Dropdown */}
          </div>

          <div className="relative" ref={categoriesRef}>
            <button
              onClick={() => toggleDropdown("categories")}
              className="hover:text-[#6D6AFF] p-2 hover:bg-[#111827] rounded flex items-center"
            >
              Categories
              <span
                className={`ml-1 transition-transform duration-300 ${
                  openDropdown === "categories" ? "rotate-180" : ""
                }`}
              >
                <ChevronDown size={18} />
              </span>
            </button>

            {openDropdown === "categories" && (
              <div className="absolute top-full mt-2 left-0 w-64 bg-[#0B0F1F] border-2 border-[#6D6AFF] rounded-xl shadow-2xl shadow-[#6D6AFF]/30 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gradient scrollbar-track-white/5">
                  {categories.map((item, index) => (
                    <Link
                      key={index}
                      href={`/categories/${item.id}`}
                      className="block px-6 py-4 text-[#E5E7EB] border-b border-white/5 last:border-b-0 hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
                      onClick={() => setOpenDropdown(null)}
                    >
                      {item.category}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            className={`hover:text-[#6D6AFF] p-2 hover:bg-[#111827] rounded  ${
              path === "/blogs" && "text-[#6D6AFF]"
            }   `}
            href="/blogs"
          >
            Blogs
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link href="/bookmark" className="relative">
            <div className="p-1 md:p-1 md:flex hidden items-center justify-center hover:text-[#6D6AFF] hover:bg-[#111827] rounded">
              <Bookmark size={20} />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#6D6AFF] text-white w-4 h-4 rounded-full flex items-center justify-center text-xs">
                  {bookmarkCount}
                </span>
              )}
            </div>
          </Link>
          <Link href="/sellyourai">
            <button className="md:flex hidden items-center gap-1 border border-[#9CA3AF] rounded px-2 py-1 md:px-3 md:py-2 text-xs md:text-sm hover:bg-[#6D6AFF]">
              <BadgeDollarSign size={18} className="md:size-5" />
              <span className="hidden md:inline">Sell Ai</span>
              <span className="md:hidden">Sell</span>
            </button>
          </Link>

          <Link href="/SubmitTools">
            <button className="md:flex hidden items-center gap-1 bg-[#6D6AFF] rounded px-2 py-1 md:px-3 md:py-2 text-xs md:text-sm hover:opacity-90">
              <Plus size={18} className="md:size-5" />
              <span className="hidden md:inline">Submit Tools</span>
              <span className="md:hidden"> Submit</span>
            </button>
          </Link>

          <button
            className="lg:hidden p-1 md:p-2 hover:opacity-80 flex items-center justify-center"
            onClick={() => toggleMeanuBar()}
          >
            <Menu size={24} />
          </button>
          {mobileMenuOpen && (
            <div
              ref={mobileMenuRef}
              className="absolute top-full left-0 right-0 bg-[#0B0F1F] border-2 border-[#6D6AFF] mt-2 mx-4 rounded-lg shadow-lg  md:hidden z-50"
            >
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <Home className="h-5 w-5" />
                  Home
                </span>
              </Link>
              <Link
                href="/browser"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Browser
                </span>
              </Link>
              <Link
                href="/ai-tools-everyday-life"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <ChartBarStacked className="h-5 w-5" />
                  Categories
                </span>
              </Link>
              <Link
                href="/bookmark"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300 items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Bookmark className="h-5 w-5" />
                  Bookmarks
                </span>
                {bookmarkCount > 0 && (
                  <span className="bg-[#6D6AFF] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
              <Link
                href="/sellyourai"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <BadgeDollarSign className="h-5 w-5" />
                  Sell Ai
                </span>
              </Link>
              <Link
                href="/SubmitTools"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Submit Tools
                </span>
              </Link>
            </div>
          )}
          <div>
            <div className="relative " ref={dropdownRef}>
              {user ? (
                <>
                  <button
                    onClick={() => {
                      setOpen(!open);
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-full hover:bg-[#6D6AFF] border border-white "
                  >
                    <User size={20} />
                  </button>

                  {open && (
                    <div className="overflow-x-auto absolute right-0 mt-2 w-48 bg-[#0B0F1F] border-2 border-[#6D6AFF] rounded-lg shadow-lg text-white">
                      <h4 className="px-4 py-2 text-sm font-medium">
                        {user.username}
                      </h4>

                      <Link
                        href="/SubmitTools/Form"
                        className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
                        onClick={() => setOpen(false)}
                      >
                        Submit Tools
                      </Link>
                      <Link
                        href="/bookmark"
                        className="block px-4 py-2  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#6D6AFF] transition-all duration-300"
                        onClick={() => setOpen(false)}
                      >
                        Tools Added
                      </Link>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-red-500  hover:bg-linear-to-r hover:from-[#6D6AFF]/10 hover:to-[#6D6AFF]/20 hover:pl-8 hover:text-[#fd181b] transition-all duration-300"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
