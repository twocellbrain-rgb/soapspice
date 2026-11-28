import { useEffect } from 'react';
import type { ComponentType } from 'react';
import { VideoCanvas, type VideoAspectRatio, useVideoPlayer, VideoPausedContext } from '@/lib/video';
import { AnimatePresence } from 'framer-motion';
import { FluidLayer } from './FluidLayer';
import { HookScene } from './scenes/HookScene';
import { FormulaScene } from './scenes/FormulaScene';
import { SafetyScene } from './scenes/SafetyScene';
import { Step1, Step2, Step3, Step4, Step5, Step6, Step7, Step8 } from './scenes/StepScene';
import { OutroScene } from './scenes/OutroScene';

export const SCENE_DURATIONS = {
  hook: 7000,
  formula: 10000,
  safety: 9000,
  step1: 7000,
  step2: 7000,
  step3: 7000,
  step4: 7000,
  step5: 7000,
  step6: 7000,
  step7: 7000,
  step8: 7000,
  outro: 8000,
};

const SCENE_COMPONENTS: Record<string, ComponentType> = {
  hook: HookScene, formula: FormulaScene, safety: SafetyScene,
  step1: Step1, step2: Step2, step3: Step3, step4: Step4, step5: Step5, step6: Step6, step7: Step7, step8: Step8,
  outro: OutroScene,
};

const VIDEO_ASPECT_RATIO: VideoAspectRatio = '9:16';

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  paused = false,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  paused?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentSceneKey } = useVideoPlayer({ durations, loop, paused });
  useEffect(() => { onSceneChange?.(currentSceneKey); }, [currentSceneKey, onSceneChange]);
  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '');
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <VideoPausedContext.Provider value={paused}>
      <VideoCanvas aspectRatio={VIDEO_ASPECT_RATIO} style={{ backgroundColor: '#FAF8F4', color: '#143C3B' }}>
        <FluidLayer sceneIndex={sceneIndex} />
        <AnimatePresence mode="popLayout">
          {SceneComponent && <SceneComponent key={currentSceneKey} />}
        </AnimatePresence>
      </VideoCanvas>
    </VideoPausedContext.Provider>
  );
}
