"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Star, Eye, Bookmark, LayoutGrid, Table2,
  SquareArrowOutUpRight, Loader2, Search, SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import ToolsDeleteButton from "../Sections/DeleteButton/ToolsDeleteButton";
import ToolStatusControl from "../StatusUpdator/ToolStatusControl";

// ─── UTM helper ────────────────────────────────────────────────────────────
const getVisitUrl = (websiteUrl) => {
  try {
    const url = new URL(websiteUrl);
    url.searchParams.set("utm_source", "topaitoolhub.com");
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("ref", "topaitoolhub.com");
    return url.toString();
  } catch {
    const sep = websiteUrl?.includes("?") ? "&" : "?";
    return `${websiteUrl || ""}${sep}utm_source=topaitoolhub.com&utm_medium=referral&ref=topaitoolhub.com`;
  }
};

// ─── Status badge colours ───────────────────────────────────────────────────
const statusStyle = (status) => {
  if (status === "Active")  return { color: "#22C55E", background: "rgba(34,197,94,0.1)",  border: "1px solid rgba(34,197,94,0.25)"  };
  if (status === "Pending") return { color: "#EAB308", background: "rgba(234,179,8,0.1)", border: "1px solid rgba(234,179,8,0.25)" };
  return                           { color: "#EF4444", background: "rgba(239,68,68,0.1)",  border: "1px solid rgba(239,68,68,0.25)"  };
};

