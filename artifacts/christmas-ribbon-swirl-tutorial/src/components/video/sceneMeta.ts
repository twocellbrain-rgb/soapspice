// Optional scene metadata for Replit workspace integrations. When the
// workspace's scene controls are enabled for this project, a viewer's click on
// a scene segment scopes their next chat request to that scene's source file.
// Fill one entry per SCENE_DURATIONS key in VideoTemplate.tsx only when a
// skill reference asks for it; otherwise leave the map empty. Scenes missing
// from the map still play and can be jumped to.
//
// Example:
//   export const SCENE_DETAILS: Record<string, SceneDetails> = {
//     open: { title: 'Intro', filePath: 'src/components/video/video_scenes/Scene1.tsx' },
//   };

export interface SceneDetails {
  title: string;
  filePath: string;
}

export const SCENE_DETAILS: Record<string, SceneDetails> = {
  hook: { title: 'Finished Soap Hook', filePath: 'src/components/video/Scene01Hook.tsx' },
  palette: { title: 'Three-Color Palette', filePath: 'src/components/video/Scene02Palette.tsx' },
  formula: { title: 'Measured Formula', filePath: 'src/components/video/Scene03Formula.tsx' },
  safety: { title: 'Lye Safety', filePath: 'src/components/video/Scene04Safety.tsx' },
  trace: { title: 'Light Trace', filePath: 'src/components/video/Scene05Trace.tsx' },
  divide: { title: 'Divide the Batter', filePath: 'src/components/video/Scene06Divide.tsx' },
  return: { title: 'Return Colors to the Pot', filePath: 'src/components/video/Scene07Return.tsx' },
  sweep: { title: 'One Broad Sweep', filePath: 'src/components/video/Scene08Sweep.tsx' },
  cure: { title: 'Cut and Cure', filePath: 'src/components/video/Scene09Cure.tsx' },
  finale: { title: 'Finished Bars and SoapSpice', filePath: 'src/components/video/Scene10Finale.tsx' },
};
