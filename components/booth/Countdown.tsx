"use client";

import { useEffect, useState } from "react";

export default function Countdown({ value }: { value: number }) {
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey((k) => k + 1);
  }, [value]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      {/* Flash overlay */}
      <div
        className="absolute inset-0 bg-white"
        style={{
          animation: "flash 0.35s ease-out forwards",
        }}
      />

      {/* Number */}
      <div
        key={key}
        className="relative z-10 animate-countdown-pop"
      >
        <p
          className="text-[200px] font-black text-[#e8112d] leading-none select-none"
          style={{
            fontFamily: "'Playfair Display', serif",
            textShadow: "8px 8px 0 #111",
            WebkitTextStroke: "2px #111",
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
