import { VideoPlayer } from "@/registry/components/components/players/video-player";

export default function VideoPlayerStandalone() {
  return (
    <div className="w-[800px]">
      <VideoPlayer src="/samples/video.mov" />
    </div>
  );
}
