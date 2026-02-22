"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AdminNavbar = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.replace("/login");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-50bg-[#0A0E1A]/80 backdrop-blur border-b border-[#111827] ">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/Admin/dashboard" className="flex items-center gap-3">
          <Image
            src="/Ai Tool Hub-02.png"
            alt="AI Tools Hub"
            width={180}
            height={36}
            priority
            className="object-contain"
          />
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-[#111827] text-[#9CA3AF] border border-[#1F2937] ">
            ADMIN
          </span>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#F3F4F6] hover:shadow-[0_0_12px_rgba(59,130,246,0.45)] transition-all duration-300 "
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
