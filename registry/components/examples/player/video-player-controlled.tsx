"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/registry/components/components/players/video-player";
import { Maximize, Pause, Play, Repeat, Volume2, VolumeX } from "lucide-react";

export default function VideoPlayerControlled() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  async function toggleFullscreen() {
    if (document.fullscreenElement === frame.current) {
      await document.exitFullscreen();
    } else {
      await frame.current?.requestFullscreen();
    }
  }

  return (
    <div
      ref={frame}
      className="grid content-center gap-3 fullscreen:bg-background w-[800px] fullscreen:w-screen border p-2 rounded-lg"
    >
      <VideoPlayer
        src="/samples/video.mov"
        controls={false}
        volume={volume}
        onVolumeChange={setVolume}
        muted={muted}
        onMutedChange={setMuted}
        loop={loop}
        onLoopChange={setLoop}
        playing={playing}
        onPlayingChange={setPlaying}
        className="border-0 ring-0"
      />
      <div
        role="group"
        aria-label="External playback controls"
        className="flex flex-wrap items-center gap-2 justify-center"
      >
        <Button
          className="justify-self-start"
          variant="outline"
          size="icon"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </Button>
        <label className="flex items-center gap-2 text-sm">
          Volume
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => setVolume(event.currentTarget.valueAsNumber)}
          />
          <span className="w-10 tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
        <Button
          variant="outline"
          size="icon"
          aria-pressed={muted}
          onClick={() => setMuted(!muted)}
        >
          {muted || !volume ? <VolumeX /> : <Volume2 />}
        </Button>
        <Button
          variant={loop ? "default" : "outline"}
          aria-pressed={loop}
          onClick={() => setLoop(!loop)}
        >
          <Repeat
            aria-label={loop ? "Disable loop" : "Enable loop"}
            aria-hidden={true}
          />
        </Button>
        <Button variant="outline" onClick={toggleFullscreen}>
          <Maximize aria-label="Toggle fullscreen" />
        </Button>
      </div>
    </div>
  );
}
