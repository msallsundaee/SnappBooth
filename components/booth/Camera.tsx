"use client";

import { useEffect, useRef } from "react";

export default function Camera({
  videoRef,
}: {
  videoRef: React.RefObject<HTMLVideoElement>;
}) {
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
  }, [videoRef]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      className="rounded-xl w-full max-w-md"
    />
  );
}
