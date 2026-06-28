"use client";

import { useState } from "react";
import Preview from "./Preview";
import { FILTERS } from "@/lib/filters";

export default function Gallery({
  images,
  filterKey,
}: {
  images: string[];
  filterKey: string;
}) {
  const [viewing, setViewing] = useState<string | null>(null);

  if (images.length === 0) return null;

  const label = FILTERS[filterKey]?.label ?? filterKey;

  return (
    <>
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-6 h-[2px] bg-[#e8112d]" />
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#777]">
            Session Gallery · {images.length} shot{images.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Horizontal filmstrip scroll */}
        <div
          className="flex gap-3 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "thin" }}
        >
          {images.map((img, i) => (
            <button
              key={i}
              id={`gallery-thumb-${i}`}
              onClick={() => setViewing(img)}
              className="flex-none group"
            >
              <div
                className="w-24 h-20 border-2 border-[#111] overflow-hidden transition-all group-hover:shadow-[3px_3px_0_#e8112d]"
                style={{ boxShadow: "2px 2px 0 #111" }}
              >
                <img
                  src={img}
                  alt={`Shot ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[9px] text-center text-[#777] mt-1 font-bold tracking-widest">
                #{String(i + 1).padStart(2, "0")}
              </p>
            </button>
          ))}
        </div>

        <p className="text-[10px] text-[#aaa] mt-2">
          Photos disappear when you leave · Save them first
        </p>
      </div>

      {viewing && (
        <Preview
          image={viewing}
          isStrip={false}
          filterLabel={label}
          onSave={() => setViewing(null)}
          onRetake={() => setViewing(null)}
        />
      )}
    </>
  );
}
