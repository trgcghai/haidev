import { AudioPlayer } from "./audio-player";
import { VideoPlayer } from "./video-player";

export default function PlaygroundPage() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-3">
      <VideoPlayer src="/samples/video.mp4" />
      <AudioPlayer src="/samples/audio.mp3" />
    </div>
  );
}
