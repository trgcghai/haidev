"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function PlayerPlayButton({
  playing,
  media,
  onClick,
}: {
  playing: boolean;
  media: "audio" | "video";
  onClick: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-keyshortcuts="Space"
            size="icon-lg"
            className="rounded-full"
            aria-label={`${playing ? "Pause" : "Play"} ${media}`}
            onClick={onClick}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        }
      />
      <TooltipContent>
        {playing ? "Pause (Space)" : "Play (Space)"}
      </TooltipContent>
    </Tooltip>
  );
}

export function PlayerMuteButton({
  muted,
  volume,
  media,
  onClick,
}: {
  muted: boolean;
  volume: number;
  media: "audio" | "video";
  onClick: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-keyshortcuts="M ArrowUp ArrowDown"
            size="icon-lg"
            variant="ghost"
            className="rounded-full hover:bg-transparent"
            aria-label={`${muted ? "Unmute" : "Mute"} ${media}`}
            onClick={onClick}
          >
            {muted || !volume ? <VolumeX /> : <Volume2 />}
          </Button>
        }
      />
      <TooltipContent>Mute (M)</TooltipContent>
    </Tooltip>
  );
}
