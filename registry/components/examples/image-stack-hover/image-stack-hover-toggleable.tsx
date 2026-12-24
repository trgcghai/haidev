"use client";

import { useState } from "react";
import { ImageStackHover } from "@/registry/components/components/image-stack-hover/image-stack-hover";

const sizes = ["small", "medium", "large", "extra-large"] as const;

export default function ImageStackHoverToggleable() {
  const [size, setSize] = useState<(typeof sizes)[number]>("medium");
  return (
    <div className="grid w-full justify-items-center gap-3">
      <div
        role="group"
        aria-label="Stack size"
        className="flex flex-wrap justify-center gap-1"
      >
        {sizes.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={size === option}
            onClick={() => setSize(option)}
            className="rounded-md px-2 py-1 text-xs capitalize aria-pressed:bg-muted"
          >
            {option.replace("-", " ")}
          </button>
        ))}
      </div>
      <div className="flex min-h-100 w-full min-w-0 items-center justify-center">
        <ImageStackHover
          size={size}
          start="left"
          toggleable
          images={[
            { id: "four", src: "/samples/image04.png", alt: "Sample image 4" },
            { id: "five", src: "/samples/image05.png", alt: "Sample image 5" },
            { id: "six", src: "/samples/image06.png", alt: "Sample image 6" },
          ]}
        />
      </div>
    </div>
  );
}
