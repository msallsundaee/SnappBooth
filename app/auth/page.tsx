"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) setMessage(error.message);
    else setMessage("Check your email for login link!");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-3xl font-bold">Login / Sign Up</h1>
      <input
        type="email"
        placeholder="Enter your email"
        className="px-4 py-2 rounded text-black"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        onClick={handleLogin}
        className="px-6 py-2 rounded bg-white text-black"
      >
        Send Magic Link
      </button>
      {message && <p className="text-white">{message}</p>}
    </div>
  );
}
