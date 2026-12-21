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
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqamtJLG5rFRV3Ac8K7bfkKuh2IE25Tk0xA0WWt6b0UDuYu4QxIP7Hw2HYS_QY_HqJPhdM274SzienSCjvl4xf7ZIHMMchM0ucaj-vK2azwWa2c-7BNPPcL_fLGEt4OPYKuYjdBLzrF6Ay0YhMF-6aoQf_OGjn6mqnaCa01ODEsQY2qvXMYva4ApL6jsx7Mi4Fsw4lfDl7iyT3F46FxKp-2GhClXn800RT5LP7ET7hEs392suPjYTUoJNC85UlZefRCtI2V85gqnFI",
    alt: "Industrial Machinery",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPBTf2NRQMfea5pwnsDD8JoXZ4Ga3zke9fj8Mnjjp7zhBoPeVsTEcDnNTeXWoKExWr92uEIUtDdBZXKKdra3ihEJLLBgk1yiAlxPra-BXsRsPhcqDaldRuvDBh4BxgrAi5LRnCv14JMCIvymyjMAGNWP8vklg-qyvop0cZv6Bi8pofy7qyl0kaMlTST8chTV3JIui6IUZObigblC37aqrmVWRh5aF0yi2DUgT9l6d_J074lg_Atqt658y5NaH5oY_QwZC6S4S6yjVs",
    alt: "Meal Prep Layout",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGiKwJ5UxxLKXYoOwkWonlUkvoGj7cgGtJi3_uBIwbtSpZvymu1ksA-MitSVyAnESzjWA1-tQ0px2Uk3PYJjXqj1qjFnGFEKZu6wekQf_xDoRig21YclhUr2CO3h_eXnrL8Ans5kbT6D8LeTtfx4FWbWCUSEXWlluz-WZLod4ATjBIBEQooqOq71HcYd-7ZsL3kn8NMoPZiWoAM9-gEn_UguFdgxDjA4rn2wmOwGY6npVESCz1ugCjAf_yebjZQk9rFwyEYcFVKy3h",
    alt: "Soil and Garden",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvhM6xoB_0HJtpG97oLeLKH14rkkKXJLPEFLkR8ffO7hrvJh9AxscWFit4L_4EZ7e86dStE1G33NBDhVPp32NKOtIfOsa6NZhjrmyotktriYZA7F6egzFZ3ES7d2nXaGdeOx-WwijNIymrmBiNMDtBoP76d-8KM7rAOM90ylJ-o4TWnYLuMJMmIXOEEwDDH1zcj9j9CDtu9E5qsZ0-8ylt5vM7OO-Z2nEt831GRrvGkshfGY39IrOlYVGmX217Yvw0GqouCWtp9CKU",
    alt: "Soccer Field",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM9jQZ9tzZyMNhgUvB6yJ8mxUABDUSEIuZec4audLg3qs8KfznqBdLjOZe1D870crFfG9el5HtoQZ2ynWuJuwkbKw2-UYCxN4PWgrkJRd7b8hvMw_i6y_LXBS_9unrBK4MIFLEh4Y9seGMdwTnJSlE-iR7uLIKPJyvwP0ujkNHhlr7GMg7VcQSp3RnrqfrmQ18KpeNbaSRS0-iez6k0Cz7y1v6QpbsGvysS3DlZNzfOq3UxwZHP5PIO80fdsBydQGwq3IpL0DFU2Cy",
    alt: "Home Construction Detail",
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
