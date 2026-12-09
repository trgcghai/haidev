"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, Maximize } from "lucide-react";

export function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const handleSeek = (value: number[]) => {
    const video = videoRef.current;
    const seekTime = value[0];

    if (
      !video ||
      !Number.isFinite(seekTime) ||
      !Number.isFinite(video.duration)
    ) {
      return;
    }

    const clampedTime = Math.max(0, Math.min(seekTime, video.duration));

    video.currentTime = clampedTime;
    setProgress(clampedTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full space-y-3">
      <div className="relative overflow-hidden rounded-xl bg-black">
        <video
          ref={videoRef}
          src={src}
          className="w-full"
          onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            const duration = e.currentTarget.duration;

            if (Number.isFinite(duration)) {
              setDuration(duration);
            }
          }}
          onEnded={() => setPlaying(false)}
        />

        <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 bg-linear-to-t from-black/80 to-transparent p-4">
          <Button
            size="icon"
            variant="ghost"
            onClick={togglePlay}
            className="text-white hover:bg-white/20"
          >
            {playing ? <Pause /> : <Play />}
          </Button>

          <span className="text-xs text-white">{formatTime(progress)}</span>

          <Slider
            value={[Number.isFinite(progress) ? progress : 0]}
            min={0}
            max={Number.isFinite(duration) && duration > 0 ? duration : 100}
            step={0.1}
            disabled={!Number.isFinite(duration) || duration <= 0}
            onValueChange={(value) => handleSeek(value as number[])}
          />

          <span className="text-xs text-white">{formatTime(duration)}</span>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => videoRef.current?.requestFullscreen()}
            className="text-white hover:bg-white/20"
          >
            <Maximize />
          </Button>
        </div>
      </div>
    </div>
  );
}
