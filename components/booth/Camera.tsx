"use client";

import { useEffect } from "react";

export default function Camera({
  videoRef,
  filterCss,
  countdown,
  flash,
  facingMode,
}: {
  videoRef: React.RefObject<HTMLVideoElement>;
  filterCss: string;
  countdown: number | null;
  flash: boolean;
  facingMode: "user" | "environment";
}) {
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ 
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          facingMode: facingMode
        } 
      })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Camera access denied:", err));

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const vid = videoRef.current;
      if (vid?.srcObject) {
        (vid.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      }
    };
  }, [videoRef, facingMode]);

  return (
    <div
      className="relative border-2 border-[#111] w-full overflow-hidden"
      style={{
        boxShadow: "6px 6px 0 #111",
        aspectRatio: "4/3",
        background: "#000",
      }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: filterCss, transform: facingMode === "user" ? "scaleX(-1)" : "none" }}
      />

      {/* Flash */}
      {flash && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "white", zIndex: 25 }}
        />
      )}

      {/* ── Countdown overlay ── */}
      {countdown !== null && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.55)",
            pointerEvents: "none",
          }}
        >
          {/* key on THIS div forces full remount + animation restart each tick */}
          <div
            key={countdown}
            style={{ animation: "countdown-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both" }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "9rem",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1,
                display: "block",
                textShadow: "0 0 0 #e8112d, 5px 5px 0 #e8112d",
                WebkitTextStroke: "3px #fff",
              }}
            >
              {countdown}
            </span>
          </div>
        </div>
      )}

      {/* Corner marks — top-left */}
      <div style={{ position:"absolute", top:0, left:0, width:24, height:24, borderTop:"3px solid #e8112d", borderLeft:"3px solid #e8112d", zIndex:10 }} />
      {/* top-right */}
      <div style={{ position:"absolute", top:0, right:0, width:24, height:24, borderTop:"3px solid #e8112d", borderRight:"3px solid #e8112d", zIndex:10 }} />
      {/* bottom-left */}
      <div style={{ position:"absolute", bottom:0, left:0, width:24, height:24, borderBottom:"3px solid #e8112d", borderLeft:"3px solid #e8112d", zIndex:10 }} />
      {/* bottom-right */}
      <div style={{ position:"absolute", bottom:0, right:0, width:24, height:24, borderBottom:"3px solid #e8112d", borderRight:"3px solid #e8112d", zIndex:10 }} />

      {/* REC badge */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(0,0,0,0.65)",
          padding: "3px 8px",
          borderRadius: 2,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#e8112d",
            display: "inline-block",
            animation: "pulse 1.5s infinite",
          }}
        />
        <span
          style={{
            color: "white",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.2em",
          }}
        >
          LIVE
        </span>
      </div>
    </div>
  );
}
