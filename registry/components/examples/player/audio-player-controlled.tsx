"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/registry/components/components/players/audio-player";
import { Pause, Play, Repeat, Volume2, VolumeX } from "lucide-react";

export default function AudioPlayerControlled() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={frame}
      className="grid content-center gap-3 bg-card border rounded-lg p-2 w-120"
    >
      <AudioPlayer
        src="/samples/audio.mp3"
        controls={false}
        volume={volume}
        onVolumeChange={setVolume}
        muted={muted}
        onMutedChange={setMuted}
        loop={loop}
        onLoopChange={setLoop}
        playing={playing}
        onPlayingChange={setPlaying}
        className="ring-0! border-0! shadow-none! bg-transparent"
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
          variant="outline"
          size="icon"
          aria-pressed={loop}
          onClick={() => setLoop(!loop)}
        >
          <Repeat className={loop ? "text-primary" : undefined} />
        </Button>
      </div>
    </div>
  );
}
