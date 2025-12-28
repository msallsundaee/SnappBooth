import Link from "next/link";

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">📸 SnapBooth</h1>
      <p className="text-neutral-400">
        Capture moments instantly — no login required
      </p>

      <div className="flex gap-4">
        <Link
          href="/booth"
          className="rounded-xl bg-white px-6 py-3 text-black"
        >
          Start as Guest
        </Link>

        <Link
          href="/auth"
          className="rounded-xl border border-neutral-700 px-6 py-3"
        >
          Login
        </Link>
      </div>
    </main>
  );
}
