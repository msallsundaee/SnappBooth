"use client";

import { useEffect, useRef, useState } from "react";

type Photo = {
  id: number;
  url: string;
};

const filters = ["none", "grayscale(100%)", "sepia(80%)", "invert(100%)", "contrast(150%)"];
const frames = ["none", "/frames/frame1.png", "/frames/frame2.png", "/frames/frame3.png"];

export default function Camera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [countdown, setCountdown] = useState(0);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentFilter, setCurrentFilter] = useState("none");
  const [currentFrame, setCurrentFrame] = useState("none");
  const [photoId, setPhotoId] = useState(0);

  // Start camera
  useEffect(() => {
    async function startCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
    }
    startCamera();
  }, []);

  // Countdown
  useEffect(() => {
    if (countdown === 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const takePhoto = () => {
    if (countdown > 0) return;
    setCountdown(3);

    setTimeout(() => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Draw video with filter
      ctx.filter = currentFilter;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Draw frame overlay
      if (currentFrame !== "none") {
        const frameImg = new Image();
        frameImg.src = currentFrame;
        frameImg.onload = () => {
          ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height);
          savePhoto(canvas);
        };
      } else {
        savePhoto(canvas);
      }
    }, 3000);
  };

  const savePhoto = (canvas: HTMLCanvasElement) => {
    const url = canvas.toDataURL("image/png");
    setPhotos([...photos, { id: photoId, url }]);
    setPhotoId(photoId + 1);
  };

  const downloadPhoto = (url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = "snapbooth.png";
    a.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Video */}
      <div className="relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className={`rounded-xl ${countdown > 0 ? "opacity-50" : "opacity-100"}`}
          style={{ filter: currentFilter }}
        />
        {countdown > 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
            {countdown}
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* Controls */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={takePhoto}
          className="rounded-full bg-white px-6 py-3 text-black"
        >
          Capture
        </button>

        {/* Filters */}
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setCurrentFilter(f)}
            className={`rounded px-3 py-1 border ${
              currentFilter === f ? "border-white" : "border-gray-500"
            }`}
          >
            {f.replace(/[^a-zA-Z]/g, "") || "none"}
          </button>
        ))}

        {/* Frames */}
        {frames.map((f) => (
          <button
            key={f}
            onClick={() => setCurrentFrame(f)}
            className={`rounded px-3 py-1 border ${
              currentFrame === f ? "border-white" : "border-gray-500"
            }`}
          >
            {f === "none" ? "No Frame" : f.split("/")[2].split(".")[0]}
          </button>
        ))}
      </div>

      {/* Photo Strip Gallery */}
      <div className="mt-6 flex flex-col gap-2 items-center">
        {photos.map((photo) => (
          <div key={photo.id} className="flex flex-col items-center gap-1">
            <img
              src={photo.url}
              alt="snapshot"
              className="w-40 h-80 object-cover rounded-xl"
            />
            <div className="flex gap-2">
              <button
                onClick={() => downloadPhoto(photo.url)}
                className="px-3 py-1 rounded bg-white text-black text-sm"
              >
                Download
              </button>
              <a
                href={photo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded border border-white text-sm"
              >
                Share
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
