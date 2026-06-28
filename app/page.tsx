import Link from "next/link";
import NavBar from "@/components/common/NavBar";

export default function Home() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* ── NAVBAR ── */}
      <div className="flex-none"><NavBar /></div>

      <main className="flex-1 overflow-y-auto w-full">
      {/* ── HERO ── */}
      <section className="px-4 md:px-8 pt-12 md:pt-20 pb-12 md:pb-16 max-w-7xl mx-auto overflow-hidden">
        {/* Overline */}
        <div className="flex items-center gap-3 md:gap-4 mb-6">
          <div className="w-8 md:w-10 h-[2px] md:h-[3px] bg-[#e8112d]" />
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[#e8112d]">
            Web Photo Booth · Est. 2026
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Text */}
          <div>
            <h1
              className="text-6xl md:text-7xl xl:text-8xl font-black leading-[0.9] mb-6 md:mb-8 tracking-tight break-words"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              CAPTURE
              <br />
              <em className="text-[#e8112d] not-italic">THE</em>
              <br />
              MOMENT.
            </h1>

            <p className="text-[#555] text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md">
              A theatrical web-based photo booth. Take stunning shots,
              apply cinematic filters, assemble film strips — all in
              your browser. No download required.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link href="/booth" className="btn-primary justify-center text-sm md:text-base !px-6 !py-3 md:!px-8 md:!py-4">
                📸 &nbsp;Start Shooting
              </Link>
              <Link href="/gallery" className="btn-secondary justify-center text-sm md:text-base !px-6 !py-3 md:!px-8 md:!py-4">
                🖼 &nbsp;View Gallery
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 md:gap-10 mt-10 md:mt-14 pt-6 md:pt-8 border-t-2 border-[#111]">
              {[
                { n: "12", label: "Filters" },
                { n: "3×", label: "Strip Mode" },
                { n: "∞", label: "Downloads" },
              ].map(({ n, label }) => (
                <div key={label}>
                  <p
                    className="text-3xl md:text-4xl font-black text-[#e8112d]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {n}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-[#777] font-bold mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Film strip mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Shadow card */}
              <div
                className="absolute inset-0 bg-[#e8112d] rounded-none"
                style={{ transform: "translate(10px, 10px)" }}
              />
              {/* Film strip */}
              <div className="relative bg-[#111] p-2 md:p-3 w-64 md:w-72 max-w-full">
                {/* Top sprockets */}
                <div className="flex justify-between mb-2 px-1">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-4 bg-[#333] rounded-sm border border-[#444]"
                    />
                  ))}
                </div>

                {/* Frames */}
                <div className="flex flex-col gap-2">
                  {[
                    { bg: "#1a1a1a", rot: "0deg", label: "FRAME 01" },
                    { bg: "#222", rot: "0deg", label: "FRAME 02" },
                    { bg: "#1a1a1a", rot: "0deg", label: "FRAME 03" },
                  ].map(({ bg, label }, i) => (
                    <div
                      key={i}
                      className="relative overflow-hidden"
                      style={{ background: bg, height: 120 }}
                    >
                      {/* Scan line effect */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px)",
                        }}
                      />
                      {/* Placeholder silhouette */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-[#444] text-3xl mb-1">👤</div>
                          <p className="text-[#333] text-[9px] tracking-[0.2em] font-bold">
                            {label}
                          </p>
                        </div>
                      </div>
                      {/* Red corner mark */}
                      <div className="absolute top-1 right-1 w-2 h-2 bg-[#e8112d]" />
                    </div>
                  ))}
                </div>

                {/* Bottom sprockets */}
                <div className="flex justify-between mt-2 px-1">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-4 bg-[#333] rounded-sm border border-[#444]"
                    />
                  ))}
                </div>

                {/* Red footer bar */}
                <div className="mt-2 text-center">
                  <p className="text-[#e8112d] text-[8px] tracking-[0.35em] font-bold uppercase">
                    SnapBooth · 35mm · ©2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RED RULED DIVIDER ── */}
      <div className="px-4 md:px-8 max-w-7xl mx-auto">
        <div className="ruled-line" />
      </div>

      {/* ── FEATURES ── */}
      <section className="px-4 md:px-8 py-12 md:py-20 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 md:gap-4 mb-8 md:mb-12">
          <div className="w-8 md:w-10 h-[2px] md:h-[3px] bg-[#e8112d]" />
          <h2
            className="text-2xl md:text-3xl font-black"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What You Get
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "📸",
              title: "Instant Capture",
              desc: "Live webcam feed with real-time filter preview. Single shots or 3-frame film strips — captured in a blink.",
              accent: "#e8112d",
            },
            {
              icon: "🎞",
              title: "Cinematic Filters",
              desc: "12 hand-tuned filters: B&W, Sepia, Vintage, Noir, Vivid, Matte and more. See them live before you shoot.",
              accent: "#e8112d",
            },
            {
              icon: "⬇️",
              title: "Download & Share",
              desc: "Save to your device, copy to clipboard, or share directly. Your session gallery lives in your browser.",
              accent: "#e8112d",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card-theatrical group cursor-default">
              <div className="text-4xl mb-4">{icon}</div>
              <hr className="ruled-line mb-4" />
              <h3
                className="text-xl font-black mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {title}
              </h3>
              <p className="text-[#555] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-[#e8112d] border-t-2 border-b-2 border-[#111] py-12 md:py-16 px-4 md:px-8 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h2
            className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready for<br />
            <em>your close-up?</em>
          </h2>
          <Link
            href="/booth"
            className="inline-flex items-center justify-center gap-2 md:gap-3 bg-white text-[#111] font-black text-base md:text-lg px-6 py-4 md:px-10 md:py-5 border-2 border-[#111] uppercase tracking-wide"
            style={{ boxShadow: "5px 5px 0 #111" }}
          >
            🎬 &nbsp;Open the Booth
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-4 md:px-8 py-6 md:py-8 border-t-2 border-[#111] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 max-w-7xl mx-auto">
        <p
          className="font-black text-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          SNAP<span className="text-[#e8112d]">BOOTH</span>
        </p>
        <p className="text-[10px] sm:text-xs text-[#777] tracking-widest uppercase text-center sm:text-left">
          LIVE · LAUGH · LOVE A PIC
        </p>
      </footer>
      </main>
    </div>
  );
}
