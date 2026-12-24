"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface ImageItem {
  id: string;
  src: string;
  alt?: string;
}

export interface ImageStackHoverProps {
  images: readonly ImageItem[];
  size?: keyof typeof presets;
  start?: "left" | "right";
  toggleable?: boolean;
  gap?: number;
  rotate?: number;
  containerClassName?: string;
  imageClassName?: string;
}

const presets = {
  small: { width: 176, height: 128, cardWidth: 80, gap: 48, rotate: 12 },
  medium: { width: 360, height: 225, cardWidth: 144, gap: 72, rotate: 10 },
  large: { width: 480, height: 300, cardWidth: 200, gap: 96, rotate: 8 },
  "extra-large": {
    width: 640,
    height: 400,
    cardWidth: 260,
    gap: 120,
    rotate: 6,
  },
};

export function ImageStackHover({
  images,
  size = "medium",
  start = "right",
  toggleable = false,
  gap = presets[size].gap,
  rotate = presets[size].rotate,
  containerClassName = "",
  imageClassName = "",
}: ImageStackHoverProps) {
  const [pinned, setPinned] = useState(false);

  const visibleImages = images.slice(0, 5);

  const { width, height, cardWidth } = presets[size];

  const cards = visibleImages.map((image, index) => {
    const offset =
      (index - (visibleImages.length - 1) / 2) * (start === "right" ? -1 : 1);
    return (
      // Native images keep the registry component usable outside Next.js. If you are using Next.js, you can replace this with the `next/image` component for better performance.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={image.id}
        src={image.src}
        alt={image.alt ?? ""}
        width={width}
        height={height}
        draggable={false}
        className={cn(
          "absolute inset-0 m-auto aspect-5/6 h-auto origin-bottom rounded-lg border-2 border-white object-cover shadow-md transition-transform duration-500 group-hover:transform-(--fan) group-focus-visible:transform-(--fan) group-aria-pressed:transform-(--fan) motion-reduce:transition-none",
          imageClassName,
        )}
        style={
          {
            zIndex: visibleImages.length - index,
            width: `${(cardWidth / width) * 100}%`,
            rotate: `${offset * 7}deg`,
            "--fan": `translateX(${offset * gap}px) rotate(${offset * rotate}deg)`,
          } as CSSProperties
        }
      />
    );
  });

  const className = cn(
    "group relative inline-block max-w-full align-middle",
    containerClassName,
  );
  const style = { width, aspectRatio: `${width} / ${height}` };

  return toggleable ? (
    <button
      type="button"
      style={style}
      className={className}
      aria-label="Keep image stack open"
      aria-pressed={pinned}
      onClick={() => setPinned((value) => !value)}
    >
      {cards}
    </button>
  ) : (
    <div
      role="group"
      style={style}
      aria-label="Image stack"
      tabIndex={0}
      className={className}
    >
      {cards}
    </div>
  );
}
