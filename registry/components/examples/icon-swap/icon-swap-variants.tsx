import { Bookmark, Heart, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { IconSwap } from "@/registry/components/components/icon-swap/icon-swap";

export default function IconSwapVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconSwap aria-label="Playback" fromIcon={<Play />} toIcon={<Pause />} />
      <IconSwap
        aria-label="Favorite"
        variant="ghost"
        fromIcon={<Heart />}
        toIcon={<Heart className="text-rose-500" fill="currentColor" />}
      />
      <IconSwap
        aria-label="Bookmark"
        fromIcon={<Bookmark />}
        toIcon={<Bookmark fill="white" />}
        variant="outline"
        size="icon-lg"
        className="rounded-full"
      />
      <IconSwap
        aria-label="Mute"
        variant="secondary"
        fromIcon={<Volume2 />}
        toIcon={<VolumeX />}
      />
    </div>
  );
}
