"use client";

import { useRef, useState } from "react";
import Camera from "@/components/booth/Camera";
import Countdown from "@/components/booth/Countdown";
import Controls, { Mode } from "@/components/booth/Controls";
import Preview from "@/components/booth/Preview";
import Gallery from "@/components/booth/Gallery";
import { FILTERS } from "@/lib/filters";

export default function BoothPage() {
  const videoRef = useRef<HTMLVideoElement>(null!);
  const canvasRef = useRef<HTMLCanvasElement>(null!);

  const [mode, setMode] = useState<Mode>("single");
  const [filter, setFilter] = useState("none");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string[]>([]);

  const capture = () => {
    const video = videoRef.current!;
    const canvas = canvasRef.current!;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.filter = FILTERS[filter];
    ctx.drawImage(video, 0, 0);

    setPreview(canvas.toDataURL("image/png"));
  };

  const startCountdown = async () => {
    for (let i = 3; i > 0; i--) {
      setCountdown(i);
      await new Promise((r) => setTimeout(r, 1000));
    }
    setCountdown(null);
    capture();
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-xl mb-4">📸 Retro Photo Booth</h1>

      {!preview && (
        <>
          <Camera videoRef={videoRef} />
          <Controls
            mode={mode}
            setMode={setMode}
            filter={filter}
            setFilter={setFilter}
            onCapture={startCountdown}
          />
        </>
      )}

      {preview && (
        <Preview
          image={preview}
          onSave={() => {
            setGallery((g) => [preview, ...g]);
            setPreview(null);
          }}
          onRetake={() => setPreview(null)}
        />
      )}

      <Gallery images={gallery} />

      {countdown && <Countdown value={countdown} />}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
