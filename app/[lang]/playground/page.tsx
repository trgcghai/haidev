import { AudioPlayer } from "@/registry/components/components/audio-player";
import { VideoPlayer } from "@/registry/components/components/video-player";

export default function PlaygroundPage() {
  return (
    <div className="mx-auto grid w-full gap-3">
      <VideoPlayer src="/samples/video.mp4" />
      <AudioPlayer src="/samples/audio.mp3" />
    </div>
  );
}
