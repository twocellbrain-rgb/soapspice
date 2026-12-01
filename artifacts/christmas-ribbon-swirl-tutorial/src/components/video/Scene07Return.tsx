import { motion } from 'framer-motion';
import { Photo, SceneShell, Tag } from './shotKit';

export function Scene07Return() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-return">
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', right: '7%', zIndex: 12 }} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1.6vmin' }}>Color placement matters</div>
        <h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.91, margin: 0 }}>RETURN TO<br />THE POT.</h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-return-colors.jpeg"
        alt="Red and green soap batter poured into opposite sides of an ivory base"
        position="center"
        style={{ top: '30%', left: '5%', width: '90%', height: '50%', border: '.5vmin solid #fff8e9', borderRadius: '2vmin' }}
        delay={0.2}
      />
      <motion.div style={{ position: 'absolute', left: '7%', top: '33%', zIndex: 13 }} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }}>
        <Tag background="#a82537" color="#fff8e9">RED · ONE SIDE</Tag>
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '45%', zIndex: 13 }} initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.5 }}>
        <Tag background="#23583e" color="#fff8e9">GREEN · OTHER</Tag>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', top: '83%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.15 }}>
        <span className="body-copy" style={{ fontSize: '3.5vmin' }}>Keep colors distinct.</span>
        <span className="mono" style={{ color: '#ffc83d', fontSize: '2.2vmin', border: '.2vmin solid #ffc83d', borderRadius: '50%', width: '12vmin', height: '12vmin', display: 'grid', placeItems: 'center', textAlign: 'center', transform: 'rotate(9deg)' }}>NO<br />SPLASH</span>
      </motion.div>
      <motion.svg viewBox="0 0 720 300" style={{ position: 'absolute', inset: '31% 0 auto', width: '100%', height: '40%', zIndex: 9, pointerEvents: 'none' }}>
        <motion.path d="M70 240 C180 210 222 95 350 170 S540 240 650 75" fill="none" stroke="#ffc83d" strokeWidth="5" strokeDasharray="850" initial={{ strokeDashoffset: 850, opacity: 0 }} animate={{ strokeDashoffset: 0, opacity: 0.88 }} transition={{ delay: 2.8, duration: 1 }} />
      </motion.svg>
    </SceneShell>
  );
}
