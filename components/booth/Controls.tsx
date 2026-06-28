"use client";

import { FILTERS } from "@/lib/filters";
import { STRIP_TEMPLATES, StripTemplate } from "@/lib/strips";

export type Mode = "single" | "3-strip" | "4-strip";

export default function Controls({
  mode,
  setMode,
  filter,
  setFilter,
  stripTemplate,
  setStripTemplate,
  onCapture,
  isCapturing,
  onToggleCamera,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
  filter: string;
  setFilter: (f: string) => void;
  stripTemplate: StripTemplate;
  setStripTemplate: (t: StripTemplate) => void;
  onCapture: () => void;
  isCapturing: boolean;
  onToggleCamera: () => void;
}) {
  const isStrip = mode !== "single";
  const frameCount = mode === "4-strip" ? 4 : 3;
  const templates = STRIP_TEMPLATES.filter((t) => t.frames === frameCount);

  return (
    <div
      className="w-full border-2 border-[#111] bg-white"
      style={{ boxShadow: "5px 5px 0 #111" }}
    >
      {/* ── Row 1: Mode toggle + Shutter ── */}
      <div className="flex items-center gap-3 px-4 py-3 border-b-2 border-[#111]">
        {/* Mode pills */}
        <div className="flex border-2 border-[#111] overflow-hidden flex-shrink-0">
          {(["single", "3-strip", "4-strip"] as Mode[]).map((m, idx) => (
            <button
              key={m}
              id={`mode-${m}`}
              onClick={() => setMode(m)}
              className="py-2 px-3 text-[10px] font-black uppercase tracking-widest transition-colors"
              style={{
                background: mode === m ? "#e8112d" : "#fff",
                color: mode === m ? "#fff" : "#111",
                borderRight: idx < 2 ? "2px solid #111" : "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {m === "single" ? "Single" : m === "3-strip" ? "3×" : "4×"}
            </button>
          ))}
        </div>

        {/* Mode hint */}
        {isStrip && (
          <p className="text-[10px] text-[#777] font-medium flex-1 hidden sm:block">
            {frameCount} shots with countdown
          </p>
        )}

        <div className="flex-1" />

        {/* Toggle Camera */}
        <button
          onClick={onToggleCamera}
          className="mr-1 w-[42px] h-[42px] rounded-full border-2 border-[#111] bg-white flex items-center justify-center transition-transform hover:bg-[#eee]"
          style={{ boxShadow: "2px 2px 0 #111" }}
          aria-label="Switch Camera"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        {/* Shutter */}
        <button
          id="shutter-btn"
          onClick={onCapture}
          disabled={isCapturing}
          aria-label="Take photo"
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: isCapturing ? "#999" : "#e8112d",
            border: "3px solid #111",
            boxShadow: isCapturing ? "none" : "3px 3px 0 #111",
            cursor: isCapturing ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "transform 0.1s, box-shadow 0.1s",
          }}
          onMouseDown={(e) => {
            if (!isCapturing) {
              (e.currentTarget as HTMLButtonElement).style.transform = "translate(2px,2px)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "1px 1px 0 #111";
            }
          }}
          onMouseUp={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "3px 3px 0 #111";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = isCapturing ? "none" : "3px 3px 0 #111";
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.5)" }} />
        </button>
      </div>

      {/* ── Row 2: Strip Template picker (only in strip mode) ── */}
      {isStrip && (
        <div className="px-4 py-3 border-b-2 border-[#111]">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#aaa] mb-2">
            Strip Template
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {templates.map((t) => {
              const active = stripTemplate.id === t.id;
              return (
                <button
                  key={t.id}
                  id={`template-${t.id}`}
                  onClick={() => setStripTemplate(t)}
                  style={{
                    width: 56,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                    padding: "6px 4px",
                    border: active ? "2px solid #e8112d" : "2px solid #ddd",
                    background: active ? "#fef0f0" : "#fff",
                    cursor: "pointer",
                    transition: "all 0.1s",
                    boxShadow: active ? "2px 2px 0 #e8112d" : "none",
                    borderRadius: 4,
                  }}
                >
                  {/* SVG preview or plain colour swatch */}
                  <div
                    style={{
                      width: 36,
                      height: 80,
                      borderRadius: 2,
                      overflow: "hidden",
                      border: "1px solid #ddd",
                      background: t.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    {t.svgPath ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={t.svgPath}
                        alt={t.label}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      /* Plain template: show mini rectangles representing photo slots */
                      <div style={{ display: "flex", flexDirection: "column", gap: 2, padding: 3, width: "100%" }}>
                        {Array.from({ length: t.frames }).map((_, i) => (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              background: t.bg === "#ffffff" ? "#eee" : "#444",
                              borderRadius: 1,
                              minHeight: 12,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Label */}
                  <span
                    style={{
                      fontSize: 8,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: active ? "#e8112d" : "#666",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Row 3: Filter grid ── */}
      <div className="px-4 py-3">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#aaa] mb-2">
          Filter
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {Object.entries(FILTERS).map(([key, { label, icon }]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                id={`filter-${key}`}
                onClick={() => setFilter(key)}
                style={{
                  flex: "1 1 calc(25% - 6px)",
                  minWidth: 64,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  padding: "7px 6px",
                  border: active ? "2px solid #e8112d" : "2px solid #ddd",
                  background: active ? "#e8112d" : "#fff",
                  cursor: "pointer",
                  transition: "all 0.1s",
                  boxShadow: active ? "2px 2px 0 #111" : "none",
                }}
              >
                <span style={{ fontSize: 16, lineHeight: 1 }}>{icon}</span>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: active ? "#fff" : "#555",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
