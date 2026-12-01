import { motion } from 'framer-motion';
import { Photo, SceneShell } from './shotKit';

export function Scene09Cure() {
  return (
    <SceneShell background="#fffdf7" color="#143c3b" className="scene-cure">
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', zIndex: 10 }} initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="micro-label" style={{ color: '#087d7d', marginBottom: '1.2vmin' }}>Freshly poured is not finished</div>
        <h1 className="display" style={{ fontSize: '9vmin', lineHeight: 0.9, margin: 0 }}>CUT.<br /><span style={{ color: '#a82537' }}>THEN CURE.</span></h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-unmold-cut.jpeg"
        alt="A firm Christmas swirl soap loaf being cut into bars"
        position="center"
        style={{ top: '26%', left: '6%', width: '88%', height: '52%', border: '.5vmin solid #143c3b', borderRadius: '2vmin' }}
        delay={0.1}
      />
      <Photo
        src="christmas-ribbon-step-cure-rack.jpeg"
        alt="Finished soap bars spaced on a ventilated curing rack"
        position="center"
        style={{ top: '26%', left: '6%', width: '88%', height: '52%', border: '.5vmin solid #143c3b', borderRadius: '2vmin' }}
        delay={2.2}
        className="rack-photo"
      />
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
      <motion.div style={{ position: 'absolute', top: '29%', left: '6%', height: '46%', width: '.65vmin', background: '#ffc83d', zIndex: 7, transformOrigin: 'top', boxShadow: '0 0 1.3vmin rgba(255,200,61,.8)' }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.7, duration: 0.4 }} />
      <motion.div style={{ position: 'absolute', top: '80%', left: '7%', right: '7%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 11 }} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.55 }}>
        <span className="display" style={{ fontSize: '8vmin', color: '#a82537', lineHeight: 1 }}>4–6</span>
        <span className="mono" style={{ fontSize: '3.4vmin', fontWeight: 700 }}>WEEKS<br />WITH AIRFLOW</span>
        <span style={{ width: '16vmin', height: '1px', background: '#087d7d' }} />
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', bottom: '7%', right: '7%', font: '600 2.3vmin/1.2 var(--font-body)', color: '#35605e' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}>Soft at 24–48h? Wait another day. Space bars on a dry, ventilated rack.</motion.div>
    </SceneShell>
  );
}
