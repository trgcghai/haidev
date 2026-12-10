import { AudioPlayer } from "@/registry/components/components/players/audio-player";

export default function AudioPlayerStandalone() {
  return (
    <div className="w-120">
      <AudioPlayer src="/samples/audio.mp3" />
    </div>
  );
}
