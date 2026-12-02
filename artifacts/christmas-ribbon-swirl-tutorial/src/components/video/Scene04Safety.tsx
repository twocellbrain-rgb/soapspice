import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell } from './shotKit';

export function Scene04Safety() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-safety">
      <Photo
        src="christmas-ribbon-step-mix-lye-solution.jpeg"
        alt="Illustration of gloved hands adding sodium hydroxide to water in a stable pitcher"
        fullBleed
        camera="pan-left"
        position="center"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(20,60,59,.93),rgba(20,60,59,.3) 42%,rgba(20,60,59,.2) 55%,rgba(20,60,59,.94) 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '6%', left: '7%', right: '7%', zIndex: 8 }} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '1.5vmin' }}>Before you pour</Eyebrow>
        <h1 className="display" style={{ fontSize: '9vmin', lineHeight: 0.9, margin: 0 }}>LYE:<br /><span style={{ color: '#ffc83d' }}>SAFETY FIRST.</span></h1>
      </motion.div>
      <motion.svg viewBox="0 0 720 300" style={{ position: 'absolute', top: '30%', left: '17%', width: '66%', height: '38%', zIndex: 9, overflow: 'visible' }} aria-hidden="true">
        <motion.path d="M360 30 L360 205" fill="none" stroke="#f26b24" strokeWidth="10" strokeLinecap="round" strokeDasharray="240" initial={{ strokeDashoffset: 240 }} animate={{ strokeDashoffset: 0 }} transition={{ delay: 1.15, duration: 0.65 }} />
        <motion.path d="M320 168 L360 211 L400 168" fill="none" stroke="#f26b24" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.65, duration: 0.28 }} />
      </motion.svg>
      <motion.div style={{ position: 'absolute', top: '60%', left: '7%', right: '7%', background: 'rgba(255,248,233,.96)', color: '#143c3b', padding: '2.7vmin', borderRadius: '1.4vmin', zIndex: 12 }} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.8, duration: 0.45 }}>
        <div className="mono" style={{ fontSize: '3.5vmin', fontWeight: 700, color: '#a82537', lineHeight: 1.15 }}>ADD NaOH TO WATER</div>
        <div className="body-copy" style={{ fontSize: '3.1vmin', marginTop: '.8vmin' }}>Never water onto dry NaOH.</div>
        <div className="body-copy" style={{ fontSize: '2.7vmin', lineHeight: 1.35, marginTop: '2vmin', borderTop: '1px solid rgba(20,60,59,.2)', paddingTop: '1.6vmin' }}>
          Goggles · chemical-resistant gloves · long sleeves<br />Ventilate. Keep children and pets away.
        </div>
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '6%', top: '23%', zIndex: 11, width: '13vmin', height: '13vmin', borderRadius: '50%', border: '.6vmin solid #ffc83d', color: '#ffc83d', display: 'grid', placeItems: 'center', font: '700 6vmin var(--font-mono)' }} initial={{ scale: 0, rotate: -35 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.55, type: 'spring', stiffness: 260 }}>!</motion.div>
    </SceneShell>
  );
}
