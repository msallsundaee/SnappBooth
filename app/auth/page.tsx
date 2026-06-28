"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  const handleEnter = () => {
    const trimmed = name.trim();
    if (trimmed) {
      localStorage.setItem("snapbooth_guest_name", trimmed);
    }
    router.push("/booth");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Back */}
      <Link
        href="/"
        className="absolute top-6 left-8 text-sm font-bold uppercase tracking-widest text-[#777] hover:text-[#e8112d] transition-colors flex items-center gap-2"
      >
        ← Home
      </Link>

      <div
        className="w-full max-w-md bg-white border-2 border-[#111] p-10"
        style={{ boxShadow: "10px 10px 0 #e8112d" }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <p className="text-[#e8112d] text-4xl mb-3">●</p>
          <h1
            className="text-4xl font-black"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            SNAP<span className="text-[#e8112d]">BOOTH</span>
          </h1>
          <div className="ruled-line mt-4" />
        </div>

        {/* Enter as guest */}
        <div className="mb-6">
          <p
            className="text-xl font-black mb-1"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Enter the Booth
          </p>
          <p className="text-sm text-[#777] mb-6 leading-relaxed">
            No account needed. Enter your name or jump in as a guest.
          </p>

          <label className="block text-[10px] font-bold uppercase tracking-widest text-[#777] mb-2">
            Your Name (optional)
          </label>
          <input
            id="guest-name"
            type="text"
            placeholder="e.g. Alex"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleEnter()}
            className="w-full border-2 border-[#111] bg-[#f7f6f1] px-4 py-3 text-sm font-medium outline-none focus:border-[#e8112d] transition-colors mb-4"
          />

          <button
            id="enter-booth-btn"
            onClick={handleEnter}
            className="btn-primary w-full justify-center text-base py-4"
          >
            🎬 &nbsp;Enter the Booth
          </button>
        </div>

        <p className="text-[10px] text-center text-[#aaa] leading-relaxed">
          Everything stays in your browser. No account, no data sent anywhere.
        </p>
      </div>
    </div>
  );
}
