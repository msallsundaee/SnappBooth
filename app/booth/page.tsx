"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/common/NavBar";
import Camera from "@/components/booth/Camera";
import Controls, { Mode } from "@/components/booth/Controls";
import Gallery from "@/components/booth/Gallery";
import { FILTERS } from "@/lib/filters";
import { captureFrame, buildStrip, buildPolaroid } from "@/lib/canvas";
import { setPreviewData } from "@/lib/session";
import { STRIP_TEMPLATES, StripTemplate } from "@/lib/strips";

export default function BoothPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null!);
  const canvasRef = useRef<HTMLCanvasElement>(null!);

  const [mode, setMode] = useState<Mode>("single");
  const [filter, setFilter] = useState("none");
  const [stripTemplate, setStripTemplate] = useState<StripTemplate>(STRIP_TEMPLATES[0]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [gallery, setGallery] = useState<string[]>([]);
  const [stripFrames, setStripFrames] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [flash, setFlash] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");

  const filterInfo = FILTERS[filter] ?? FILTERS.none;

  // When mode changes, pick the first template for the new frame count
  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    if (newMode !== "single") {
      const count = newMode === "4-strip" ? 4 : 3;
      const first = STRIP_TEMPLATES.find((t) => t.frames === count);
      if (first) setStripTemplate(first);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1600);
  };

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  const captureOne = (): string => {
    const frame = captureFrame(videoRef.current, canvasRef.current, filter);
    triggerFlash();
    return frame;
  };

  const runCountdown = async () => {
    for (let i = 3; i > 0; i--) {
      setCountdown(i);
      await new Promise((r) => setTimeout(r, 950));
    }
    setCountdown(null);
    await new Promise((r) => setTimeout(r, 80));
  };

  const handleCapture = async () => {
    if (isCapturing) return;
    setIsCapturing(true);
    try {
      if (mode === "single") {
        await runCountdown();
        const frame = captureOne();
        showToast("✓ Photo captured!");
        await new Promise((r) => setTimeout(r, 400));

        showToast("✓ Building polaroid…");
        const polaroid = await buildPolaroid(frame);
        await new Promise((r) => setTimeout(r, 400));

        setPreviewData({ dataUrl: polaroid, filter, mode: "single", filterLabel: filterInfo.label });
        router.push("/booth/preview");
      } else {
        const frameCount = mode === "4-strip" ? 4 : 3;
        const frames: string[] = [];
        setStripFrames([]);
        for (let i = 0; i < frameCount; i++) {
          showToast(`📸 Shot ${i + 1} of ${frameCount}`);
          await runCountdown();
          const frame = captureOne();
          frames.push(frame);
          setStripFrames([...frames]);
          if (i < frameCount - 1) await new Promise((r) => setTimeout(r, 400));
        }
        showToast(`✓ Building ${stripTemplate.label} strip…`);
        const strip = await buildStrip(frames, stripTemplate);
        await new Promise((r) => setTimeout(r, 500));
        setPreviewData({ dataUrl: strip, filter, mode: "strip", filterLabel: filterInfo.label });
        router.push("/booth/preview");
      }
    } finally {
      setIsCapturing(false);
    }
  };

  const modeLabel =
    mode === "single" ? "Single" : mode === "3-strip" ? `3× ${stripTemplate.label}` : `4× ${stripTemplate.label}`;

  return (
    <div className="h-screen flex flex-col overflow-hidden">

      {/* ── NAV ── */}
      <div className="flex-none">
        <NavBar showBackArrow>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-[#777]">
              {modeLabel} · {filterInfo.label}
            </span>
            <Link href="/gallery" className="btn-secondary text-xs px-3 py-2">
              Gallery
            </Link>
          </div>
        </NavBar>
      </div>

      {/* ── CENTERED BODY ── */}
      <main className="flex-1 overflow-y-auto flex flex-col items-center py-6 px-4 gap-8 w-full max-w-6xl mx-auto">

        {/* Top Section: Camera + Controls */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-1 lg:gap-8 w-full">

          {/* Strip shot previews (left side - always reserve space) */}
          <div className={`hidden sm:flex flex-col gap-2 w-20 flex-shrink-0 pt-8 ${mode === "single" ? "invisible" : ""}`}>
            {mode !== "single" && Array.from({ length: mode === "4-strip" ? 4 : 3 }).map((_, i) => (
              <div
                key={i}
                className="w-full aspect-[4/3] border-2 overflow-hidden transition-all duration-300"
                style={{
                  borderColor: i < stripFrames.length ? "#e8112d" : "#333",
                  background: i < stripFrames.length ? "#111" : "#1a1a1a",
                  opacity: i < stripFrames.length ? 1 : 0.4,
                }}
              >
                {stripFrames[i] ? (
                  <img
                    src={stripFrames[i]}
                    alt={`Shot ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#555] uppercase tracking-widest">
                      {i + 1}
                    </span>
                  </div>
                )}
              </div>
            ))}
            {mode !== "single" && (
              <p className="text-[8px] font-bold uppercase tracking-widest text-[#777] text-center mt-1">
                {stripFrames.length}/{mode === "4-strip" ? 4 : 3} shots
              </p>
            )}
          </div>

          {/* Camera + Toast */}
          <div className="w-full lg:flex-1 relative" style={{ maxWidth: 600 }}>
            <div className="flex items-center gap-2 mb-3">
              <div style={{ width: 18, height: 3, background: "#e8112d", flexShrink: 0 }} />
              <p
                className="font-black text-sm uppercase tracking-widest"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Live View
              </p>
            </div>
            <Camera
              videoRef={videoRef}
              filterCss={filterInfo.css}
              countdown={countdown}
              flash={flash}
              facingMode={facingMode}
            />
            {/* Toast Container */}
            <div className="h-12 mt-4 flex justify-center items-start pointer-events-none w-full">
              {toast && (
                <div
                  className="animate-slide-up"
                  style={{
                    background: "#111",
                    color: "#fff",
                    padding: "10px 24px",
                    fontWeight: 700,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    borderLeft: "4px solid #e8112d",
                    boxShadow: "4px 4px 0 #e8112d",
                    whiteSpace: "nowrap",
                    display: "inline-block",
                  }}
                >
                  {toast}
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="w-full lg:w-[480px]" style={{ maxWidth: 600 }}>
            <div className="flex items-center gap-2 mb-3">
              <div style={{ width: 18, height: 3, background: "#e8112d", flexShrink: 0 }} />
              <p
                className="font-black text-sm uppercase tracking-widest"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Controls
              </p>
            </div>
            <Controls
              mode={mode}
              setMode={handleModeChange}
              filter={filter}
              setFilter={setFilter}
              stripTemplate={stripTemplate}
              setStripTemplate={setStripTemplate}
              onCapture={handleCapture}
              isCapturing={isCapturing}
              onToggleCamera={() => setFacingMode(prev => prev === "user" ? "environment" : "user")}
            />
          </div>
        </div>

        {/* Session gallery */}
        <div className="w-full flex-1 mt-4" style={{ maxWidth: 1100 }}>
          <Gallery images={gallery} filterKey={filter} />
        </div>
      </main>

      {/* Hidden canvas */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
