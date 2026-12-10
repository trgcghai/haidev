"use client";

import { useState } from "react";
import { Pause, Play, Repeat, Volume2, VolumeX } from "lucide-react";
import { usePlayer, type PlayerProps } from "./usePlayer";
import { handlePlayerKey } from "./player-helpers";
export type { PlayerHandle, PlayerProps } from "./usePlayer";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Button } from "@/components/ui/button";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

function timestamp(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}

export function AudioPlayer(props: PlayerProps) {
  const {
    mediaProps,
    ref,
    playing,
    time,
    duration,
    volume,
    muted,
    rate,
    setRate,
    loop,
    actions,
    preview,
    setPreview,
    seekTo,
    error,
  } = usePlayer<HTMLAudioElement>(props);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [remaining, setRemaining] = useState(false);

  const position = preview ?? time;
  return (
    <Card
      role="region"
      tabIndex={0}
      onKeyDownCapture={(event) => {
        handlePlayerKey(event, ref.current, actions);
      }}
      aria-label={props["aria-label"] ?? "Audio player"}
      className={cn(
        "gap-0 py-0 [--card-spacing:--spacing(3)]",
        props.className,
      )}
    >
      <audio {...mediaProps} className="hidden" />
      <CardContent className={props.controls === false ? "py-3" : "pt-3"}>
        <Slider
          aria-label="Seek audio"
          aria-keyshortcuts="ArrowLeft ArrowRight J L"
          className="min-w-0"
          min={0}
          max={duration || 1}
          step={0.1}
          disabled={duration <= 0}
          value={[Math.min(preview ?? time, duration)]}
          onValueChange={(value) =>
            setPreview(Array.isArray(value) ? value[0] : Number(value))
          }
          onValueCommitted={(value) => {
            const target = Array.isArray(value) ? value[0] : Number(value);
            seekTo(target);
            setPreview(null);
          }}
        />
      </CardContent>
      {props.controls !== false && (
        <CardFooter className="flex-wrap gap-1.5 py-2 mt-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  aria-keyshortcuts="Space"
                  size="icon-lg"
                  className="rounded-full"
                  aria-label={playing ? "Pause audio" : "Play audio"}
                  onClick={actions.play}
                >
                  {playing ? <Pause /> : <Play />}
                </Button>
              }
            />
            <TooltipContent>
              {playing ? "Pause (Space)" : "Play (Space)"}
            </TooltipContent>
          </Tooltip>
          <Button
            variant="ghost"
            size="sm"
            className="mr-auto font-mono tabular-nums"
            title={remaining ? "Show elapsed time" : "Show remaining time"}
            aria-label={remaining ? "Show elapsed time" : "Show remaining time"}
            onClick={() => setRemaining(!remaining)}
          >
            {remaining
              ? "-" + timestamp(Math.max(0, duration - position))
              : timestamp(position)}{" "}
            / {timestamp(duration)}
          </Button>
          <div className="relative size-8 shrink-0">
            <div
              role="group"
              aria-label="Audio volume"
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setVolumeOpen(true);
              }}
              onPointerLeave={(event) => {
                if (
                  !event.currentTarget.matches(":has(:focus-visible)") &&
                  event.buttons === 0
                )
                  setVolumeOpen(false);
              }}
              onPointerUp={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  !event.currentTarget.matches(":hover")
                )
                  setVolumeOpen(false);
              }}
              onFocus={(event) => {
                if (event.target.matches(":focus-visible")) setVolumeOpen(true);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setVolumeOpen(false);
              }}
              data-open={volumeOpen}
              className="absolute inset-y-0 right-0 z-10 flex w-8 flex-row-reverse items-center overflow-hidden rounded-full ring-1 ring-inset ring-transparent transition-[width] duration-100 ease-out data-[open=true]:w-28 data-[open=true]:bg-popover data-[open=true]:text-popover-foreground data-[open=true]:ring-border motion-reduce:transition-none"
            >
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      aria-keyshortcuts="M ArrowUp ArrowDown"
                      size="icon-lg"
                      variant="ghost"
                      className="rounded-full hover:bg-transparent"
                      aria-label={muted ? "Unmute audio" : "Mute audio"}
                      onClick={() => {
                        setVolumeOpen(true);
                        actions.mute();
                      }}
                    >
                      {muted || !volume ? <VolumeX /> : <Volume2 />}
                    </Button>
                  }
                />
                <TooltipContent>Mute (M)</TooltipContent>
              </Tooltip>
              <div inert={!volumeOpen} className="shrink-0 px-2">
                <Slider
                  aria-label="Audio volume"
                  className="data-horizontal:w-16 shrink-0"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[muted ? 0 : volume]}
                  onValueChange={(value) => {
                    actions.volume(
                      Array.isArray(value) ? value[0] : Number(value),
                    );
                  }}
                />
              </div>
            </div>
          </div>
          <Select
            value={rate}
            onValueChange={(value) => {
              if (value != null) setRate(value);
            }}
          >
            <SelectTrigger
              className="w-20"
              aria-label="Audio playback speed"
              size="sm"
            >
              <SelectValue>{rate}x</SelectValue>
            </SelectTrigger>
            <SelectContent
              className="min-w-0 w-(--anchor-width)"
              alignItemWithTrigger={false}
            >
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                <SelectItem key={speed} value={speed}>
                  {speed}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  aria-keyshortcuts="Control+L"
                  variant={loop ? "secondary" : "ghost"}
                  size="icon-lg"
                  aria-label="Loop audio"
                  aria-pressed={loop}
                  onClick={actions.loop}
                >
                  <Repeat className={loop ? "text-primary" : undefined} />
                </Button>
              }
            />
            <TooltipContent>Loop (Ctrl + L)</TooltipContent>
          </Tooltip>
        </CardFooter>
      )}
      {error && (
        <Alert variant="destructive" className="border-none">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </Card>
  );
}
