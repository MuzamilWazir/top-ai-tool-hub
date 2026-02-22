"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Loader2, Trash2, ArrowUp, ArrowDown } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = [
  "AI-Basics","Technology","Programming","Design",
  "Business","Science","Health","Culture","News","Tutorial",
];

const BLOCK_TYPES = [
  { type: "heading",   label: "Heading",   icon: "H₁"  },
  { type: "paragraph", label: "Paragraph", icon: "¶"   },
  { type: "image",     label: "Image",     icon: "⊞"   },
  { type: "callout",   label: "Callout",   icon: "❝"   },
  { type: "code",      label: "Code",      icon: "</>" },
];

let _tid = 0;

function Toast({ toasts }) {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium shadow-2xl min-w-[260px] max-w-sm border
          ${t.type === "error"   ? "bg-red-950 border-red-700 text-red-300"   :
            t.type === "success" ? "bg-green-950 border-green-700 text-green-300" :
                                   "bg-[#111827] border-[#1F2937] text-[#F3F4F6]"}`}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "·"}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

function FieldLabel({ children, required }) {
  return (
    <label className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
      {children}{required && <span className="text-[#EF4444] ml-1">*</span>}
    </label>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input {...props}
      className={`w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg px-3 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all ${className}`}
    />
  );
}

function Textarea({ className = "", ...props }) {
  return (
    <textarea {...props}
      className={`w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg px-3 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all resize-y ${className}`}
    />
  );
}

function SelectField({ children, className = "", ...props }) {
  return (
    <select {...props}
      className={`w-full bg-[#0A0E1A] border border-[#1F2937] rounded-lg px-3 py-2.5 text-sm text-[#F3F4F6] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-all cursor-pointer ${className}`}
    >
      {children}
    </select>
  );
}

function ImageDropzone({ label, hint, required, onChange, existingUrl }) {
  const ref = useRef();
  const [preview, setPreview] = useState(existingUrl || null);
  const [drag, setDrag] = useState(false);

  useEffect(() => { setPreview(existingUrl || null); }, [existingUrl]);

  const handle = file => {
    if (!file || !file.type.startsWith("image/")) return;
    onChange(file);
    const r = new FileReader();
    r.onload = ev => setPreview(ev.target.result);
    r.readAsDataURL(file);
  };

  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>
      {hint && <p className="text-xs text-[#6B7280] mb-2">{hint}</p>}
      <div
        onClick={() => ref.current.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]); }}
        className={`border-2 border-dashed rounded-xl p-4 cursor-pointer text-center transition-all min-h-[100px] flex flex-col items-center justify-center gap-2 overflow-hidden
          ${drag ? "border-[#3B82F6] bg-[#3B82F6]/5" : "border-[#374151] bg-[#0A0E1A] hover:border-[#3B82F6]/50"}`}
      >
        {preview ? (
          <>
            <img src={preview} alt="" className="max-h-28 max-w-full rounded-lg object-cover" />
            <span className="text-xs text-[#6B7280] mt-1">Click to replace</span>
          </>
        ) : (
          <>
            <div className="w-9 h-9 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center text-lg">📤</div>
            <span className="text-sm font-medium text-[#9CA3AF]">Drop or click to upload</span>
            <span className="text-xs text-[#6B7280]">PNG · JPG · WEBP</span>
          </>
        )}
        <input ref={ref} type="file" accept="image/*" onChange={e => handle(e.target.files[0])} className="hidden" />
      </div>
    </div>
  );
}

const blockBorder = {
  heading:   "border-l-[#3B82F6]",
  paragraph: "border-l-[#9CA3AF]",
  image:     "border-l-[#F97316]",
  callout:   "border-l-[#60A5FA]",
  code:      "border-l-[#22C55E]",
};
const blockBadge = {
  heading:   "text-[#3B82F6] bg-[#3B82F6]/10",
  paragraph: "text-[#9CA3AF] bg-[#9CA3AF]/10",
  image:     "text-[#F97316] bg-[#F97316]/10",
  callout:   "text-[#60A5FA] bg-[#60A5FA]/10",
  code:      "text-[#22C55E] bg-[#22C55E]/10",
};

