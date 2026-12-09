import { VideoPlayer } from "@/app/[lang]/playground/video-player";
import { Separator } from "@/components/ui/separator";

const page = () => {
  return (
    <>
      <video controls src={"/playground/video.mp4"} />

      <VideoPlayer src={"/playground/video.mp4"} />

      <Separator />

      <audio controls src={"/playground/audio.mp3"} />
    </>
  );
};

export default page;
