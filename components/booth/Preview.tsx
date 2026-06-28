"use client";

import { useState } from "react";

export default function Preview({
  image,
  isStrip,
  filterLabel,
  onSave,
  onRetake,
}: {
  image: string;
  isStrip: boolean;
  filterLabel: string;
  onSave: () => void;
  onRetake: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const download = () => {
    const a = document.createElement("a");
    a.href = image;
    a.download = isStrip ? "snapbooth-strip.png" : "snapbooth-photo.png";
    a.click();
  };

  const copy = async () => {
    try {
      const blob = await (await fetch(image)).blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Clipboard copy failed");
    }
  };

  const share = async () => {
    if (!navigator.share) return;
    const blob = await (await fetch(image)).blob();
    const file = new File([blob], "snapbooth.png", { type: "image/png" });
    await navigator.share({ files: [file] });
  };

  return (
    <div className="fixed inset-0 z-40 bg-[#f7f6f1]/95 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#e8112d] font-bold mb-1">
              Preview
            </p>
            <h2
              className="text-2xl font-black"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {isStrip ? "Film Strip Ready" : "Shot Ready"}
            </h2>
          </div>
          <span className="text-xs bg-[#111] text-white px-3 py-1 font-bold uppercase tracking-widest">
            {filterLabel}
          </span>
        </div>

        {/* Image */}
        <div
          className="border-2 border-[#111] mb-6 overflow-hidden"
          style={{ boxShadow: "8px 8px 0 #e8112d" }}
        >
          <img
            src={image}
            alt="Captured photo"
            className="w-full object-contain max-h-[55vh]"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            id="preview-save"
            onClick={onSave}
            className="btn-primary"
          >
            ★ &nbsp;Save to Gallery
          </button>
          <button
            id="preview-download"
            onClick={download}
            className="btn-secondary"
          >
            ↓ &nbsp;Download
          </button>
          <button
            id="preview-copy"
            onClick={copy}
            className="btn-secondary"
          >
            {copied ? "✓ Copied!" : "⎘ Copy"}
          </button>
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button id="preview-share" onClick={share} className="btn-secondary">
              ↗ Share
            </button>
          )}
          <button
            id="preview-retake"
            onClick={onRetake}
            className="ml-auto btn-secondary border-[#e8112d] text-[#e8112d] hover:bg-[#e8112d] hover:text-white"
            style={{ boxShadow: "3px 3px 0 #e8112d" }}
          >
            ↩ Retake
          </button>
        </div>
      </div>
    </div>
  );
}
