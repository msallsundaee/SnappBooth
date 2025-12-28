"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useRef, useState } from "react";

export default function BoothPage() {
const uploadPhoto = async () => {
  if (!photo) return;

  const blob = await (await fetch(photo)).blob();
  const fileName = `guest/booth_${Date.now()}.png`;

  const { error } = await supabase.storage
    .from("photos")
    .upload(fileName, blob);

  if (error) {
    console.error(error);
    alert("Upload failed");
    return;
  }

  alert("Photo saved!");
};

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("Camera access denied or not available");
      }
    };

    startCamera();
  }, []);

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setPhoto(imageData);
  };

  const retake = () => setPhoto(null);

  

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-2xl font-semibold mb-4">📸 Photo Booth</h1>

      {error && <p className="text-red-500">{error}</p>}

      {!photo ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="rounded-lg w-full max-w-md"
          />
          <button
            onClick={takePhoto}
            className="mt-4 px-6 py-2 bg-white text-black rounded-lg"
          >
            Take Photo
          </button>
        </>
      ) : (
        <>
          <img
            src={photo}
            alt="Captured"
            className="rounded-lg w-full max-w-md"
          />
          <div className="flex gap-4 mt-4">
            <button
              onClick={retake}
              className="px-4 py-2 bg-gray-700 rounded-lg"
            >
              Retake
            </button>
            <button
                onClick={uploadPhoto}
                className="px-4 py-2 bg-green-600 rounded-lg"
                >
                Save
            </button>
          </div>
        </>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