// ─── CardBack ───────────────────────────────────────────────────────────────
const CardBack = () => {
  const [tools,    setTools]    = useState([]);
  const [viewMode, setViewMode] = useState("table");
  const [page,     setPage]     = useState(1);
  const [loading,  setLoading]  = useState(false);
  const [hasMore,  setHasMore]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [total,    setTotal]    = useState(0);

  // ── Fetch ─────────────────────────────────────────────────────────────────
  // FIX 1: limit passed as string (URLSearchParams requires strings)
  // FIX 2: hasMore derived from response, not re-calculated locally
  // FIX 3: search param wired through
  const fetchTools = useCallback(async (pageNum, isNewLoad = false, searchVal = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page:  String(pageNum),   // FIX: must be string
        limit: "9",               // FIX: must be string
      });
      if (searchVal.trim()) params.set("search", searchVal.trim());

      const res  = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tools/ActiveTools?${params.toString()}`
      );
      const data = await res.json();

      if (data.success) {
        // FIX: use functional update to avoid stale closure on prev
        setTools(prev => {
          if (isNewLoad) return data.data;
          const seen = new Set(prev.map(t => t._id));
          return [...prev, ...data.data.filter(t => !seen.has(t._id))];
        });
        setHasMore(data.pagination.hasMore);
        setTotal(data.pagination.total);
      }
    } catch (err) {
      console.error("fetchTools error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Single effect for both initial load and search.
  // A ref skips the debounce on the very first render so there's
  // exactly ONE fetch on mount — no duplicate keys.
  const isFirstRender = React.useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setPage(1);
      fetchTools(1, true, "");
      return;
    }
    const t = setTimeout(() => {
      setPage(1);
      fetchTools(1, true, search);
    }, 400);
    return () => clearTimeout(t);
  }, [search, fetchTools]);

  // FIX: loadMore uses functional setPage to avoid stale page value
  const loadMore = () => {
    setPage(prev => {
      const next = prev + 1;
      fetchTools(next, false, search);
      return next;
    });
  };

  const handleToolDelete   = (id)              => setTools(prev => prev.filter(t => t._id !== id));
  const handleStatusChange = (id, newStatus)   => setTools(prev => prev.map(t => t._id === id ? { ...t, status: newStatus } : t));

  // ── Grid view ─────────────────────────────────────────────────────────────
  const GridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
      {/* FIX: key uses item._id not array index */}
      {tools.map((item) => (
        <div
          key={item._id}
          className="group flex flex-col bg-[#0D1525] border border-[#1F2937] rounded-2xl p-5
                     transition-all duration-200 hover:border-[#3B82F6]/50
                     hover:shadow-[0_0_24px_rgba(59,130,246,0.08)]"
        >
          {/* Status */}
          <div className="flex items-center justify-between mb-4">
            <span
              className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1.5"
              style={statusStyle(item.status)}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {item.status}
            </span>
            <ToolsDeleteButton id={item._id} tool={item.tool_name} onDelete={handleToolDelete} />
          </div>

          {/* Tool identity */}
          <div className="flex items-center gap-3 mb-3">
            <img
              src={item.logo_url || "/05.png"}
              alt={item.tool_name}
              width={44}
              height={44}
              className="rounded-xl object-cover bg-white p-1 shrink-0 border border-[#1F2937]"
              onError={e => { e.target.src = "/05.png"; }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-bold text-white text-sm truncate">
                {item.tool_name}
                <Image src="/tick.png" alt="Verified" width={16} height={16} className="shrink-0" />
              </div>
              <p className="text-[#6B7280] text-xs mt-0.5">{item.category}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-2 flex-1">
            {item.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#1F2937]">
            <span className="text-xs font-semibold text-[#60A5FA] px-2 py-1 rounded-md bg-[#3B82F6]/10">
              {item.pricing_model}
            </span>
            <div className="flex gap-3 text-[#6B7280] text-xs">
              <span className="flex items-center gap-1"><Star className="text-[#EAB308]" size={13} />{item.rating}</span>
              <span className="flex items-center gap-1"><Eye size={13} />{item.reviews}</span>
              <span className="flex items-center gap-1"><Bookmark size={13} className="text-[#3B82F6]" />{item.saves}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 mt-4">
            <Link
              href={`/Admin/dashboard/Admintools/${item._id}`}
              className="flex-1 text-center py-2 rounded-xl bg-[#3B82F6] text-white text-xs font-bold
                         hover:bg-[#2563EB] transition-colors"
            >
              View Details
            </Link>
            <button
              onClick={() => window.open(getVisitUrl(item.website_url), "_blank")}
              className="w-10 flex items-center justify-center rounded-xl border border-[#1F2937]
                         text-[#6B7280] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
            >
              <SquareArrowOutUpRight size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  // ── Table view ────────────────────────────────────────────────────────────
  const TableView = () => (
    <div className="overflow-x-auto">
      <table className="w-full text-white border-collapse">
        <thead>
          <tr
            className="border-b border-[#1F2937]"
            style={{ background: "rgba(255,255,255,0.015)" }}
          >
            {["Logo","Tool Name","Category","Pricing","Rating","Status","Update Status","Delete"].map(h => (
              <th
                key={h}
                className="py-3.5 px-4 text-left text-[11px] font-bold uppercase tracking-widest text-[#6B7280]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tools.map((item) => (
            <tr
              key={item._id}
              className="border-b border-[#1F2937] last:border-b-0
                         transition-colors hover:bg-[#3B82F6]/3"
            >
              {/* Logo */}
              <td className="py-3.5 px-4">
                <img
                  src={item.logo_url || "/05.png"}
                  alt={item.tool_name}
                  width={36}
                  height={36}
                  className="rounded-lg object-cover bg-white p-0.5 border border-[#1F2937]"
                  onError={e => { e.target.src = "/05.png"; }}
                />
              </td>

              {/* Name */}
              <td className="py-3.5 px-4">
                <Link
                  href={`/Admin/dashboard/Admintools/${item._id}`}
                  className="font-semibold text-sm text-[#F3F4F6] hover:text-[#60A5FA] transition-colors"
                >
                  {item.tool_name}
                </Link>
              </td>

              {/* Category */}
              <td className="py-3.5 px-4 text-sm text-[#9CA3AF]">{item.category}</td>

              {/* Pricing */}
              <td className="py-3.5 px-4">
                <span className="text-xs font-semibold text-[#60A5FA] bg-[#3B82F6]/10 px-2.5 py-1 rounded-md">
                  {item.pricing_model}
                </span>
              </td>

              {/* Rating */}
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-1.5">
                  <Star className="text-[#EAB308]" size={14} />
                  <span className="text-sm font-mono text-[#F3F4F6]">{item.rating}</span>
                </div>
              </td>

              {/* Status */}
              <td className="py-3.5 px-4">
                <span
                  className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={statusStyle(item.status)}
                >
                  {item.status}
                </span>
              </td>

              {/* Update status */}
              <td className="py-3.5 px-4">
                <ToolStatusControl tool={item} onStatusChange={handleStatusChange} />
              </td>

              {/* Delete */}
              <td className="py-3.5 px-4">
                <ToolsDeleteButton id={item._id} tool={item.tool_name} onDelete={handleToolDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 p-5 border-b border-[#1F2937]">

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" size={15} />
          <input
            type="text"
            placeholder="Search tools…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0A0E1A] border border-[#1F2937] rounded-xl pl-9 pr-4 py-2.5
                       text-sm text-[#F3F4F6] placeholder-[#4B5563]
                       focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20
                       transition-all"
          />
        </div>

        {/* Count */}
        <span className="text-xs font-mono text-[#4B5563] hidden sm:block">
          {total} tool{total !== 1 ? "s" : ""}
        </span>

        {/* View toggle — FIX: equal padding on both buttons */}
        <div className="flex bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-1 gap-1">
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all
              ${viewMode === "table"
                ? "bg-[#3B82F6] text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                : "text-[#6B7280] hover:text-[#F3F4F6]"
              }`}
          >
            <Table2 size={15} /> Table
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all
              ${viewMode === "grid"
                ? "bg-[#3B82F6] text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                : "text-[#6B7280] hover:text-[#F3F4F6]"
              }`}
          >
            <LayoutGrid size={15} /> Grid
          </button>
        </div>
      </div>

      {/* Empty state */}
      {!loading && tools.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="text-4xl opacity-20">🔧</div>
          <p className="text-[#6B7280] font-semibold">No tools found</p>
          {search && (
            <p className="text-[#374151] text-sm">
              No results for "<span className="text-[#60A5FA]">{search}</span>"
            </p>
          )}
        </div>
      )}

      {/* Views */}
      {tools.length > 0 && (viewMode === "grid" ? <GridView /> : <TableView />)}

      {/* Load more */}
      {hasMore && (
        <div className="flex justify-center p-6 border-t border-[#1F2937]">
          <button
            onClick={loadMore}
            disabled={loading}
            className="flex items-center gap-2 px-8 py-2.5 rounded-xl border border-[#1F2937]
                       bg-transparent text-sm font-semibold text-[#9CA3AF]
                       hover:border-[#3B82F6] hover:text-[#3B82F6] hover:bg-[#3B82F6]/4
                       transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? <><Loader2 className="animate-spin" size={16} /> Loading…</>
              : "Load more tools"
            }
          </button>
        </div>
      )}

      {/* Initial loading skeleton */}
      {loading && tools.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 className="animate-spin text-[#3B82F6]" size={28} />
          <p className="text-sm text-[#6B7280]">Loading tools…</p>
        </div>
      )}
    </div>
  );
};

export default CardBack;