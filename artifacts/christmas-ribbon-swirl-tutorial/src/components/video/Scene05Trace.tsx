import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell, Trace } from './shotKit';

export function Scene05Trace() {
  return (
    <SceneShell background="#087d7d" color="#fff8e9" className="scene-trace">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(165deg,#087d7d 0 44%,#143c3b 44% 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', zIndex: 10 }} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '1.5vmin' }}>The fluidity sweet spot</Eyebrow>
        <h1 className="display" style={{ fontSize: '10vmin', lineHeight: 0.83, margin: 0 }}>LIGHT<br /><span style={{ color: '#ffc83d' }}>TRACE.</span></h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-light-trace.jpeg"
        alt="Immersion blender emulsifying pale soap batter to a fluid light trace"
        position="center"
        style={{ left: '7%', top: '27%', width: '86%', height: '48%', border: '.55vmin solid #fff8e9', borderRadius: '2.5vmin' }}
        delay={0.2}
      />
      <div style={{ position: 'absolute', left: '11%', top: '31%', width: '78%', height: '38%', zIndex: 5, pointerEvents: 'none' }}><Trace delay={1.3} color="#f26b24" /></div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', top: '78%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.5 }}>
        <span className="body-copy" style={{ fontSize: '3.7vmin', lineHeight: 1.05 }}>Blend to emulsion.<br /><strong style={{ color: '#ffc83d' }}>Then stop.</strong></span>
        <motion.div className="pill" style={{ background: '#f26b24', color: '#fffdf7' }} initial={{ scale: 0.6, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 2.4, type: 'spring', stiffness: 250 }}>STILL POURABLE</motion.div>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '8%', bottom: '7%', font: '500 2.35vmin/1.2 var(--font-body)', color: '#d7eeea' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>No oily streaks. Thickness alone is not proof of emulsion.</motion.div>
    </SceneShell>
  );
}
