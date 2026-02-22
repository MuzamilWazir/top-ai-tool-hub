"use client";

import React, { useState, useCallback } from "react";
import { Code2, Copy, Check, Moon, Sun } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Generates FULL self-contained HTML — no iframe, no external deps.
// Paste anywhere and it just works. Swaps styles based on dark / light.
// ─────────────────────────────────────────────────────────────────────────────
function generateEmbedHTML(toolName, isDark) {
  const bg = isDark ? "#1a1e2e" : "#ffffff";
  const border = isDark ? "#2e3348" : "#e2e4ea";
  const shadow = isDark ? "rgba(0,0,0,0.45)" : "rgba(0,0,0,0.10)";
  const nameColor = isDark ? "#f0f0f5" : "#1a1a2e";
  const subColor = isDark ? "#7a7a8f" : "#8a8a9e";
  const ratColor = isDark ? "#c4c4d4" : "#5a5a6e";

  return `<div style="display:inline-flex;align-items:center;gap:16px;padding:18px 24px;border-radius:18px;background:${bg};border:1px solid ${border};box-shadow:0 6px 28px ${shadow};font-family:'Segoe UI',system-ui,sans-serif;">
  <div style="width:52px;height:52px;border-radius:14px;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
    <img src="https://www.topaitoolshub.com//favicon.ico" alt="${toolName}" style="width:32px;height:32px;object-fit:contain;" onerror="this.style.display='none';this.parentElement.innerHTML='<span style=&quot;color:#fff;font-weight:800;font-size:20px;&quot;>AI</span>'" />
  </div>
  <div style="display:flex;flex-direction:column;gap:3px;">
    <div style="display:flex;align-items:baseline;gap:7px;">
      <span style="font-weight:700;font-size:16px;color:${nameColor};">${toolName}</span>
      <span style="font-size:13px;color:${subColor};">is listed on</span>
    </div>
    <a href="https://www.topaitoolshub.com/" target="_blank" rel="noopener noreferrer" style="font-size:15px;font-weight:600;color:#3B82F6;text-decoration:none;">My AI Tool Hub</a>
    <div style="display:flex;align-items:center;gap:6px;margin-top:1px;">
      <span style="color:#f59e0b;font-size:15px;letter-spacing:2px;">★★★★★</span>
      <span style="font-size:13px;font-weight:600;color:${ratColor};">5.0</span>
    </div>
  </div>
</div>`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Live badge — rendered inside the preview box, mirrors the HTML output
// ─────────────────────────────────────────────────────────────────────────────
function BadgePreview({ toolName, theme }) {
  const isDark = theme === "dark";

  return (
    <div
      className={`inline-flex items-center rounded-[14px] border transition-all duration-300 ${
        isDark
          ? "bg-[#1a1e2e] border-[#2e3348] shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
          : "bg-white border-[#e2e4ea] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
      }`}
      style={{ padding: "12px 16px", gap: 12 }}
    >
      {/* ── Logo box ── */}
      <div
        className="shrink-0 flex items-center justify-center rounded-lg"
        style={{
          width: 40,
          height: 40,
          background: "linear-gradient(135deg, #a855f7, #ec4899)",
        }}
      >
        <img
          src="/logo-image.png"
          alt={toolName}
          style={{ width: 24, height: 24, objectFit: "contain" }}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.innerHTML =
              '<span style="color:#fff;font-weight:700;font-size:16px;">AI</span>';
          }}
        />
      </div>

      {/* ── Text ── */}
      <div className="flex flex-col" style={{ gap: 2 }}>
        <div className="flex items-baseline" style={{ gap: 5 }}>
          <span
            className={`font-bold ${isDark ? "text-[#f0f0f5]" : "text-[#1a1a2e]"}`}
            style={{ fontSize: 14 }}
          >
            {toolName}
          </span>
          <span
            className={isDark ? "text-[#7a7a8f]" : "text-[#8a8a9e]"}
            style={{ fontSize: 11 }}
          >
            is listed on
          </span>
        </div>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="text-[#3B82F6] font-semibold hover:underline"
          style={{ fontSize: 13 }}
        >
          My AI Tool Hub
        </a>

        <div className="flex items-center" style={{ gap: 4, marginTop: 1 }}>
          <span style={{ color: "#f59e0b", fontSize: 12, letterSpacing: 1 }}>
            ★★★★★
          </span>
          <span
            className={`font-semibold ${isDark ? "text-[#c4c4d4]" : "text-[#5a5a6e]"}`}
            style={{ fontSize: 11 }}
          >
            5.0
          </span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main component  –  drop into  @/components/EmbaddedCode/EmbaddedCode.jsx
// Props:  toolData  (passed from Detailpage, already has tool_name & slug)
// ─────────────────────────────────────────────────────────────────────────────
export default function EmbaddedCode({ toolData }) {
  const [theme, setTheme] = useState("dark");
  const [copied, setCopied] = useState(false);

  const toolName = toolData?.tool_name || "Tool";

  // Regenerates whenever theme flips
  const embedHTML = generateEmbedHTML(toolName, theme === "dark");

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(embedHTML).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }, [embedHTML]);

  // ── render ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full">
      <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 hover:border-[#3B82F6]/30 transition-all">
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
            <Code2 className="w-4 h-4 text-[#3B82F6]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Embed Widget</h3>
            <p className="text-xs text-[#9CA3AF]">
              Share on your website
            </p>
          </div>
        </div>

        {/* Theme toggle */}
        <div className="flex gap-2 mb-4">
          {[
            { key: "dark", label: "Dark", icon: Moon },
            { key: "light", label: "Light", icon: Sun },
          ].map((t) => {
            const active = theme === t.key;
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setTheme(t.key)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg font-semibold text-xs transition-all duration-200 ${
                  active
                    ? "bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/20"
                    : "border border-[#1F2937] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-[#3B82F6] bg-[#0A0E1A]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Preview box */}
        <div className="bg-[#0A0E1A] border border-[#1F2937] rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-[#9CA3AF] uppercase tracking-wider font-semibold">
              Preview
            </span>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                theme === "dark"
                  ? "bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6]"
                  : "bg-yellow-500/10 border border-yellow-500/30 text-yellow-400"
              }`}
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </span>
          </div>
          <div className="flex justify-center items-center py-4">
            <BadgePreview toolName={toolName} theme={theme} />
          </div>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-300 active:scale-[0.98] ${
            copied
              ? "bg-green-600 shadow-md shadow-green-600/20"
              : "bg-[#3B82F6] hover:bg-[#2563eb] shadow-md shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/30"
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" strokeWidth={2.5} />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}