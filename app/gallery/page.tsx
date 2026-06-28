"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NavBar from "@/components/common/NavBar";
import { getPhotos, deletePhoto, SavedPhoto } from "@/lib/storage";
import { FILTERS } from "@/lib/filters";

export default function PhotosPage() {
  const [photos, setPhotos] = useState<SavedPhoto[]>([]);
  const [lightbox, setLightbox] = useState<SavedPhoto | null>(null);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    let isCancelled = false;
    setTimeout(async () => {
      const p = await getPhotos();
      if (!isCancelled) {
        setPhotos(p);
        setLoading(false);
      }
    }, 50);
    return () => { isCancelled = true; };
  }, []);

  const handleDelete = async (id: string) => {
    await deletePhoto(id);
    const p = await getPhotos();
    setPhotos(p);
    if (lightbox?.id === id) setLightbox(null);
  };

  const handleDownload = (photo: SavedPhoto) => {
    const a = document.createElement("a");
    a.href = photo.dataUrl;
    a.download = `snapbooth-${photo.mode}-${photo.id}.png`;
    a.click();
  };

  if (!mounted) return null;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* ── NAV ── */}
      <div className="flex-none"><NavBar showBackArrow backHref="/booth" /></div>
      

      <main className="flex-1 overflow-y-auto max-w-7xl mx-auto px-8 py-12 w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-[3px] bg-[#e8112d]" />
              <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#e8112d]">
                Saved Photos
              </p>
            </div>
            <h1
              className="text-5xl font-black"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your Gallery
            </h1>
          </div>
          {photos.length > 0 && (
            <p className="text-sm text-[#777] font-medium">
              {photos.length} photo{photos.length !== 1 ? "s" : ""} saved
            </p>
          )}
        </div>

        <div className="ruled-line mb-10" />

        {/* Empty state */}
        {loading ? (
          <div className="text-center py-24 animate-pulse">
            <p className="text-lg font-bold tracking-widest uppercase text-[#777]">
              Developing...
            </p>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-24">
            <div
              className="inline-block border-2 border-[#111] bg-white px-16 py-14"
              style={{ boxShadow: "8px 8px 0 #e8112d" }}
            >
              <p className="text-6xl mb-6">🎞</p>
              <h2
                className="text-2xl font-black mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                No Photos Yet
              </h2>
              <p className="text-[#777] mb-8">
                Head to the booth and shoot something spectacular.
              </p>
              <Link href="/booth" className="btn-primary">
                📸 &nbsp;Open Booth
              </Link>
            </div>
          </div>
        ) : (
          /* Photo grid */
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-6 space-y-6">
            {photos.map((photo) => {
              const filter = FILTERS[photo.filter];
              const date = new Date(photo.createdAt);
              const dateStr = date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              const timeStr = date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div key={photo.id} className="break-inside-avoid">
                  <div className="polaroid group cursor-pointer" onClick={() => setLightbox(photo)}>
                    <img
                      src={photo.dataUrl}
                      alt={`Photo — ${filter?.label ?? photo.filter}`}
                      className="w-full block"
                    />
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#555]">
                          {filter?.icon} {filter?.label ?? photo.filter}
                        </p>
                        <p className="text-[9px] text-[#aaa]">
                          {dateStr} · {timeStr}
                        </p>
                      </div>
                      {photo.mode === "strip" && (
                        <span className="text-[9px] bg-[#e8112d] text-white px-1.5 py-0.5 font-bold uppercase tracking-wide">
                          Strip
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div
          className="!fixed inset-0 z-50 bg-[#f7f6f1]/95 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-2xl animate-pop-out"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#e8112d] font-bold mb-1">
                  {FILTERS[lightbox.filter]?.icon} {FILTERS[lightbox.filter]?.label ?? lightbox.filter}
                </p>
                <h2
                  className="text-2xl font-black"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {lightbox.mode === "strip" ? "Film Strip" : "Single Shot"}
                </h2>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="text-xl font-bold hover:text-[#e8112d] transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Image */}
            <div
              className="border-2 border-[#111] mb-5 overflow-hidden"
              style={{ boxShadow: "8px 8px 0 #e8112d" }}
            >
              <img
                src={lightbox.dataUrl}
                alt="Photo"
                className="w-full object-contain max-h-[60vh]"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                id="lightbox-download"
                onClick={() => handleDownload(lightbox)}
                className="btn-primary w-full sm:w-auto flex-1 justify-center"
              >
                ↓ &nbsp;Download
              </button>
              <button
                id="lightbox-delete"
                onClick={() => handleDelete(lightbox.id)}
                className="btn-secondary border-[#e8112d] text-[#e8112d] hover:bg-[#e8112d] hover:text-white w-full sm:w-auto flex-1 justify-center"
                style={{ boxShadow: "3px 3px 0 #e8112d" }}
              >
                🗑 Delete
              </button>
              <button
                id="lightbox-close"
                onClick={() => setLightbox(null)}
                className="sm:ml-auto btn-secondary w-full sm:w-auto justify-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
