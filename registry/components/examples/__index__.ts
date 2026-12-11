import AudioPlayerStandalone from "./player/audio-player-standalone";
import AudioPlayerControlled from "./player/audio-player-controlled";
import VideoPlayerStandalone from "./player/video-player-standalone";
import VideoPlayerControlled from "./player/video-player-controlled";

const audioPlayerStandalone = {
  Component: AudioPlayerStandalone,
  source: "registry/components/examples/player/audio-player-standalone.tsx",
};
const audioPlayerControlled = {
  Component: AudioPlayerControlled,
  source: "registry/components/examples/player/audio-player-controlled.tsx",
};
const videoPlayerStandalone = {
  Component: VideoPlayerStandalone,
  source: "registry/components/examples/player/video-player-standalone.tsx",
};
const videoPlayerControlled = {
  Component: VideoPlayerControlled,
  source: "registry/components/examples/player/video-player-controlled.tsx",
};

export const examples = {
  "audio-player": audioPlayerStandalone,
  "audio-player-standalone": audioPlayerStandalone,
  "audio-player-controlled": audioPlayerControlled,
  "video-player": videoPlayerStandalone,
  "video-player-standalone": videoPlayerStandalone,
  "video-player-controlled": videoPlayerControlled,
};
