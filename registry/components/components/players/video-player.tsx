"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, Repeat, Volume2, VolumeX } from "lucide-react";
import { usePlayer, type PlayerProps } from "./usePlayer";
import { handlePlayerKey, toggleFullscreen } from "./player-helpers";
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
} from "./player-select";

function timestamp(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}

export function VideoPlayer(props: PlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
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
    reportError,
  } = usePlayer<HTMLVideoElement>(props);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [remaining, setRemaining] = useState(false);

  const [active, setActive] = useState(true);
  const [speedOpen, setSpeedOpen] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const controlsVisible = active || volumeOpen || speedOpen || preview !== null;

  const scheduleHide = useCallback(() => {
    clearTimeout(hideTimer.current);

    hideTimer.current = setTimeout(() => setActive(false), 1500);
  }, []);

  useEffect(() => {
    scheduleHide();
    return () => clearTimeout(hideTimer.current);
  }, [scheduleHide]);

  function showControls() {
    setActive(true);
    scheduleHide();
  }

  const position = preview ?? time;
  const fullscreen = () => toggleFullscreen(playerRef.current, reportError);

  return (
    <Card
      ref={playerRef}
      role="region"
      tabIndex={0}
      onKeyDownCapture={(event) => {
        showControls();
        handlePlayerKey(event, ref.current, { ...actions, fullscreen });
      }}
      aria-label={props["aria-label"] ?? "Video player"}
      onPointerEnter={showControls}
      onPointerMove={showControls}
      onPointerLeave={() => {
        clearTimeout(hideTimer.current);
        setActive(false);
      }}
      onFocus={showControls}
      className={cn(
        "relative isolate gap-0 bg-black py-0 [--card-spacing:--spacing(3)] fullscreen:justify-center",
        props.className,
      )}
    >
      <video
        {...mediaProps}
        playsInline
        onClick={() => {
          playerRef.current?.focus({ preventScroll: true });
          showControls();
          void actions.play();
        }}
        className="block aspect-video w-full bg-black object-contain group-[&:fullscreen]/card:h-full group-[&:fullscreen]/card:max-h-none"
      />
      <div
        data-visible={props.controls === false || controlsVisible}
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/65 to-transparent pt-5 text-white opacity-0 transition-opacity duration-200 data-[visible=true]:pointer-events-auto data-[visible=true]:opacity-100 has-focus-visible:pointer-events-auto has-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <CardContent className={props.controls === false ? "pb-3" : undefined}>
          <Slider
            aria-label="Seek video"
            aria-keyshortcuts="ArrowLeft ArrowRight J L"
            className="min-w-0 **:data-[slot=slider-track]:rounded-none"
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
          <CardFooter className="flex-wrap gap-1.5 py-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    aria-keyshortcuts="Space"
                    size="icon-lg"
                    className="rounded-full"
                    aria-label={playing ? "Pause video" : "Play video"}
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
              aria-label={
                remaining ? "Show elapsed time" : "Show remaining time"
              }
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
                aria-label="Video volume"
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
                  if (event.target.matches(":focus-visible"))
                    setVolumeOpen(true);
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
                        aria-label={muted ? "Unmute video" : "Mute video"}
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
                    aria-label="Video volume"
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
              onOpenChange={setSpeedOpen}
              value={rate}
              onValueChange={(value) => {
                if (value != null) setRate(value);
              }}
            >
              <SelectTrigger
                className="w-20"
                aria-label="Video playback speed"
                size="sm"
              >
                <SelectValue>{rate}x</SelectValue>
              </SelectTrigger>
              <SelectContent
                side="top"
                className="min-w-0 w-(--anchor-width)"
                alignItemWithTrigger={false}
                container={playerRef}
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
                    variant={loop ? "default" : "ghost"}
                    size="icon-lg"
                    aria-label="Loop video"
                    aria-pressed={loop}
                    onClick={actions.loop}
                  >
                    <Repeat
                      aria-label={loop ? "Disable loop" : "Enable loop"}
                      aria-hidden={true}
                    />
                  </Button>
                }
              />
              <TooltipContent>Loop (Ctrl + L)</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    aria-keyshortcuts="F"
                    size="icon-lg"
                    variant="ghost"
                    aria-label="Toggle fullscreen"
                    onClick={fullscreen}
                  >
                    <Maximize />
                  </Button>
                }
              />
              <TooltipContent>Fullscreen (F)</TooltipContent>
            </Tooltip>
          </CardFooter>
        )}
      </div>
      {error && (
        <Alert
          variant="destructive"
          className="absolute inset-x-0 top-1/2 w-fit mx-auto bg-background"
        >
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </Card>
  );
}
