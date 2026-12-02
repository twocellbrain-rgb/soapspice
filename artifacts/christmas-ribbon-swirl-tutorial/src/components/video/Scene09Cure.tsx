import { motion } from 'framer-motion';
import { Photo, SceneShell } from './shotKit';

export function Scene09Cure() {
  return (
    <SceneShell background="#fffdf7" color="#143c3b" className="scene-cure">
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', zIndex: 10 }} initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1.2vmin' }}>Freshly poured is not finished</div>
        <h1 className="display" style={{ fontSize: '9vmin', lineHeight: 0.9, margin: 0, color: '#fff8e9' }}>CUT.<br /><span style={{ color: '#ffc83d' }}>THEN CURE.</span></h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-unmold-cut.jpeg"
        alt="A firm Christmas swirl soap loaf being cut into bars"
        fullBleed
        camera="pan-right"
        position="center"
        delay={0}
      />
      <Photo
        src="christmas-ribbon-step-cure-rack.jpeg"
        alt="Finished soap bars spaced on a ventilated curing rack"
        fullBleed
        camera="push"
        position="center"
        delay={2.2}
        className="rack-photo"
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(20,60,59,.9),rgba(20,60,59,.15) 38%,rgba(20,60,59,.12) 62%,rgba(20,60,59,.9) 100%)' }} />
      <motion.div
        className="pill"
        style={{ position: 'absolute', top: '29%', left: '9%', zIndex: 12, color: '#143c3b', background: '#fff8e9', border: '.25vmin solid #087d7d' }}
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: [0, 1, 1, 0] }}
        transition={{ delay: 0.35, duration: 2.05, times: [0, 0.18, 0.78, 1] }}
      >
        UNMOLD WHEN FIRM
      </motion.div>
      <motion.div
        className="pill"
        style={{ position: 'absolute', top: '68%', right: '9%', zIndex: 12, color: '#fff8e9', background: '#a82537' }}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: [0, 1, 1, 0] }}
        transition={{ delay: 0.9, duration: 1.55, times: [0, 0.2, 0.78, 1] }}
      >
        CUT INTO BARS
      </motion.div>
      <motion.div style={{ position: 'absolute', top: '29%', left: '6%', height: '46%', width: '.65vmin', background: '#ffc83d', zIndex: 7, transformOrigin: 'top' }} initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: [0, 1, 1, 0] }} transition={{ delay: 1.7, duration: 0.48, times: [0, 0.2, 0.62, 1] }} />
      <motion.div style={{ position: 'absolute', top: '80%', left: '7%', right: '7%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 11, color: '#fff8e9', background: 'rgba(20,60,59,.82)', padding: '1.5vmin 2.4vmin' }} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.55 }}>
        <span className="display" style={{ fontSize: '8vmin', color: '#ffc83d', lineHeight: 1 }}>4–6</span>
        <span className="mono" style={{ fontSize: '3.4vmin', fontWeight: 700 }}>WEEKS<br />WITH AIRFLOW</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', bottom: '5%', right: '7%', font: '600 2.7vmin/1.2 var(--font-body)', color: '#fff8e9', zIndex: 11 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}>Soft? Wait another day. Space bars on a dry rack.</motion.div>
    </SceneShell>
  );
}
