import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
  type SyntheticEvent,
} from "react";

export type PlayerHandle = { seekTo: (seconds: number) => void };

export type PlayerProps = {
  src: string;
  controls?: boolean;
  ref?: Ref<PlayerHandle>;
  className?: string;
  "aria-label"?: string;
  preload?: "none" | "metadata" | "auto";
  playing?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  volume?: number;
  defaultVolume?: number;
  onVolumeChange?: (volume: number) => void;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  playbackRate?: number;
  defaultPlaybackRate?: number;
  onPlaybackRateChange?: (rate: number) => void;
  loop?: boolean;
  defaultLoop?: boolean;
  onLoopChange?: (loop: boolean) => void;
  onTimeUpdate?: (seconds: number) => void;
  onDurationChange?: (seconds: number) => void;
  onEnded?: () => void;
  onError?: (message: string) => void;
};

function useSetting<T>(
  controlled: T | undefined,
  initial: T,
  onChange?: (value: T) => void,
) {
  const [local, setLocal] = useState(initial);
  const value = controlled ?? local;
  function change(next: T) {
    if (next === value) return;
    if (controlled === undefined) setLocal(next);
    onChange?.(next);
  }
  return [value, change] as const;
}

export function mediaDuration(media: HTMLMediaElement) {
  if (Number.isFinite(media.duration)) return media.duration;
  return media.seekable.length
    ? media.seekable.end(media.seekable.length - 1)
    : 0;
}

export function usePlayer<T extends HTMLMediaElement>(props: PlayerProps) {
  const ref = useRef<T>(null);
  const [playing, setPlaying] = useSetting(
    props.playing,
    false,
    props.onPlayingChange,
  );
  const [volume, setVolume] = useSetting(
    props.volume,
    props.defaultVolume ?? 1,
    props.onVolumeChange,
  );
  const [muted, setMuted] = useSetting(
    props.muted,
    props.defaultMuted ?? false,
    props.onMutedChange,
  );
  const [rate, setRate] = useSetting(
    props.playbackRate,
    props.defaultPlaybackRate ?? 1,
    props.onPlaybackRateChange,
  );
  const [loop, setLoop] = useSetting(
    props.loop,
    props.defaultLoop ?? false,
    props.onLoopChange,
  );
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const lastDuration = useRef(0);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<number | null>(null);

  function reportError(message: string) {
    setError(message);
    props.onError?.(message);
  }
  function syncDuration(media: HTMLMediaElement) {
    const next = mediaDuration(media);
    if (next !== lastDuration.current) {
      lastDuration.current = next;
      setDuration(next);
      props.onDurationChange?.(next);
    }
  }
  // Metadata may already be available when the player hydrates.
  const readMetadata = useEffectEvent(() => {
    if (ref.current) syncDuration(ref.current);
  });
  useLayoutEffect(() => {
    readMetadata();
  }, [props.src]);

  function seekTo(seconds: number) {
    const media = ref.current;
    if (!media || !Number.isFinite(seconds)) return;
    const end = mediaDuration(media);
    media.currentTime = Math.max(0, end > 0 ? Math.min(seconds, end) : seconds);
    setTime(media.currentTime);
  }
  useImperativeHandle(props.ref, () => ({ seekTo }), []);

  useEffect(() => {
    if (ref.current && Number.isFinite(volume))
      ref.current.volume = Math.max(0, Math.min(1, volume));
  }, [volume]);

  const playbackFailed = useEffectEvent((message: string) => {
    setPlaying(false);
    reportError(message);
  });
  const reportRateError = useEffectEvent(() =>
    props.onError?.("This playback speed is unavailable."),
  );
  useEffect(() => {
    const media = ref.current;
    if (!media) return;
    try {
      media.defaultPlaybackRate = rate;
      media.playbackRate = rate;
    } catch {
      reportRateError();
    }
  }, [rate]);

  useEffect(() => {
    const media = ref.current;
    if (!media) return;
    if (!playing) {
      if (!media.paused) media.pause();
      return;
    }
    let current = true;
    void media.play().catch((err: unknown) => {
      if (
        current &&
        !(err instanceof DOMException && err.name === "AbortError")
      )
        playbackFailed(
          "Playback failed. Check that the file is available and try again.",
        );
    });
    return () => {
      current = false;
    };
  }, [playing, props.src]);

  function changeVolume(value: number) {
    setVolume(value);
    setMuted(false);
  }
  const actions = {
    play: () => setPlaying(!playing),
    loop: () => setLoop(!loop),
    mute: () => setMuted(!muted),
    volume: changeVolume,
  };
  const updateDuration = (event: SyntheticEvent<T>) =>
    syncDuration(event.currentTarget);
  const mediaProps = {
    ref,
    src: props.src,
    preload: props.preload ?? "metadata",
    muted,
    loop,
    onLoadedMetadata: updateDuration,
    onDurationChange: updateDuration,
    onProgress: updateDuration,
    onLoadStart: (event: SyntheticEvent<T>) => {
      syncDuration(event.currentTarget);
      setTime(0);
      setPreview(null);
      setError("");
    },
    onTimeUpdate: (event: SyntheticEvent<T>) => {
      const seconds = event.currentTarget.currentTime;
      setTime(seconds);
      props.onTimeUpdate?.(seconds);
    },
    onPlay: () => {
      setError("");
      if (props.playing === undefined) setPlaying(true);
    },
    onRateChange: (event: SyntheticEvent<T>) => {
      if (props.playbackRate === undefined)
        setRate(event.currentTarget.playbackRate);
    },
    onVolumeChange: (event: SyntheticEvent<T>) => {
      if (props.volume === undefined) setVolume(event.currentTarget.volume);
      if (props.muted === undefined) setMuted(event.currentTarget.muted);
    },
    onPause: (event: SyntheticEvent<T>) => {
      if (!event.currentTarget.ended && event.currentTarget.paused)
        setPlaying(false);
    },
    onEnded: () => {
      setPlaying(false);
      props.onEnded?.();
    },
    onError: (event: SyntheticEvent<T>) => {
      setPlaying(false);
      reportError(
        "This " + event.currentTarget.localName + " file could not be loaded.",
      );
    },
  };
  return {
    mediaProps,
    ref,
    playing,
    volume,
    muted,
    loop,
    rate,
    setRate,
    actions,
    time,
    duration,
    preview,
    setPreview,
    seekTo,
    error,
    reportError,
  };
}
