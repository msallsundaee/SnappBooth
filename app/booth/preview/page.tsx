"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/common/NavBar";
import { getPreviewData, clearPreviewData, PreviewData } from "@/lib/session";
import { savePhoto } from "@/lib/storage";

export default function PreviewPage() {
  const router = useRouter();
  const [data, setData] = useState<PreviewData | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Small timeout so the module-level variable is always readable
    // even if the effect fires before the navigation fully settles.
    const timer = setTimeout(() => {
      const preview = getPreviewData();
      if (!preview) {
        // Still nothing — go back to booth
        router.replace("/booth");
        return;
      }
      setData(preview);
      clearPreviewData();
    }, 50);
    return () => clearTimeout(timer);
  }, [router]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3">
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#e8112d",
            display: "inline-block",
            animation: "pulse 1s infinite",
          }}
        />
        <p
          className="font-bold uppercase tracking-widest text-sm"
          style={{ color: "#777" }}
        >
          Developing…
        </p>
      </div>
    );
  }

  const handleSave = async () => {
    await savePhoto(data.dataUrl, data.filter, data.mode);
    setSaved(true);
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = data.dataUrl;
    a.download = data.mode === "strip" ? "snapbooth-strip.jpg" : "snapbooth-photo.jpg";
    a.click();
  };

  const handleCopy = async () => {
    try {
      const blob = await (await fetch(data.dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Copy failed");
    }
  };

  const handleShare = async () => {
    if (!navigator.share) return;
    const blob = await (await fetch(data.dataUrl)).blob();
    const file = new File([blob], "snapbooth.png", { type: "image/png" });
    await navigator.share({ files: [file] });
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* ── NAV ── */}
      <div className="flex-none">
        <NavBar showBackArrow onBackClick={() => router.push("/booth")}>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#777]">
              {data.mode === "strip" ? "🎞 Film Strip" : "📸 Single Shot"} · {data.filterLabel}
            </span>
            {saved && (
              <span
                className="text-xs font-bold uppercase tracking-widest text-white px-3 py-1"
                style={{ background: "#111", borderLeft: "3px solid #e8112d" }}
              >
                ★ Saved
              </span>
            )}
          </div>
        </NavBar>
      </div>

      {/* ── MAIN ── */}
      <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">

        {/* Image panel */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
          <div className="w-full max-w-2xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[3px] bg-[#e8112d]" />
              <p
                className="font-black text-xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {data.mode === "strip" ? "Your Film Strip" : "Your Shot"}
              </p>
            </div>

            {/* Photo */}
            <div
              className="border-2 border-[#111] overflow-hidden w-full"
              style={{ boxShadow: "10px 10px 0 #e8112d" }}
            >
              <img
                src={data.dataUrl}
                alt="Captured photo"
                className="w-full block object-contain"
                style={{ maxHeight: "65vh" }}
              />
            </div>

            {/* Filter badge */}
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-[#aaa] font-medium">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <span className="text-[10px] bg-[#111] text-white px-2 py-0.5 font-bold uppercase tracking-widest">
                {data.filterLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-[2px] bg-[#111]" />
        <div className="lg:hidden h-[2px] bg-[#111] mx-6" />

        {/* Actions panel */}
        <div className="w-full lg:w-72 p-8 bg-white flex flex-col gap-5 justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-[3px] bg-[#e8112d]" />
            <p
              className="font-black text-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Actions
            </p>
          </div>

          {/* Save */}
          <button
            id="preview-save"
            onClick={handleSave}
            disabled={saved}
            className="btn-primary w-full justify-center py-4"
            style={{ opacity: saved ? 0.6 : 1 }}
          >
            {saved ? "★ Saved!" : "★ Save to Gallery"}
          </button>

          {/* Download */}
          <button
            id="preview-download"
            onClick={handleDownload}
            className="btn-secondary w-full justify-center"
          >
            ↓ &nbsp;Download PNG
          </button>

          {/* Copy */}
          <button
            id="preview-copy"
            onClick={handleCopy}
            className="btn-secondary w-full justify-center"
          >
            {copied ? "✓ Copied!" : "⎘ Copy to Clipboard"}
          </button>

          {/* Share */}
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              id="preview-share"
              onClick={handleShare}
              className="btn-secondary w-full justify-center"
            >
              ↗ Share
            </button>
          )}

          {/* Divider */}
          <div className="ruled-line" />

          {/* Retake */}
          <button
            id="preview-retake"
            onClick={() => router.push("/booth")}
            className="btn-secondary w-full justify-center"
            style={{ borderColor: "#e8112d", color: "#e8112d", boxShadow: "3px 3px 0 #e8112d" }}
          >
            ↩ Retake
          </button>

          {/* Go to gallery */}
          {saved && (
            <Link
              href="/gallery"
              className="btn-primary w-full justify-center"
            >
              🖼 &nbsp;View Gallery
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
