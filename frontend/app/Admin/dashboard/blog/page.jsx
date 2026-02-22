"use client";
import { useState, useEffect } from "react";
import BlogEditor from "@/components/BlogEdit/BlogEditor";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ─── BLOG LIST ─────────────────────────────────────────────────────────────
function BlogList({ onAdd, onEdit }) {
  const [blogs,    setBlogs]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [page,     setPage]     = useState(1);
  const [meta,     setMeta]     = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchBlogs = p => {
    setLoading(true);
    fetch(`${API_BASE}/api/blogs?page=${p}&limit=8`)
      .then(r => r.json())
      .then(data => {
        setBlogs(data.blogs || data.data || []);
        setMeta(data.pagination || data.meta || null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBlogs(page); }, [page]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    setDeleting(id);
    try {
      const r = await fetch(`${API_BASE}/api/blogs/${id}`, { method: "DELETE" });
      if (r.ok) fetchBlogs(page);
    } catch {}
    setDeleting(null);
  };

  const statusBadge = (blog) => {
    if (blog.isFeatured) return (
      <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"#EAB308",background:"rgba(234,179,8,0.1)",padding:"2px 8px",borderRadius:5}}>FEATURED</span>
    );
    return (
      <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"#22C55E",background:"rgba(34,197,94,0.08)",padding:"2px 8px",borderRadius:5}}>LIVE</span>
    );
  };

  return (
    <div className="space-y-6 ">

      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F4F6]">Blog Posts</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            {meta ? `${meta.total || blogs.length} total articles` : `${blogs.length} articles`}
          </p>
        </div>
        <button onClick={onAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-[#3B82F6]/30"
        >
          <span className="text-base">+</span> Add New Blog
        </button>
      </div>

      {/* Table card */}
      <div className="bg-[#111827] border border-[#1F2937] rounded-xl overflow-hidden">

        {/* Table header */}
        <div
          className="grid gap-4 px-5 py-3 border-b border-[#1F2937]"
          style={{ gridTemplateColumns: "56px 1fr 130px 110px 90px 120px" }}
        >
          {["#", "Title", "Category", "Author", "Status", "Actions"].map(h => (
            <span key={h} className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">{h}</span>
          ))}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#1F2937] border-t-[#3B82F6] animate-spin" />
            <span className="text-sm text-[#6B7280]">Loading articles…</span>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3 opacity-20">📝</div>
            <p className="text-[#9CA3AF] font-semibold mb-1">No blog posts yet</p>
            <p className="text-sm text-[#6B7280]">Click "Add New Blog" to create your first post</p>
          </div>
        ) : blogs.map((blog) => {
          const blogId   = blog._id  || blog.id;   // MongoDB _id  → used for PUT / DELETE
          const blogSlug = blog.slug || blogId;     // slug         → used for GET single
          return (
            <div key={blogId}
              className="grid gap-4 px-5 py-4 items-center border-b border-[#1F2937] last:border-b-0 hover:bg-[#3B82F6]/3 transition-colors"
              style={{ gridTemplateColumns: "56px 1fr 130px 110px 90px 120px" }}
            >
              {/* Thumbnail */}
              <div>
                {blog.thumbnail
                  ? <img src={blog.thumbnail.url || blog.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover border border-[#1F2937]" />
                  : <div className="w-10 h-10 rounded-lg bg-[#0A0E1A] border border-[#1F2937] flex items-center justify-center text-[#374151]">⬛</div>
                }
              </div>

              {/* Title + excerpt */}
              <div className="min-w-0 pr-2">
                <p className="font-bold text-sm text-[#F3F4F6] truncate">{blog.title}</p>
                <p className="text-xs text-[#6B7280] truncate mt-0.5">{blog.excerpt}</p>
                {/* FIX: show the slug so it's easy to debug */}
                {blog.slug && (
                  <p className="text-[10px] text-[#374151] font-mono truncate mt-0.5">/{blog.slug}</p>
                )}
              </div>

              {/* Category */}
              <div>
                {blog.category && (
                  <span className="inline-block text-xs font-semibold text-[#60A5FA] bg-[#3B82F6]/10 px-2.5 py-1 rounded-md">
                    {blog.category}
                  </span>
                )}
              </div>

              {/* Author */}
              <p className="text-sm text-[#9CA3AF] truncate">{blog.authorName || "—"}</p>

              {/* Status */}
              <div>{statusBadge(blog)}</div>

              {/* Actions — FIX: pass both slug (for GET) and _id (for PUT/DELETE) */}
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit({ slug: blogSlug, id: blogId })}
                  className="px-3 py-1.5 text-xs font-semibold text-[#9CA3AF] border border-[#1F2937] rounded-md hover:border-[#3B82F6] hover:text-[#3B82F6] hover:bg-[#3B82F6]/10 transition-all"
                >Edit</button>
                <button
                  onClick={() => handleDelete(blogId, blog.title)}
                  disabled={deleting === blogId}
                  className="px-3 py-1.5 text-xs font-semibold text-[#9CA3AF] border border-[#1F2937] rounded-md hover:border-[#EF4444] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >{deleting === blogId ? "…" : "Del"}</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <PaginBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>←</PaginBtn>
          {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(p => (
            <PaginBtn key={p} onClick={() => setPage(p)} active={p === page}>{p}</PaginBtn>
          ))}
          <PaginBtn onClick={() => setPage(p => Math.min(meta.totalPages, p + 1))} disabled={page === meta.totalPages}>→</PaginBtn>
        </div>
      )}
    </div>
  );
}

function PaginBtn({ children, onClick, disabled, active }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={`w-9 h-9 flex items-center justify-center text-sm font-semibold rounded-lg border transition-all
        ${active
          ? "bg-[#3B82F6] border-[#3B82F6] text-white"
          : "bg-transparent border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-[#3B82F6]"
        } disabled:opacity-40 disabled:cursor-not-allowed`}
    >{children}</button>
  );
}

// ─── ROOT PAGE ─────────────────────────────────────────────────────────────
export default function BlogPage() {
  // view = "list" | "add" | { slug: string, id: string }
  const [view, setView] = useState("list");

  const tabs = [
    { key: "list", label: "All Posts" },
    { key: "add",  label: "Add New"   },
  ];

  return (
    <div className="space-y-6">

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-[#0A0E1A] border border-[#1F2937] rounded-lg p-1 w-fit ">
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setView(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition-all
              ${view === tab.key || (tab.key === "add" && view === "add")
                ? "bg-[#3B82F6] text-white"
                : "text-[#9CA3AF] hover:text-white hover:bg-[#111827]"
              }`}
          >{tab.label}</button>
        ))}

        {view?.slug && (
          <span className="px-4 py-2 text-sm font-semibold text-[#3B82F6] bg-[#3B82F6]/10 rounded-md">
            Editing
          </span>
        )}

        {view !== "list" && (
          <button onClick={() => setView("list")}
            className="ml-2 px-4 py-2 text-sm font-semibold text-[#9CA3AF] border border-[#1F2937] rounded-md hover:border-[#6B7280] hover:text-[#F3F4F6] transition-all"
          >← Back to Posts</button>
        )}
      </div>

      {/* Views */}
      {view === "list" && (
        <BlogList
          onAdd={() => setView("add")}
          onEdit={({ slug, id }) => setView({ slug, id })}  // FIX: receive object with both
        />
      )}
      {view === "add" && <BlogEditor blogSlug={null} blogId={null} />}
      {view?.slug    && <BlogEditor blogSlug={view.slug} blogId={view.id} />}

    </div>
  );
}