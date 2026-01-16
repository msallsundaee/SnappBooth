import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight text-yellow-400 drop-shadow-[3px_3px_0_#000]">
          SNAPBOOTH
        </h1>

        <div className="flex items-center gap-10 font-bold">
          <Link href="#" className="hover:underline">
            Explore
          </Link>
          <Link href="#" className="text-neutral-400">
            About
          </Link>
          <Link
            href="/auth"
            className="rounded-xl bg-black px-5 py-2 text-yellow-400 shadow-[3px_3px_0_#000]"
          >
            Log in
          </Link>
        </div>
      </nav>

      {/* HERO a*/}
      <section className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <h2 className="text-6xl font-extrabold leading-tight text-yellow-400 drop-shadow-[5px_5px_0_#000]">
            CAPTURE MOMENTS
            <br />
            WITH STYLE.
            <br />
            INSTANTLY.
          </h2>

          <p className="mt-6 max-w-md text-lg text-neutral-600">
            A modern web-based photo booth that lets you take, save,
            and share photos in seconds.
          </p>

          <Link
            href="/booth"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-black px-8 py-4 text-lg font-bold text-yellow-400 shadow-[4px_4px_0_#000]"
          >
            📸 START
          </Link>
        </div>

        {/* RIGHT – PREVIEW FRAME */}
        <div className="flex justify-center">
          <div className="relative h-[420px] w-[320px] rounded-2xl border-2 border-black bg-[#f7f6f1] shadow-[6px_6px_0_#000]">
            <div className="absolute inset-6 rounded-xl bg-yellow-300"></div>
          </div>
        </div>
      </section>
    </main>
  );
}
