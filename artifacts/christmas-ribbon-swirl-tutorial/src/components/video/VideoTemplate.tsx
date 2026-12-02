import { useSyncExternalStore } from 'react';
import { AnimatePresence } from 'framer-motion';
import { playerBridge } from '@/lib/video/playerBridge';
import {
  VideoCanvas,
  type VideoAspectRatio,
  VideoPausedContext,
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
import { RibbonLayer } from './RibbonLayer';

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

export default function VideoTemplate() {
  const { currentScene, currentSceneKey } = useVideoPlayer({
    durations: SCENE_DURATIONS,
  });
  const paused = useSyncExternalStore(
    playerBridge.subscribe,
    () => playerBridge.getState().paused,
    () => playerBridge.getState().paused,
  );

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
        <RibbonLayer sceneIndex={currentScene} />
      </VideoPausedContext.Provider>
    </VideoCanvas>
  );
}
