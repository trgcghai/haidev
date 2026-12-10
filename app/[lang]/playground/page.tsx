import { AudioPlayer } from "./audio-player";
import { VideoPlayer } from "./video-player";

export default function PlaygroundPage() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-3">
      <VideoPlayer src="/playground/video.mp4" />
      <AudioPlayer src="/playground/audio.mp3" />

      {/* <video src="/playground/video.mp4" controls /> */}
    </div>
  );
}
