"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AudioPlayer,
  type PlayerHandle,
} from "@/registry/components/components/players/audio-player";
import { VideoPlayer } from "@/registry/components/components/players/video-player";

export default function PlaygroundPage() {
  const [active, setActive] = useState<"audio" | "video" | null>(null);
  const [muted, setMuted] = useState(false);
  const audio = useRef<PlayerHandle>(null);
  const video = useRef<PlayerHandle>(null);

  function changePlayback(player: "audio" | "video", playing: boolean) {
    setActive((current) =>
      playing ? player : current === player ? null : current,
    );
  }

  return (
    <div className="mx-auto grid w-full gap-3">
      <div
        role="group"
        aria-label="Playback controls"
        className="flex flex-wrap gap-2"
      >
        <Button
          variant="outline"
          onClick={() => changePlayback("video", active !== "video")}
        >
          {active === "video" ? "Pause video" : "Play video"}
        </Button>
        <Button
          variant="outline"
          onClick={() => changePlayback("audio", active !== "audio")}
        >
          {active === "audio" ? "Pause audio" : "Play audio"}
        </Button>
        <Button
          variant="outline"
          aria-pressed={muted}
          onClick={() => setMuted(!muted)}
        >
          Mute both
        </Button>
        <Button
          variant="outline"
          disabled={!active}
          onClick={() => {
            const player = active === "video" ? video : audio;
            player.current?.seekTo(0);
          }}
        >
          Back to start
        </Button>
      </div>
      <VideoPlayer
        ref={video}
        src="/samples/video.mp4"
        playing={active === "video"}
        onPlayingChange={(playing) => changePlayback("video", playing)}
        muted={muted}
        onMutedChange={setMuted}
      />
      <AudioPlayer
        ref={audio}
        src="/samples/audio.mp3"
        playing={active === "audio"}
        onPlayingChange={(playing) => changePlayback("audio", playing)}
        muted={muted}
        onMutedChange={setMuted}
      />
    </div>
  );
}
