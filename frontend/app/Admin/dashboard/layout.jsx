"use client";
import "../../globals.css";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";
import AdminNavbar from "@/components/Sections/Navbar/AdminNavbar";

const NAV_ITEMS = [
  {
    name: "Dashboard",
    href: "/Admin/dashboard",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    name: "Tools",
    href: "/Admin/dashboard/tools",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    name: "Users",
    href: "/Admin/dashboard/User",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    name: "Add Tools",
    href: "/Admin/dashboard/UploadTools",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    name: "Add Single Tool",
    href: "/Admin/dashboard/AddSingleTool",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    name: "Messages",
    href: "/Admin/dashboard/Messages",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    name: "Reviews",
    href: "/Admin/dashboard/reviews",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    name: "Blog",
    href: "/Admin/dashboard/blog",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
];

const PROTECTED = [
  "/Admin/dashboard",
  "/Admin/dashboard/tools",
  "/Admin/dashboard/User",
  "/Admin/dashboard/UploadTools",
  "/Admin/dashboard/AddSingleTool",
  "/Admin/dashboard/Messages",
];

export default function AdminLayout({ children }) {
  const router   = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isProtected = PROTECTED.includes(pathname);

  useEffect(() => {
    if (!isProtected) return;
    const token = localStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try {
      const decoded = jwtDecode(token);
      if (decoded.role !== "admin") router.replace("/");
    } catch {
      localStorage.removeItem("token");
      router.replace("/login");
    }
  }, [isProtected, router]);

  const SW = collapsed ? 68 : 240; // sidebar width in px

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap');

        .admin-root * { font-family: 'DM Sans', sans-serif; }
        .admin-mono   { font-family: 'DM Mono', monospace; }

        /* ─── Sidebar panel ─────────────────────────────── */
        .sidebar-glass {
          background: linear-gradient(180deg, #0B1020 0%, #080C18 100%);
          border-right: 1px solid rgba(59,130,246,0.09);
          /* FIX: clean, non-distracting shadow */
          box-shadow: 2px 0 12px rgba(0,0,0,0.35);
        }

        /* FIX: overflow:hidden clips any child that would spill during transition */
        .sidebar-anim {
          transition: width 0.22s cubic-bezier(0.4,0,0.2,1);
          overflow: hidden;
        }

        /* ─── Active nav ────────────────────────────────── */
        .nav-active {
          background: linear-gradient(90deg, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0.03) 100%);
          border: 1px solid rgba(59,130,246,0.22);
          box-shadow: 0 0 12px rgba(59,130,246,0.07);
          color: #F3F4F6;
        }
        .nav-active .nav-icon-wrap {
          background: rgba(59,130,246,0.18);
          color: #60A5FA;
          box-shadow: 0 0 10px rgba(59,130,246,0.25);
        }
        .nav-active .nav-dot {
          background: #3B82F6;
          box-shadow: 0 0 6px #3B82F6;
          opacity: 1;
        }

        /* ─── Idle nav ──────────────────────────────────── */
        .nav-idle {
          border: 1px solid transparent;
          color: #6B7280;
          transition: all 0.15s ease;
        }
        .nav-idle:hover {
          background: rgba(255,255,255,0.03);
          border-color: rgba(59,130,246,0.09);
          color: #D1D5DB;
        }
        .nav-idle:hover .nav-icon-wrap {
          color: #9CA3AF;
          background: rgba(255,255,255,0.05);
        }

        /* ─── Icon wrapper ──────────────────────────────── */
        .nav-icon-wrap {
          width: 30px; height: 30px;
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s ease;
          background: rgba(255,255,255,0.03);
          color: #6B7280;
        }

        /* ─── Nav dot ───────────────────────────────────── */
        .nav-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #2D3748;
          flex-shrink: 0;
          opacity: 0.5;
          transition: all 0.15s ease;
        }

        /* ─── Divider ───────────────────────────────────── */
        .nav-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59,130,246,0.09), transparent);
          margin: 5px 4px;
        }

        /* ─── Main area ─────────────────────────────────── */
        .main-area {
          background:
            radial-gradient(ellipse 50% 30% at 75% 6%, rgba(59,130,246,0.028) 0%, transparent 65%),
            #020617;
        }
        .main-anim { transition: margin-left 0.22s cubic-bezier(0.4,0,0.2,1); }

        /* ─── Tooltip (collapsed state only) ───────────── */
        .nav-tooltip {
          position: absolute;
          left: calc(100% + 10px);
          top: 50%; transform: translateY(-50%);
          background: #0F172A;
          border: 1px solid rgba(59,130,246,0.18);
          color: #E5E7EB;
          font-size: 12px; font-weight: 500;
          padding: 5px 10px;
          border-radius: 7px;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.12s ease;
          z-index: 200;
          box-shadow: 0 4px 14px rgba(0,0,0,0.5);
        }
        /* Arrow */
        .nav-tooltip::before {
          content: '';
          position: absolute;
          left: -4px; top: 50%;
          transform: translateY(-50%) rotate(45deg);
          width: 7px; height: 7px;
          background: #0F172A;
          border-left: 1px solid rgba(59,130,246,0.18);
          border-bottom: 1px solid rgba(59,130,246,0.18);
        }
        .has-tooltip:hover .nav-tooltip { opacity: 1; }

        /*
         * FIX — label text fade using max-width + opacity transition.
         * This is the correct technique: setting width to 0 in a flex
         * container doesn't collapse the element; max-width does.
         */
        .label-slide {
          overflow: hidden;
          white-space: nowrap;
          transition:
            max-width 0.22s cubic-bezier(0.4,0,0.2,1),
            opacity   0.15s ease;
        }
        .label-slide.open  { max-width: 180px; opacity: 1; }
        .label-slide.shut  { max-width: 0;     opacity: 0; }
      `}</style>

      <div className="admin-root min-h-screen bg-[#020617] text-[#F3F4F6]">

        {/* ── Navbar ───────────────────────────────────── */}
        <AdminNavbar className="fixed top-0 left-0 w-full z-50" />

        <div className="flex  ">

          {/* ── Sidebar ──────────────────────────────────── */}
          <aside
            className="sidebar-glass sidebar-anim fixed top-16 left-0 z-40 flex flex-col min-h-[calc(100vh-64px)] "
            style={{ width: SW }}
          >
            {/* Brand row */}
            <div className="flex items-center justify-between px-3 py-4 border-b border-[rgba(59,130,246,0.07)] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Logo mark */}
                <div
                  className="shrink-0 w-8 h-8 rounded-[9px] flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg,#3B82F6,#1D4ED8)",
                    boxShadow: "0 3px 10px rgba(59,130,246,0.32)",
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                {/* Title — FIX: max-width slide */}
                <div className={`label-slide ${collapsed ? "shut" : "open"}`}>
                  <p className="text-sm font-semibold text-white leading-none">Admin Panel</p>
                  <p className="admin-mono text-[10px] text-[#4B5563] mt-0.5 leading-none">Control Center</p>
                </div>
              </div>

              {/* Collapse toggle */}
              <button
                onClick={() => setCollapsed(c => !c)}
                aria-label="Toggle sidebar"
                className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center cursor-pointer transition-all
                           border border-[rgba(59,130,246,0.15)] bg-[rgba(59,130,246,0.06)]
                           text-[#60A5FA] hover:bg-[rgba(59,130,246,0.15)] hover:border-[rgba(59,130,246,0.32)]"
              >
                <svg
                  viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                  className="w-3 h-3"
                  style={{ transform: collapsed ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.22s ease" }}
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            </div>

            {/* Section label */}
            <div className={`label-slide px-4 pt-5 pb-1 ${collapsed ? "shut" : "open"}`}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2D3748]">
                Navigation
              </p>
            </div>
            {collapsed && <div className="pt-3 shrink-0" />}

            {/* Nav — FIX: overflow-y scroll, overflow-x visible for tooltips */}
            <nav
              className="flex-1 px-2 space-y-0.5 pb-4"
              style={{ overflowY: "auto", overflowX: "visible" }}
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive    = pathname === item.href;
                const showDivider = idx === 6; // divider before Reviews

                return (
                  <div key={item.name}>
                    {showDivider && <div className="nav-divider" />}

                    {/* has-tooltip wrapper must be relative */}
                    <div className="relative has-tooltip">
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2.5 px-2 py-2 rounded-xl ${isActive ? "nav-active" : "nav-idle"}`}
                      >
                        {/* Icon — always shown */}
                        <div className="nav-icon-wrap">{item.icon}</div>

                        {/* Label — FIX: max-width slide so it truly disappears */}
                        <span className={`label-slide text-sm font-medium leading-none flex-1 ${collapsed ? "shut" : "open"}`}>
                          {item.name}
                        </span>

                        {/* Dot — FIX: only rendered when expanded */}
                        {!collapsed && <span className="nav-dot" />}
                      </Link>

                      {/* Tooltip — only when sidebar is collapsed */}
                      {collapsed && <span className="nav-tooltip">{item.name}</span>}
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* User strip */}
            <div className="border-t border-[rgba(59,130,246,0.07)] px-2 py-3 shrink-0 ">
              {collapsed ? (
                <div className="flex justify-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: "linear-gradient(135deg,#3B82F6,#1D4ED8)" }}
                  >
                    A
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 px-1">
                  <div
                    className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#3B82F6,#1D4ED8)" }}
                  >
                    A
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#E5E7EB] truncate leading-none">Administrator</p>
                    <p className="admin-mono text-[10px] text-[#4B5563] truncate mt-0.5">admin@panel.com</p>
                  </div>
                  <button
                    onClick={() => { localStorage.removeItem("token"); router.replace("/login"); }}
                    title="Sign out"
                    className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all
                               text-[#EF4444] border border-[rgba(239,68,68,0.16)] bg-[rgba(239,68,68,0.05)]
                               hover:bg-[rgba(239,68,68,0.12)] hover:border-[rgba(239,68,68,0.32)]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* ── Main ─────────────────────────────────────── */}
          <main
            className="main-area main-anim flex-1 min-h-[calc(100vh-64px)]"
            style={{ marginLeft: SW }}
          >
            <div className="px-6 py-10 ">
              {children}
            </div>
          </main>

        </div>
      </div>
    </>
  );
}