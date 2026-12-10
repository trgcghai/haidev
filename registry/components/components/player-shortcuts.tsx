import type { KeyboardEvent, ReactElement } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ShortcutHint({
  text,
  children,
}: {
  text: string;
  children: ReactElement;
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{text}</TooltipContent>
    </Tooltip>
  );
}

export async function toggleFullscreen(
  frame: HTMLElement | null,
  report: (message: string) => void,
) {
  try {
    if (document.fullscreenElement === frame && frame)
      await document.exitFullscreen();
    else if (frame && document.fullscreenEnabled)
      await frame.requestFullscreen();
    else report("Fullscreen is unavailable in this browser.");
  } catch {
    report("Could not toggle fullscreen.");
  }
}

export function handlePlayerKey(
  event: KeyboardEvent<HTMLDivElement>,
  media: HTMLMediaElement | null,
  actions: { play: () => void; loop: () => void; fullscreen?: () => void },
) {
  const target = event.target;
  if (
    !media ||
    !(target instanceof HTMLElement) ||
    event.nativeEvent.isComposing ||
    event.altKey ||
    event.metaKey ||
    event.shiftKey ||
    target.closest(
      '[role="combobox"],[role="listbox"],[role="option"],textarea,select,input:not([type="range"]),[contenteditable="true"]',
    )
  )
    return;

  const key = event.key.toLowerCase();
  if (key === "f" && !actions.fullscreen) return;
  if (event.ctrlKey && key !== "l") return;
  // Keep Space available for activating a focused button.
  if (key === " " && target.closest("button")) return;

  if (event.ctrlKey) {
    if (!event.repeat) actions.loop();
  } else if (key === " " || key === "m" || key === "f") {
    if (!event.repeat) {
      if (key === " ") actions.play();
      if (key === "m") media.muted = !media.muted;
      if (key === "f") actions.fullscreen?.();
    }
  } else if (key === "arrowup" || key === "arrowdown") {
    const current = media.muted ? 0 : media.volume;
    media.volume = Math.min(
      1,
      Math.max(0, current + (key === "arrowup" ? 0.05 : -0.05)),
    );
    media.muted = false;
  } else {
    const seekSteps: Record<string, number> = {
      arrowleft: -10,
      arrowright: 10,
      j: -5,
      l: 5,
    };
    if (!Object.hasOwn(seekSteps, key)) return;
    const end = Number.isFinite(media.duration)
      ? media.duration
      : media.seekable.length
        ? media.seekable.end(media.seekable.length - 1)
        : 0;
    if (end > 0)
      media.currentTime = Math.min(
        end,
        Math.max(0, media.currentTime + seekSteps[key]),
      );
  }
  event.preventDefault();
  event.stopPropagation();
}
