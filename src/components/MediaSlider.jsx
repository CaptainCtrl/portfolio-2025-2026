import React, { useState } from "react";

function MediaSlider({ media }) {
  const slides = [];

  if (media.video) {
    slides.push({ type: "video", src: media.video });
  }

  if (media.images.length > 0) {
    media.images.forEach((img) => {
      slides.push({ type: "image", src: img });
    });
  }

  const [index, setIndex] = useState(0);

  if (!slides.length) return null;

  const next = () => setIndex((i) => (i + 1) % slides.length);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  const current = slides[index];

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-neutral-100 ">
      {current.type === "image" ? (
        <img
          src={current.src}
          alt=""
          className="absolute inset-0 w-full h-full object-contain"
        />
      ) : (
        <video
          src={current.src}
          controls
          className="absolute inset-0 w-full h-full object-contain"
        />
      )}

      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2
             p-2 rounded-full
             bg-white/70 backdrop-blur-sm
             text-neutral-600 hover:text-neutral-900
             shadow-sm"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2
             p-2 rounded-full
             bg-white/70 backdrop-blur-sm
             text-neutral-600 hover:text-neutral-900
             shadow-sm"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}

export default MediaSlider;