function Block({ block, index, total, onChange, onRemove, onMoveUp, onMoveDown }) {
  const imgRef = useRef();
  const [imgPrev, setImgPrev] = useState(block.url || null);

  useEffect(() => { setImgPrev(block.url || null); }, [block.url]);

  const handleImg = file => {
    if (!file) return;
    onChange(index, { ...block, imageFile: file });
    const r = new FileReader();
    r.onload = ev => setImgPrev(ev.target.result);
    r.readAsDataURL(file);
  };

  const textVal    = block.text || "";
  const setTextVal = val => onChange(index, { ...block, text: val });

  return (
    <div className={`bg-[#0A0E1A] border border-[#1F2937] border-l-4 ${blockBorder[block.type] || "border-l-[#374151]"} rounded-xl p-4 mb-3`}>
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${blockBadge[block.type] || "text-[#6B7280] bg-[#6B7280]/10"}`}>
          {block.type}
        </span>
        <div className="ml-auto flex gap-1.5">
          {index > 0 && (
            <button type="button" onClick={() => onMoveUp(index)}
              className="w-7 h-7 flex items-center justify-center border border-[#1F2937] rounded-md text-[#6B7280] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-all">
              <ArrowUp className="w-3 h-3" />
            </button>
          )}
          {index < total - 1 && (
            <button type="button" onClick={() => onMoveDown(index)}
              className="w-7 h-7 flex items-center justify-center border border-[#1F2937] rounded-md text-[#6B7280] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-all">
              <ArrowDown className="w-3 h-3" />
            </button>
          )}
          <button type="button" onClick={() => onRemove(index)}
            className="w-7 h-7 flex items-center justify-center border border-[#1F2937] rounded-md text-[#6B7280] hover:border-[#EF4444] hover:text-[#EF4444] transition-all">
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {block.type === "heading" && (
        <div className="space-y-2">
          <Input
            type="number" min="1" max="6" placeholder="Level (1–6)"
            value={block.level || 2}
            onChange={e => onChange(index, { ...block, level: Number(e.target.value) })}
            className="w-24 font-mono text-xs"
          />
          <Input
            placeholder="Heading text…"
            value={textVal}
            onChange={e => setTextVal(e.target.value)}
            className="font-bold text-base"
          />
        </div>
      )}

      {block.type === "paragraph" && (
        <Textarea
          placeholder="Paragraph text…"
          value={textVal}
          onChange={e => setTextVal(e.target.value)}
          className="min-h-[100px]"
        />
      )}

      {block.type === "callout" && (
        <div className="space-y-2">
          <Textarea
            placeholder="Callout / quote text…"
            value={textVal}
            onChange={e => setTextVal(e.target.value)}
            className="min-h-20 border-l-2 border-l-[#60A5FA] rounded-l-none"
          />
          <Input
            placeholder="— Attribution / variant (optional)"
            value={block.variant || ""}
            onChange={e => onChange(index, { ...block, variant: e.target.value })}
            className="text-[#9CA3AF]"
          />
        </div>
      )}

      {block.type === "code" && (
        <div className="space-y-2">
          <Input
            placeholder="Language (javascript, python…)"
            value={block.language || ""}
            onChange={e => onChange(index, { ...block, language: e.target.value })}
            className="font-mono text-xs"
          />
          <Textarea
            placeholder="// code here…"
            value={textVal}
            onChange={e => setTextVal(e.target.value)}
            className="min-h-[120px] font-mono text-xs"
          />
        </div>
      )}

      {block.type === "image" && (
        <div className="space-y-2">
          <div
            onClick={() => imgRef.current.click()}
            className="border-2 border-dashed border-[#374151] rounded-xl p-4 cursor-pointer text-center flex flex-col items-center justify-center gap-2 min-h-20 overflow-hidden hover:border-[#3B82F6]/50 transition-all"
          >
            {imgPrev
              ? <img src={imgPrev} alt="" className="max-h-36 max-w-full rounded-lg" />
              : <><span className="text-xl">🖼</span><span className="text-sm text-[#9CA3AF]">Click to upload image</span></>
            }
            <input ref={imgRef} type="file" accept="image/*" onChange={e => handleImg(e.target.files[0])} className="hidden" />
          </div>
          <Input
            placeholder="Caption (optional)"
            value={block.caption || ""}
            onChange={e => onChange(index, { ...block, caption: e.target.value })}
          />
          <Input
            placeholder="Alt text for accessibility"
            value={block.alt || ""}
            onChange={e => onChange(index, { ...block, alt: e.target.value })}
          />
        </div>
      )}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-5 mb-4">
      <h3 className="text-sm font-bold text-[#F3F4F6] mb-4 pb-3 border-b border-[#1F2937]">{title}</h3>
      {children}
    </div>
  );
}

function parseContentBlocks(raw) {
  try {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw.map((bl, i) => ({ ...bl, id: bl.id || Date.now() + i }));
    if (typeof raw === "string") {
      const p = JSON.parse(raw);
      if (Array.isArray(p)) return p.map((bl, i) => ({ ...bl, id: bl.id || Date.now() + i }));
    }
  } catch (e) { console.error("parseContentBlocks:", e); }
  return [];
}

function pick(obj, ...keys) {
  for (const key of keys) {
    const parts = key.split(".");
    let val = obj;
    for (const p of parts) val = val?.[p];
    if (val && typeof val === "string" && val.trim()) return val.trim();
  }
  return "";
}

export default function BlogEditor({ blogSlug = null, blogId = null }) {
  const isEdit = !!blogSlug;
  const [toasts,   setToasts]   = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(false);
  const [savedSlug, setSavedSlug] = useState(null);

  const [form, setForm] = useState({
    title: "", excerpt: "", category: "",
    authorName: "", authorBio: "", authorTitle: "",
    tags: "", readTime: "", isFeatured: false,
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [authorImg, setAuthorImg] = useState(null);
  const [blocks,    setBlocks]    = useState([]);
  const [existingThumbnailUrl, setExistingThumbnailUrl] = useState(null);
  const [existingAuthorImgUrl, setExistingAuthorImgUrl] = useState(null);

  const toast = useCallback((message, type = "info") => {
    const id = ++_tid;
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000);
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    setFetching(true);
    fetch(`${API_BASE}/api/blogs/${blogSlug}`)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(data => {
        const b = data.blog ?? data.data ?? data;
        setForm({
          title:       pick(b, "title"),
          excerpt:     pick(b, "excerpt"),
          category:    pick(b, "category"),
          authorName:  pick(b, "author.name"),
          authorBio:   pick(b, "author.bio"),
          authorTitle: pick(b, "author.title"),
          tags:        Array.isArray(b.tags) ? b.tags.join(", ") : (b.tags || ""),
          readTime:    b.readTime != null ? String(b.readTime) : "",
          isFeatured:  !!b.isFeatured,
        });
        const thumbUrl  = b.thumbnail?.url  ?? null;
        const authorUrl = b.author?.image   ?? null;
        setExistingThumbnailUrl(typeof thumbUrl  === "string" ? thumbUrl  : null);
        setExistingAuthorImgUrl(typeof authorUrl === "string" ? authorUrl : null);
        setBlocks(parseContentBlocks(b.content));
      })
      .catch(err => { console.error("BlogEditor fetch:", err); toast("Failed to load blog", "error"); })
      .finally(() => setFetching(false));
  }, [blogSlug]); // eslint-disable-line react-hooks/exhaustive-deps

  const addBlock    = type  => setBlocks(p => [...p, { type, text: "", id: Date.now() }]);
  const updateBlock = (i, v) => setBlocks(p => p.map((b, idx) => idx === i ? v : b));
  const removeBlock = i     => setBlocks(p => p.filter((_, idx) => idx !== i));
  const moveUp      = i     => setBlocks(p => { const a = [...p]; [a[i-1], a[i]] = [a[i], a[i-1]]; return a; });
  const moveDown    = i     => setBlocks(p => { const a = [...p]; [a[i], a[i+1]] = [a[i+1], a[i]]; return a; });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.title.trim())      return toast("Title is required", "error");
    if (!form.excerpt.trim())    return toast("Excerpt is required", "error");
    if (!form.category)          return toast("Category is required", "error");
    if (!form.authorName.trim()) return toast("Author name is required", "error");
    if (!isEdit && !thumbnail)   return toast("Thumbnail is required", "error");
    if (!blocks.length)          return toast("Add at least one content block", "error");

    const emptyBlock = blocks.find(b => b.type !== "image" && !b.text?.trim());
    if (emptyBlock) return toast(`Empty ${emptyBlock.type} block — fill it in or remove it`, "error");

    setLoading(true);
    try {
      const fd = new FormData();

      // ── Basic fields ──
      // Field names match exactly what the controller destructures from req.body
      fd.append("title",      form.title.trim());
      fd.append("excerpt",    form.excerpt.trim());
      fd.append("category",   form.category);
      if (form.readTime) fd.append("readTime", form.readTime);
      fd.append("isFeatured", String(form.isFeatured));

      // Controller: tags ? (typeof tags === "string" ? tags.split(",") : tags)
      // Send as a plain comma-separated string
      fd.append("tags", form.tags);

      // Controller destructures { authorName, authorTitle } — NOT author[name]
      fd.append("authorName", form.authorName.trim());
      if (form.authorTitle.trim()) fd.append("authorTitle", form.authorTitle.trim());
      if (form.authorBio.trim())   fd.append("authorBio",   form.authorBio.trim());

      // ── Images ──
      if (thumbnail) fd.append("thumbnail",   thumbnail);
      if (authorImg) fd.append("authorImage", authorImg);

      // ── Content blocks ──
      // text is always explicitly included so it is never missing in the DB
      const cleanBlocks = blocks.map((b, i) => {
        const block = {
          type: b.type,
          text: b.text || "",  // always a string — fixes DB storing blocks without text
        };

        if (b.type === "heading"  && b.level    != null) block.level    = b.level;
        if (b.type === "callout"  && b.variant)          block.variant  = b.variant;
        if (b.type === "code"     && b.language)         block.language = b.language;
        if (b.type === "image") {
          if (b.url)     block.url     = b.url;
          if (b.alt)     block.alt     = b.alt;
          if (b.caption) block.caption = b.caption;
          if (b.imageFile) {
            // Router field: { name: "contentImages", maxCount: 20 }
            fd.append("contentImages", b.imageFile);
            block.imageIndex = i; // controller maps uploadedUrls back via this index
          }
        }

        return block;
      });

      fd.append("content", JSON.stringify(cleanBlocks));

      const url    = isEdit ? `${API_BASE}/api/blogs/${blogId}` : `${API_BASE}/api/blogs/addblogs`;
      const method = isEdit ? "PUT" : "POST";
      const res    = await fetch(url, { method, body: fd });
      const data   = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");

      const slug = data.blog?.slug || data.data?.slug || data.slug;
      if (slug) setSavedSlug(slug);
      toast(isEdit ? "Blog updated!" : "Blog published!", "success");

      if (!isEdit) {
        setForm({ title: "", excerpt: "", category: "", authorName: "", authorBio: "", authorTitle: "", tags: "", readTime: "", isFeatured: false });
        setBlocks([]); setThumbnail(null); setAuthorImg(null);
        setExistingThumbnailUrl(null); setExistingAuthorImgUrl(null);
      }
    } catch (err) {
      toast(err.message || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <Loader2 className="w-7 h-7 text-[#3B82F6] animate-spin" />
      <span className="text-sm text-[#6B7280]">Loading…</span>
    </div>
  );

  return (
    <div className="space-y-1">
      <Toast toasts={toasts} />

      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">
          {isEdit ? "Edit Blog Post" : "Add New Blog"}
        </h2>
        <p className="text-sm text-[#6B7280]">
          {isEdit ? `Editing · ${blogSlug}` : "Fill in the details to publish a new article"}
        </p>
        {savedSlug && (
          <div className="mt-3 flex items-center gap-2 px-3 py-2 bg-[#22C55E]/10 border border-[#16A34A] rounded-lg">
            <span className="text-[#22C55E] text-sm">✓</span>
            <span className="text-xs font-mono text-[#22C55E]">Published at /blogs/{savedSlug}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <Card title="Basic Information">
          <div className="space-y-4">
            <div>
              <FieldLabel required>Title</FieldLabel>
              <Input placeholder="e.g. The Complete Guide to AI" value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className="font-semibold" />
            </div>
            <div>
              <FieldLabel required>Excerpt / Summary</FieldLabel>
              <Textarea placeholder="A short summary (2–3 sentences)…" value={form.excerpt}
                onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} className="min-h-[84px]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel required>Category</FieldLabel>
                <SelectField value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                  <option value="">Select category…</option>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </SelectField>
              </div>
              <div>
                <FieldLabel>Read Time (min)</FieldLabel>
                <Input type="number" min="1" max="120" placeholder="e.g. 8" value={form.readTime}
                  onChange={e => setForm(p => ({ ...p, readTime: e.target.value }))} />
              </div>
            </div>
            <div>
              <FieldLabel>Tags</FieldLabel>
              <Input placeholder="AI, Machine Learning, Tech (comma-separated)" value={form.tags}
                onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} />
            </div>
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setForm(p => ({ ...p, isFeatured: !p.isFeatured }))}>
              <div className={`relative w-10 h-[22px] rounded-full transition-colors shrink-0 ${form.isFeatured ? "bg-[#3B82F6]" : "bg-[#374151]"}`}>
                <div className={`absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow transition-all ${form.isFeatured ? "left-[22px]" : "left-0.5"}`} />
              </div>
              <span className="text-sm text-[#9CA3AF]">Mark as featured post</span>
            </div>
          </div>
        </Card>

        <Card title="Media">
          <div className="grid grid-cols-2 gap-4">
            <ImageDropzone label="Thumbnail" hint="Main cover image" required={!isEdit}
              onChange={setThumbnail} existingUrl={existingThumbnailUrl} />
            <ImageDropzone label="Author Photo" hint="Profile picture (optional)"
              onChange={setAuthorImg} existingUrl={existingAuthorImgUrl} />
          </div>
        </Card>

        <Card title="Author Details">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Author Name</FieldLabel>
              <Input placeholder="e.g. John Doe" value={form.authorName}
                onChange={e => setForm(p => ({ ...p, authorName: e.target.value }))} />
            </div>
            <div>
              <FieldLabel>Job Title</FieldLabel>
              <Input placeholder="e.g. Senior AI Researcher" value={form.authorTitle}
                onChange={e => setForm(p => ({ ...p, authorTitle: e.target.value }))} />
            </div>
            <div className="col-span-2">
              <FieldLabel>Bio</FieldLabel>
              <Textarea placeholder="Short author bio…" value={form.authorBio}
                onChange={e => setForm(p => ({ ...p, authorBio: e.target.value }))} className="min-h-[60px]" />
            </div>
          </div>
        </Card>

        <Card title="Content Blocks">
          <p className="text-xs text-[#6B7280] mb-4">Build your article block by block. Use arrows to reorder.</p>
          <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-[#1F2937]">
            {BLOCK_TYPES.map(bt => (
              <button key={bt.type} type="button" onClick={() => addBlock(bt.type)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#9CA3AF] bg-[#0A0E1A] border border-[#1F2937] rounded-lg hover:border-[#3B82F6] hover:text-[#3B82F6] hover:bg-[#3B82F6]/5 transition-all">
                <span className="font-mono">{bt.icon}</span>{bt.label}
              </button>
            ))}
          </div>

          {blocks.length === 0 ? (
            <div className="border-2 border-dashed border-[#1F2937] rounded-xl py-10 text-center">
              <div className="text-3xl mb-2 opacity-20">📝</div>
              <p className="text-sm text-[#6B7280]">No content blocks yet</p>
              <p className="text-xs text-[#374151] mt-1">Use the buttons above to start writing</p>
            </div>
          ) : (
            blocks.map((b, i) => (
              <Block key={b.id || i} block={b} index={i} total={blocks.length}
                onChange={updateBlock} onRemove={removeBlock}
                onMoveUp={moveUp} onMoveDown={moveDown} />
            ))
          )}

          {blocks.length > 0 && (
            <p className="text-xs text-right text-[#374151] mt-2 font-mono">
              {blocks.length} block{blocks.length !== 1 ? "s" : ""}
            </p>
          )}
        </Card>

        <div className="flex items-center justify-between pt-4 border-t border-[#1F2937]">
          <button type="button"
            onClick={() => {
              if (!window.confirm("Reset all fields?")) return;
              setForm({ title: "", excerpt: "", category: "", authorName: "", authorBio: "", authorTitle: "", tags: "", readTime: "", isFeatured: false });
              setBlocks([]); setThumbnail(null); setAuthorImg(null);
              setExistingThumbnailUrl(null); setExistingAuthorImgUrl(null);
              setSavedSlug(null);
            }}
            className="px-5 py-2.5 text-sm font-semibold text-[#6B7280] border border-[#1F2937] rounded-lg hover:border-[#EF4444] hover:text-[#EF4444] transition-all"
          >
            Reset
          </button>
          <button type="submit" disabled={loading}
            className="flex items-center gap-2 px-7 py-2.5 text-sm font-bold text-white bg-[#3B82F6] hover:bg-[#2563EB] disabled:bg-[#1F2937] disabled:text-[#6B7280] disabled:cursor-not-allowed rounded-lg transition-all hover:shadow-lg hover:shadow-[#3B82F6]/30 min-w-40 justify-center"
          >
            {loading
              ? <><Loader2 className="w-4 h-4 animate-spin" />{isEdit ? "Saving…" : "Publishing…"}</>
              : isEdit ? "💾 Save Changes" : "🚀 Publish Blog"
            }
          </button>
        </div>
      </form>
    </div>
  );
}