"use client";

import { cn } from "@/lib/utils";
import { ImageOff } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export interface ImageItem {
  id: string;
  src: string;
  alt?: string;
}

function PanelImage({
  image,
  grayscale,
}: {
  image: ImageItem;
  grayscale: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !image.src?.trim()) {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center bg-gray-200 dark:bg-gray-500"
      >
        <ImageOff className="size-8 text-gray-400 dark:text-gray-200" />
      </span>
    );
  }

  return (
    // Native images keep the registry component usable outside Next.js. If you are using Next.js, you can replace this with the `next/image` component for better performance.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={image.alt || ""}
      draggable={false}
      onError={() => setFailed(true)}
      className={cn(
        "absolute inset-0 block size-full object-cover",
        grayscale && "grayscale",
      )}
    />
  );
}

export interface ExpandableCarouselProps {
  /** The images to display in the carousel. */
  images: readonly ImageItem[];

  /** The gap between the images in pixels. */
  gap?: number;

  /** The index of the image to display first. */
  defaultActiveIndex?: number;

  /** The flex-grow value for the expanded image. */
  expandedFlex?: number;

  /** The flex-grow value for the collapsed images. */
  collapsedFlex?: number;

  /** Whether the carousel should automatically advance to the next image. */
  autoPlay?: boolean;

  /** The interval in milliseconds between automatic advances. */
  intervalMs?: number;

  /** The label for the carousel, used for accessibility. */
  label?: string;

  /** Show the alt badge of the active image. */
  showAlt?: boolean;

  /** Use a square expanded panel or the default responsive video frame. */
  ratio?: "video" | "square";

  /** Grayscale effect for images. */
  grayscale?: "inactive" | "all" | "none";

  className?: string;
}

export function ExpandableCarousel({
  images,
  gap = 4,
  defaultActiveIndex = 0,
  expandedFlex = 4,
  collapsedFlex = 1,
  autoPlay = true,
  intervalMs = 5000,
  label = "Image carousel",
  showAlt = false,
  ratio = "video",
  grayscale = "none",
  className = "",
}: ExpandableCarouselProps) {
  const [selection, setSelection] = useState(() => ({
    index: Number.isFinite(defaultActiveIndex)
      ? Math.trunc(defaultActiveIndex)
      : 0,
  }));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion() ?? true;
  const count = images.length;
  const active = Math.max(0, Math.min(selection.index, count - 1));
  const collapsed =
    Number.isFinite(collapsedFlex) && collapsedFlex > 0 ? collapsedFlex : 1;
  const expanded =
    Number.isFinite(expandedFlex) && expandedFlex > collapsed
      ? expandedFlex
      : collapsed * 4;

  useEffect(() => {
    if (
      !autoPlay ||
      reducedMotion ||
      count < 2 ||
      !Number.isFinite(intervalMs) ||
      intervalMs <= 0
    )
      return;
    const timer = window.setTimeout(
      () => setSelection({ index: (active + 1) % count }),
      intervalMs,
    );
    return () => window.clearTimeout(timer);
    // A fresh selection restarts the timer even when reselecting the current panel.
  }, [selection, active, count, autoPlay, intervalMs, reducedMotion]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
        next = (index - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      case "Enter":
      case " ":
        event.preventDefault();
      default:
        return;
    }
    event.preventDefault();
    setSelection({ index: next });
    buttons.current[next]?.focus({ preventScroll: true });
  }

  if (!count) return null;

  // The row keeps this height while flex-grow animates between selections.
  const expandedShare =
    expanded / Math.max(1, expanded + collapsed * (count - 1));
  const squareSize = `calc((100cqw - ${Math.max(0, gap) * (count - 1)}px) * ${expandedShare})`;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn(
        "flex w-full overflow-hidden",
        ratio === "square" ? "@container" : "h-[clamp(11.5rem,36.8vw,27.6rem)]",
        className,
      )}
      style={{ gap }}
    >
      {images.map((image, index) => (
        <motion.button
          key={image.id}
          initial={false}
          animate={index === active ? "expanded" : "collapsed"}
          variants={{
            expanded: { flexGrow: expanded },
            collapsed: { flexGrow: collapsed },
          }}
          transition={{
            type: "tween",
            duration: reducedMotion ? 0 : 0.5,
            ease: "easeOut",
            when: index === active ? "beforeChildren" : undefined,
          }}
          data-count={count}
          style={ratio === "square" ? { height: squareSize } : undefined}
          ref={(element) => {
            buttons.current[index] = element;
          }}
          type="button"
          aria-label={image.alt?.trim() || `Image ${index + 1}`}
          aria-pressed={index === active}
          onClick={() => setSelection({ index })}
          onKeyDown={(event) => navigate(event, index)}
          className="relative min-w-[min(1px,calc(100%/attr(data-count_number,1)))] basis-0 cursor-pointer overflow-hidden border-0 p-0 -outline-offset-4"
        >
          <PanelImage
            key={image.src}
            image={image}
            grayscale={
              grayscale === "all" ||
              (grayscale === "inactive" && index !== active)
            }
          />
          {showAlt && image.alt && (
            <motion.span
              aria-hidden="true"
              variants={{
                collapsed: {
                  clipPath: "inset(0 50% round 0.5rem)",
                  transition: { duration: 0.1, ease: "easeIn", type: "tween" },
                },
                expanded: { clipPath: "inset(0 0% round 0.5rem)" },
              }}
              transition={{
                type: "tween",
                duration: reducedMotion ? 0 : 0.1,
                ease: "easeOut",
              }}
              className="absolute bottom-1 left-1/2 -translate-x-1/2 block bg-black/70 px-3 py-1.5 rounded-lg text-xs text-foreground"
            >
              {image.alt}
            </motion.span>
          )}
        </motion.button>
      ))}
    </div>
  );
}
