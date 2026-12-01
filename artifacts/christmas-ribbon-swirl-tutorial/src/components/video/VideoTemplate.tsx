import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  VideoCanvas,
  type VideoAspectRatio,
  VideoPausedContext,
  useVideoAudio,
  useVideoPlayer,
} from '@/lib/video';
import { Scene01Hook } from './Scene01Hook';
import { Scene02Palette } from './Scene02Palette';
import { Scene03Formula } from './Scene03Formula';
import { Scene04Safety } from './Scene04Safety';
import { Scene05Trace } from './Scene05Trace';
import { Scene06Divide } from './Scene06Divide';
import { Scene07Return } from './Scene07Return';
import { Scene08Sweep } from './Scene08Sweep';
import { Scene09Cure } from './Scene09Cure';
import { Scene10Finale } from './Scene10Finale';

export const SCENE_DURATIONS = {
  hook: 6000,
  palette: 6000,
  formula: 6000,
  safety: 6000,
  trace: 6000,
  divide: 6000,
  return: 6000,
  sweep: 6000,
  cure: 6000,
  finale: 6000,
};

const VIDEO_ASPECT_RATIO: VideoAspectRatio = '9:16';
const SCENE_START_SEC: Record<string, number> = (() => {
  const starts: Record<string, number> = {};
  let elapsedMs = 0;
  for (const [key, duration] of Object.entries(SCENE_DURATIONS)) {
    starts[key] = elapsedMs / 1000;
    elapsedMs += duration;
  }
  return starts;
})();

const SCENES = [
  Scene01Hook,
  Scene02Palette,
  Scene03Formula,
  Scene04Safety,
  Scene05Trace,
  Scene06Divide,
  Scene07Return,
  Scene08Sweep,
  Scene09Cure,
  Scene10Finale,
];

type AudioPlayback = {
  volume: number;
  currentTime: number;
  pause: () => void;
  play: () => Promise<void>;
};

export default function VideoTemplate() {
  const { currentScene, currentSceneKey } = useVideoPlayer({
    durations: SCENE_DURATIONS,
  });
  const { muted, paused } = useVideoAudio();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSceneKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const mediaNode = audioRef.current;
    if (!mediaNode) return;
    const audio = mediaNode as unknown as AudioPlayback;
    audio.volume = 0.48;
    if (paused) {
      audio.pause();
      return;
    }
    if (lastSceneKeyRef.current !== currentSceneKey) {
      lastSceneKeyRef.current = currentSceneKey;
      const targetTime = SCENE_START_SEC[currentSceneKey] ?? 0;
      if (Math.abs(audio.currentTime - targetTime) > 0.18) {
        audio.currentTime = targetTime;
      }
    }
    audio.play().catch(() => {
      // Browser autoplay may be blocked. The film still plays silently.
    });
  }, [currentSceneKey, muted, paused]);

  const Scene = SCENES[currentScene];

  return (
    <VideoCanvas
      aspectRatio={VIDEO_ASPECT_RATIO}
      style={{ backgroundColor: 'var(--color-bg-light)' }}
    >
      <VideoPausedContext.Provider value={paused}>
        <AnimatePresence mode="sync" initial={false}>
          {Scene && <Scene key={currentSceneKey} />}
        </AnimatePresence>
        <audio
          ref={audioRef}
          src={`${import.meta.env.BASE_URL}audio/bg_music.mp3`}
          preload="auto"
          autoPlay
          muted={muted}
          aria-label="SoapSpice holiday instrumental"
        />
      </VideoPausedContext.Provider>
    </VideoCanvas>
  );
}
