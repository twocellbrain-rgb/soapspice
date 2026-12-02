import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell } from './shotKit';

export function Scene05Trace() {
  return (
    <SceneShell background="#087d7d" color="#fff8e9" className="scene-trace">
      <Photo
        src="christmas-ribbon-step-light-trace.jpeg"
        alt="Immersion blender emulsifying pale soap batter to a fluid light trace"
        fullBleed
        camera="pull"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(17,13,12,.48),rgba(17,13,12,.04) 40%,rgba(17,13,12,.5) 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', zIndex: 10 }} initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '1.5vmin' }}>The fluidity sweet spot</Eyebrow>
        <h1 className="display" style={{ fontSize: '10vmin', lineHeight: 0.83, margin: 0 }}>LIGHT<br /><span style={{ color: '#ffc83d' }}>TRACE.</span></h1>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '9%', display: 'grid', justifyItems: 'start', gap: '1.3vmin', zIndex: 10, background: 'rgba(17,13,12,.76)', borderLeft: '.7vmin solid #ffc83d', padding: '2.5vmin 3vmin' }} initial={{ y: 16, opacity: 0, clipPath: 'inset(100% 0 0 0)' }} animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 1.45, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div className="pill" style={{ font: '700 2.55vmin var(--font-mono)', padding: '1.3vmin 2.3vmin', color: '#143c3b', background: '#fff8e9', borderColor: '#ffc83d' }} initial={{ opacity: 0, scale: 0.82, x: -10 }} animate={{ opacity: 1, scale: [1.08, 0.96, 1], x: 0 }} transition={{ delay: 1.56, duration: 0.42, type: 'spring', stiffness: 280, damping: 18 }}>01 · BLEND TO EMULSION</motion.div>
        <motion.div className="pill" style={{ font: '700 2.55vmin var(--font-mono)', padding: '1.3vmin 2.3vmin', color: '#143c3b', background: '#ffc83d', borderColor: '#fff8e9' }} initial={{ opacity: 0, scale: 0.82, x: -10 }} animate={{ opacity: 1, scale: [1.08, 0.96, 1], x: 0 }} transition={{ delay: 2.02, duration: 0.42, type: 'spring', stiffness: 280, damping: 18 }}>02 · STOP AT LIGHT TRACE</motion.div>
        <span className="body-copy" style={{ fontSize: '2.7vmin', lineHeight: 1.2 }}>Keep batter pourable. No oily streaks.</span>
      </motion.div>
    </SceneShell>
  );
}
