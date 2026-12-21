"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const INSTAGRAM_POSTS = [
  {
    src: "https://res.cloudinary.com/dz2ur1rtv/image/upload/v1797814960/q9otkng3by057miwmqct.jpg",
    alt: "RMS Voltage Diagram",
  },
  {
    src: "https://res.cloudinary.com/dz2ur1rtv/image/upload/v1767740921/cbu2eybo6pbdm0dj0jtg.jpg",
    alt: "Shark Biting Cable",
  },
];

export default function InstagramPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % INSTAGRAM_POSTS.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + INSTAGRAM_POSTS.length) % INSTAGRAM_POSTS.length,
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const activePost = activeIndex !== null ? INSTAGRAM_POSTS[activeIndex] : null;

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-8">
      <header className="space-y-2 pb-4 border-b border-border">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Instagram
          </h1>
          <span className="font-mono text-xs text-ink-muted">
            {String(INSTAGRAM_POSTS.length).padStart(2, "0")} photos
          </span>
        </div>
        <p className="text-sm text-ink-secondary">
          Selected snapshots and visual notes.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {INSTAGRAM_POSTS.map((post, index) => (
          <button
            key={post.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View full size: ${post.alt}`}
            className="group relative aspect-4/3 w-full overflow-hidden border border-border bg-surface cursor-pointer block focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
          >
            <Image
              alt={post.alt}
              src={post.src}
              fill
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-ink/85 flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] max-h-[88vh] flex flex-col items-end gap-2 cursor-default"
          >
            <div className="flex items-center gap-4 font-mono text-xs text-bg/80">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + INSTAGRAM_POSTS.length) %
                        INSTAGRAM_POSTS.length,
                  )
                }
                className="hover:text-bg cursor-pointer"
              >
                [prev]
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % INSTAGRAM_POSTS.length,
                  )
                }
                className="hover:text-bg cursor-pointer"
              >
                [next]
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="hover:text-bg cursor-pointer"
              >
                [close]
              </button>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePost.src}
              alt={activePost.alt}
              className="max-w-[92vw] max-h-[82vh] w-auto h-auto object-contain border border-bg/20 bg-ink"
            />
          </div>
        </div>
      )}
    </main>
  );
}
