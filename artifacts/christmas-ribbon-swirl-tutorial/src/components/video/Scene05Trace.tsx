import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell } from './shotKit';

export function Scene05Trace() {
  return (
    <SceneShell background="#087d7d" color="#fff8e9" className="scene-trace">
      <Photo
        src="christmas-ribbon-step-light-trace.jpeg"
        alt="Immersion blender emulsifying pale soap batter to a fluid light trace"
        fullBleed
        camera="pan-right"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(20,60,59,.9),rgba(20,60,59,.18) 40%,rgba(20,60,59,.84) 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', zIndex: 10 }} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '1.5vmin' }}>The fluidity sweet spot</Eyebrow>
        <h1 className="display" style={{ fontSize: '10vmin', lineHeight: 0.83, margin: 0 }}>LIGHT<br /><span style={{ color: '#ffc83d' }}>TRACE.</span></h1>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '9%', display: 'grid', gap: '1.3vmin', zIndex: 10, background: 'rgba(20,60,59,.84)', borderLeft: '.7vmin solid #ffc83d', padding: '2.5vmin 3vmin' }} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.5 }}>
        <span className="body-copy" style={{ fontSize: '3.7vmin', lineHeight: 1.05 }}>1. Blend to emulsion.<br /><strong style={{ color: '#ffc83d' }}>2. Stop at light trace.</strong></span>
        <span className="body-copy" style={{ fontSize: '2.7vmin', lineHeight: 1.2 }}>Keep batter pourable. No oily streaks.</span>
      </motion.div>
    </SceneShell>
  );
}
